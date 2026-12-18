(function () {
  'use strict';

  let ctx = null;
  let muted = false;
  let voiceEnabled = true;
  let rainOn = false;
  let rainNodes = null;
  let dripTimer = null;

  // 녹음 재생 세션 상태
  let recSessionId = 0;
  let recNodes = [];
  let recTimeouts = [];
  let recTickTimer = null;
  let recBedGain = null;
  let recHissGain = null;
  let activeUtterance = null; // Chrome GC 방지용
  let activeAudioEl = null;

  // 로컬 오디오 존재 여부 캐시 (페이지 새로고침 시 초기화)
  const probeCache = new Map();
  const isHttp = /^https?:$/i.test(window.location.protocol);
  const AUDIO_EXTS = ['mp3', 'm4a', 'wav', 'ogg'];

  // 음성 목록 캐시
  const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  let cachedVoices = [];

  function refreshVoices() {
    if (!hasSpeech) return [];
    try {
      const list = window.speechSynthesis.getVoices() || [];
      if (list.length > 0) cachedVoices = list;
    } catch (_) {}
    return cachedVoices;
  }

  if (hasSpeech) {
    refreshVoices();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    } catch (_) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function getKoreanVoices() {
    const all = refreshVoices();
    return all.filter(v => /^ko([-_]|$)/i.test(v.lang || '') || /korean|한국어|한국의/i.test(v.name || ''));
  }

  // 자연스러운 신경망 음성에 높은 점수 부여 (구형 SAPI 기계음 후순위)
  function scoreVoice(v, role) {
    const name = String(v?.name || '');
    let score = 0;

    if (/natural|neural/i.test(name)) score += 120;
    if (/online/i.test(name)) score += 80;
    if (/google/i.test(name)) score += 70;
    if (/sunhi|injoon|hyunsu|bongjin|gookmin|jimin|seoyeon|yuna|sora/i.test(name)) score += 35;
    if (/heami/i.test(name)) score -= 40; // Windows 구형 데스크톱 음성

    const isFemale = /sunhi|heami|yuna|sora|minji|jiyoung|seoyeon|jimin|female|woman|여성/i.test(name);
    const isMale = /injoon|hyunsu|bongjin|gookmin|jinho|male|man|남성/i.test(name);

    if (role === 'male') {
      if (isMale) score += 60;
      else if (isFemale) score -= 25;
    } else if (role === 'female') {
      if (isFemale) score += 60;
      else if (isMale) score -= 25;
    } else if (role === 'machine') {
      if (isFemale) score += 20;
      if (/google/i.test(name)) score += 15;
    }
    return score;
  }

  function pickVoice(role) {
    const ko = getKoreanVoices();
    if (ko.length === 0) return null;
    if (ko.length === 1) return ko[0];
    const ranked = ko.slice().sort((a, b) => scoreVoice(b, role) - scoreVoice(a, role));
    return ranked[0];
  }

  function isLikelyLegacyVoice(v) {
    const name = String(v?.name || '');
    return /heami/i.test(name) && !/natural|online|neural/i.test(name);
  }

  function getVoiceInfo() {
    const ko = getKoreanVoices();
    const f = pickVoice('female');
    const m = pickVoice('male');
    const hasNatural = ko.some(v => /natural|neural|online|google/i.test(v.name || ''));
    return {
      supported: hasSpeech,
      hasKorean: ko.length > 0,
      hasNatural,
      count: ko.length,
      names: ko.map(v => v.name),
      femaleName: f ? f.name : '',
      maleName: m ? m.name : '',
      legacyWarning: Boolean(f && isLikelyLegacyVoice(f))
    };
  }

  // =========================================================================
  // Web Audio 기본 유틸
  // =========================================================================
  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function createNoiseBuffer(c, seconds, mode) {
    const len = Math.floor(c.sampleRate * seconds);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      if (mode === 'rain') {
        last = (last + 0.035 * white) / 1.035;
        data[i] = white * 0.22 + last * 1.65;
      } else if (mode === 'pink') {
        last = (last + 0.08 * white) / 1.08;
        data[i] = white * 0.4 + last * 0.9;
      } else {
        data[i] = white;
      }
    }
    return buf;
  }

  function tone(freq, dur, type, vol, delay, endFreq) {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    const t0 = c.currentTime + (delay || 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol || 0.08, t0 + Math.min(0.014, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function noiseBurst(filterType, freq, q, dur, vol, delay) {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    const t0 = c.currentTime + (delay || 0);
    const src = c.createBufferSource();
    src.buffer = createNoiseBuffer(c, Math.max(0.15, dur + 0.08), 'white');

    const filt = c.createBiquadFilter();
    filt.type = filterType || 'bandpass';
    filt.frequency.setValueAtTime(freq || 900, t0);
    if (q) filt.Q.setValueAtTime(q, t0);

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol || 0.05, t0 + Math.min(0.025, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(filt);
    filt.connect(g);
    g.connect(c.destination);
    src.start(t0);
    src.stop(t0 + dur + 0.04);
  }

  // =========================================================================
  // 빗소리 환경음
  // =========================================================================
  function setAmbientRainDuck(ducked) {
    if (!rainNodes || !ctx || !rainOn) return;
    try {
      const now = ctx.currentTime;
      rainNodes.gainLow.gain.cancelScheduledValues(now);
      rainNodes.gainPatter.gain.cancelScheduledValues(now);
      rainNodes.gainLow.gain.setTargetAtTime(ducked ? 0.022 : 0.068, now, 0.18);
      rainNodes.gainPatter.gain.setTargetAtTime(ducked ? 0.006 : 0.016, now, 0.18);
    } catch (_) {}
  }

  function startRain() {
    if (rainOn || muted) return;
    const c = ensureCtx();
    if (!c) return;

    const srcLow = c.createBufferSource();
    srcLow.buffer = createNoiseBuffer(c, 4.0, 'rain');
    srcLow.loop = true;

    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 580;

    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 110;

    const gainLow = c.createGain();
    gainLow.gain.setValueAtTime(0.0001, c.currentTime);
    gainLow.gain.exponentialRampToValueAtTime(0.068, c.currentTime + 0.9);

    srcLow.connect(lp);
    lp.connect(hp);
    hp.connect(gainLow);
    gainLow.connect(c.destination);
    srcLow.start();

    const srcPatter = c.createBufferSource();
    srcPatter.buffer = createNoiseBuffer(c, 3.0, 'pink');
    srcPatter.loop = true;

    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2400;
    bp.Q.value = 0.65;

    const gainPatter = c.createGain();
    gainPatter.gain.setValueAtTime(0.0001, c.currentTime);
    gainPatter.gain.exponentialRampToValueAtTime(0.016, c.currentTime + 1.1);

    srcPatter.connect(bp);
    bp.connect(gainPatter);
    gainPatter.connect(c.destination);
    srcPatter.start();

    rainNodes = { srcLow, gainLow, srcPatter, gainPatter };
    rainOn = true;

    clearInterval(dripTimer);
    dripTimer = setInterval(() => {
      if (!rainOn || muted) return;
      if (Math.random() < 0.42) {
        const base = 1150 + Math.random() * 680;
        tone(base, 0.08, 'sine', 0.008 + Math.random() * 0.006, 0, base * 1.32);
      }
    }, 1100);
  }

  function stopRain() {
    clearInterval(dripTimer);
    dripTimer = null;
    if (!rainNodes || !ctx) {
      rainOn = false;
      rainNodes = null;
      return;
    }
    const { srcLow, gainLow, srcPatter, gainPatter } = rainNodes;
    try {
      const now = ctx.currentTime;
      gainLow.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      gainPatter.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      setTimeout(() => {
        try { srcLow.stop(); } catch (_) {}
        try { srcPatter.stop(); } catch (_) {}
      }, 420);
    } catch (_) {}
    rainNodes = null;
    rainOn = false;
  }

  // =========================================================================
  // UI 효과음
  // =========================================================================
  function playKeyTap() {
    const f = 310 + Math.random() * 100;
    tone(f, 0.042, 'triangle', 0.052, 0, f * 0.72);
  }

  function playUnlockOk() {
    tone(523.25, 0.13, 'sine', 0.072, 0);
    tone(659.25, 0.16, 'sine', 0.068, 0.075);
    tone(783.99, 0.28, 'sine', 0.082, 0.15);
  }

  function playUnlockFail() {
    tone(148, 0.14, 'sawtooth', 0.055, 0, 128);
    tone(118, 0.19, 'sawtooth', 0.055, 0.14, 96);
  }

  function playCluePin() {
    tone(680, 0.065, 'triangle', 0.06, 0);
    tone(1020, 0.12, 'sine', 0.062, 0.055);
    noiseBurst('highpass', 1900, 0.8, 0.04, 0.025, 0);
  }

  function playHintSpend() {
    tone(392, 0.09, 'triangle', 0.05, 0);
    tone(587.33, 0.18, 'sine', 0.055, 0.08);
  }

  function playMsgPing() {
    tone(1046.5, 0.11, 'sine', 0.062, 0);
    tone(1318.5, 0.22, 'sine', 0.052, 0.11);
    tone(86, 0.09, 'sine', 0.05, 0.02);
    tone(82, 0.11, 'sine', 0.045, 0.16);
  }

  function playStamp(ok) {
    if (muted) return;
    tone(ok ? 120 : 88, 0.18, 'triangle', 0.13, 0, 52);
    noiseBurst('lowpass', ok ? 1400 : 700, 0.7, 0.09, 0.065, 0);
    if (ok) tone(587.33, 0.25, 'sine', 0.065, 0.09);
    else tone(185, 0.22, 'sawtooth', 0.04, 0.07);
  }

  function playVerdict(kind) {
    if (kind === 'truth') {
      tone(293.66, 0.85, 'sine', 0.058, 0);
      tone(440.00, 0.95, 'sine', 0.05, 0.14);
      tone(587.33, 1.15, 'triangle', 0.045, 0.30);
    } else if (kind === 'partial') {
      tone(261.63, 0.65, 'sine', 0.052, 0);
      tone(311.13, 0.82, 'sine', 0.048, 0.18);
    } else {
      tone(98, 1.15, 'sawtooth', 0.045, 0);
      tone(92.5, 1.25, 'sawtooth', 0.04, 0.16);
    }
  }

  // =========================================================================
  // 녹음 현장 Foley 효과음
  // =========================================================================
  function playBreathPanting(count, speed) {
    const rate = speed || 1;
    for (let i = 0; i < count; i++) {
      const base = (i * 0.76) / rate;
      noiseBurst('bandpass', 760 + Math.random() * 140, 1.5, 0.27 / rate, 0.045, base);
      noiseBurst('bandpass', 510 + Math.random() * 80, 1.2, 0.29 / rate, 0.034, base + 0.29 / rate);
    }
  }

  function playWetFootsteps(count, speed) {
    const rate = speed || 1;
    for (let i = 0; i < count; i++) {
      const t = (i * 0.33) / rate;
      const p = i % 2 === 0 ? 96 : 112;
      tone(p, 0.065, 'triangle', 0.065, t, 46);
      noiseBurst('highpass', 1800, 0.7, 0.08, 0.032, t + 0.01);
    }
  }

  function playDoorSlam(delay) {
    const d = delay || 0;
    tone(138, 0.32, 'triangle', 0.16, d, 34);
    tone(276, 0.22, 'square', 0.045, d, 110);
    noiseBurst('lowpass', 1100, 0.8, 0.26, 0.12, d);
    noiseBurst('bandpass', 620, 1.8, 0.42, 0.04, d + 0.04);
  }

  function playLockerBeep(delay) {
    const d = delay || 0;
    tone(1480, 0.11, 'sine', 0.072, d);
    tone(1975, 0.13, 'sine', 0.058, d + 0.13);
  }

  function playTapeClick(delay) {
    const d = delay || 0;
    noiseBurst('highpass', 1600, 1.2, 0.035, 0.055, d);
    tone(420, 0.09, 'sine', 0.038, d + 0.05, 360);
  }

  // =========================================================================
  // 로컬 실제 음성/MP3 자동 탐지 & 재생 유틸
  // =========================================================================
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function stripExt(name) {
    return String(name || 'rec_2335').replace(/\.[^.]+$/, '');
  }

  function probeAudioUrl(url, timeoutMs) {
    if (!url) return Promise.resolve(false);
    if (probeCache.has(url)) return Promise.resolve(probeCache.get(url));

    return new Promise((resolve) => {
      const el = new Audio();
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        el.onloadedmetadata = null;
        el.oncanplay = null;
        el.onerror = null;
        try { el.removeAttribute('src'); } catch (_) {}
        probeCache.set(url, ok);
        resolve(ok);
      };
      const timer = setTimeout(() => done(false), timeoutMs || 260);
      el.preload = 'metadata';
      el.onloadedmetadata = () => done(true);
      el.oncanplay = () => done(true);
      el.onerror = () => done(false);
      el.src = url;
    });
  }

  async function findFirstExisting(candidates) {
    for (const url of candidates) {
      if (await probeAudioUrl(url, 260)) return url;
    }
    return null;
  }

  function buildLineAudioCandidates(audioDir, baseId, idx, ln) {
    const list = [];
    if (ln && ln.audioSrc) list.push(ln.audioSrc);
    const num = pad2(idx);
    for (const ext of AUDIO_EXTS) {
      list.push(`${audioDir}/${baseId}_${num}.${ext}`);
    }
    return list;
  }

  function playRealAudioEl(url, opts) {
    return new Promise((resolve) => {
      const sessionId = opts.sessionId;
      if (sessionId !== recSessionId) { resolve(false); return; }

      const el = new Audio(url);
      el.preload = 'auto';
      el.volume = muted ? 0 : Math.max(0, Math.min(1, opts.volume ?? 1.0));
      el.playbackRate = Math.max(0.6, Math.min(2.0, opts.speed || 1));
      activeAudioEl = el;

      // http/https 환경에서만 미세한 휴대폰 수화기 EQ 필터 적용 (file:// 무음 방지)
      if (isHttp && ctx && !muted) {
        try {
          const srcNode = ctx.createMediaElementSource(el);
          const hp = ctx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.value = opts.isMachine ? 260 : 180;
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.value = opts.isMachine ? 3600 : 4800;
          srcNode.connect(hp);
          hp.connect(lp);
          lp.connect(ctx.destination);
        } catch (_) {}
      }

      let finished = false;
      const done = (ok) => {
        if (finished) return;
        finished = true;
        if (activeAudioEl === el) activeAudioEl = null;
        el.ontimeupdate = null;
        el.onended = null;
        el.onerror = null;
        resolve(ok);
      };

      if (opts.onTimeUpdate) {
        el.ontimeupdate = () => {
          if (sessionId === recSessionId) opts.onTimeUpdate(el.currentTime, el.duration || 0);
        };
      }
      el.onended = () => done(true);
      el.onerror = () => done(false);

      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => done(false));
      }
    });
  }

  // =========================================================================
  // 녹음 대사 역할 추론 & 호흡 단위 구절 분리
  // =========================================================================
  function inferRole(ln) {
    if (ln.voiceRole) return ln.voiceRole;
    const sp = String(ln.speaker || '');
    if (/배경|효과|상황|환경/.test(sp)) return 'fx';
    if (/기계|안내|시스템|단말/.test(sp)) return 'machine';
    if (/남성|최민호|과장|추격|남자/.test(sp)) return 'male';
    return 'female';
  }

  function splitIntoClauses(raw, isWhisper) {
    let s = String(raw || '');
    s = s.replace(/\([^)]*\)/g, ' ');
    s = s.replace(/[“”"'「」『』]/g, '');
    s = s.replace(/^\s*삑[—\-~\s]*/g, '');
    s = s.replace(/^[…\.·,\s—\-]+/, '');
    s = s.replace(/\s+/g, ' ').trim();
    if (!s) return [];

    s = s.replace(/\.{2,}/g, '…');
    const tokens = s.match(/[^!?.,…—]+[!?.,…—]*/g) || [s];
    const clauses = [];
    for (const rawTok of tokens) {
      const tok = rawTok.trim();
      const spoken = tok.replace(/[…—]+/g, '').replace(/[,\s]+$/g, '').trim();
      if (!spoken) continue;
      let pause = isWhisper ? 360 : 210;
      if (tok.includes('…')) pause = isWhisper ? 520 : 380;
      else if (/[!?]$/.test(tok)) pause = 250;
      else if (tok.endsWith('.')) pause = 300;
      else if (tok.endsWith(',')) pause = 180;
      clauses.push({ text: spoken, pause });
    }
    return clauses;
  }

  function setRecBedDuck(ducked) {
    if (!ctx) return;
    const now = ctx.currentTime;
    try {
      if (recBedGain) recBedGain.gain.setTargetAtTime(ducked ? 0.018 : 0.044, now, 0.14);
      if (recHissGain) recHissGain.gain.setTargetAtTime(ducked ? 0.010 : 0.020, now, 0.14);
    } catch (_) {}
    setAmbientRainDuck(ducked);
  }

  function startRecBed(c, lightMode) {
    if (muted || !c) return;
    const hiss = c.createBufferSource();
    hiss.buffer = createNoiseBuffer(c, 3.0, 'white');
    hiss.loop = true;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1150;
    bp.Q.value = 0.7;
    const gh = c.createGain();
    gh.gain.value = lightMode ? 0.009 : 0.020;
    hiss.connect(bp);
    bp.connect(gh);
    gh.connect(c.destination);
    hiss.start();
    recHissGain = gh;
    recNodes.push(hiss);

    if (!lightMode) {
      const rain = c.createBufferSource();
      rain.buffer = createNoiseBuffer(c, 3.5, 'rain');
      rain.loop = true;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 500;
      const gr = c.createGain();
      gr.gain.value = 0.042;
      rain.connect(lp);
      lp.connect(gr);
      gr.connect(c.destination);
      rain.start();
      recBedGain = gr;
      recNodes.push(rain);
    }
  }

  function stopRec() {
    recSessionId++;
    if (recTickTimer) {
      clearInterval(recTickTimer);
      recTickTimer = null;
    }
    recTimeouts.forEach(id => clearTimeout(id));
    recTimeouts = [];
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.removeAttribute('src');
      } catch (_) {}
      activeAudioEl = null;
    }
    recNodes.forEach(n => {
      try { n.stop(); } catch (_) {}
    });
    recNodes = [];
    recBedGain = null;
    recHissGain = null;
    activeUtterance = null;
    setAmbientRainDuck(false);
    if (hasSpeech) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function scheduleLater(sessionId, fn, ms) {
    const id = setTimeout(() => {
      if (sessionId !== recSessionId) return;
      fn();
    }, ms);
    recTimeouts.push(id);
  }

  // =========================================================================
  // 메인 녹음 재생기 (1순위: 실제 MP3 파일 / 2순위: 개선된 자연 신경망 TTS)
  // =========================================================================
  function speakClause(sessionId, voice, text, role, isWhisper, isSharedVoice, speed, custom) {
    return new Promise((resolve) => {
      if (sessionId !== recSessionId) { resolve(); return; }
      try {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        const u = new SpeechSynthesisUtterance(text);
        if (voice) u.voice = voice;
        u.lang = (voice && voice.lang) ? voice.lang : 'ko-KR';

        // 핵심: 별도 남·여 음성이 있으면 pitch를 거의 건드리지 않아 기계음 왜곡 방지
        let rate = 0.98;
        let pitch = 1.0;
        let vol = 0.95;

        if (role === 'male') {
          rate = custom?.rate || 1.05;
          pitch = isSharedVoice ? 0.88 : 0.98;
          vol = 1.0;
        } else if (role === 'machine') {
          rate = custom?.rate || 0.96;
          pitch = isSharedVoice ? 1.08 : 1.02;
          vol = 0.90;
        } else if (isWhisper) {
          rate = custom?.rate || 0.88;
          pitch = isSharedVoice ? 0.98 : 0.96;
          vol = 0.62;
        } else {
          rate = custom?.rate || 0.96;
          pitch = isSharedVoice ? 1.03 : 1.00;
          vol = 0.94;
        }

        const speedFactor = speed === 1 ? 1 : Math.min(1.45, 0.85 + speed * 0.25);
        u.rate = Math.max(0.75, Math.min(1.65, rate * speedFactor));
        u.pitch = Math.max(0.75, Math.min(1.25, pitch));
        u.volume = muted ? 0 : vol;

        let settled = false;
        let guard = null;
        const done = () => {
          if (settled) return;
          settled = true;
          if (guard) clearTimeout(guard);
          activeUtterance = null;
          resolve();
        };

        u.onend = done;
        u.onerror = done;
        activeUtterance = u;
        window.speechSynthesis.speak(u);

        const maxMs = Math.max(2800, Math.round((text.length * 360) / speed) + 1800);
        guard = setTimeout(done, maxMs);
        recTimeouts.push(guard);
      } catch (_) {
        resolve();
      }
    });
  }

  async function playRecording(opts) {
    stopRec();
    const sessionId = recSessionId;
    const lines = Array.isArray(opts?.lines) ? opts.lines : [];
    const durationSec = Number(opts?.duration) || 22;
    const speed = Math.max(0.75, Math.min(2.0, Number(opts?.speed) || 1));
    const onTick = opts?.onTick;
    const onLine = opts?.onLine;
    const onEnd = opts?.onEnd;
    const onVoiceState = opts?.onVoiceState;

    const baseId = stripExt(opts?.file || 'rec_2335.m4a');
    const caseId = opts?.caseId || window.LF_CURRENT_CASE_ID || 'case001';
    const audioDir = opts?.audioDir || `assets/audio/${caseId}`;
    const c = ensureCtx();

    // 1순위: 통녹음 실제 파일(assets/audio/case001/rec_2335.mp3 등) 자동 감지
    const masterCandidates = [];
    if (opts?.masterAudio) masterCandidates.push(opts.masterAudio);
    for (const ext of AUDIO_EXTS) masterCandidates.push(`${audioDir}/${baseId}.${ext}`);

    if (!muted) {
      const masterUrl = await findFirstExisting(masterCandidates);
      if (sessionId !== recSessionId) return;

      if (masterUrl) {
        startRecBed(c, true);
        setAmbientRainDuck(true);
        if (onVoiceState) onVoiceState({ active: true, mode: 'file', label: '실제 녹음 파일 재생 중' });

        let lastLineShown = -1;
        const ok = await playRealAudioEl(masterUrl, {
          sessionId,
          speed,
          volume: 1.0,
          onTimeUpdate: (cur) => {
            if (onTick) onTick(Math.min(durationSec, cur));
            lines.forEach((ln, idx) => {
              if (idx > lastLineShown && cur >= (Number(ln.t) || 0)) {
                lastLineShown = idx;
                if (onLine) onLine(idx, ln);
              }
            });
          }
        });
        if (sessionId !== recSessionId) return;
        if (ok) {
          if (onTick) onTick(durationSec);
          stopRec();
          if (onEnd) onEnd();
          return;
        }
      }
    }

    // 2순위: 대사별 실제 MP3 감지 + 없을 시 개선된 신경망 TTS Fallback
    startRecBed(c, false);

    const vInfo = getVoiceInfo();
    const useSpeech = Boolean(hasSpeech && voiceEnabled && !muted);
    const fVoice = pickVoice('female');
    const mVoice = pickVoice('male');
    const machVoice = pickVoice('machine');
    const isSharedVoice = Boolean(fVoice && mVoice && fVoice.name === mVoice.name);

    // 대사별 실제 MP3가 있는지 미리 병렬 확인
    const lineFileMap = new Map();
    if (!muted) {
      await Promise.all(lines.map(async (ln, idx) => {
        if (inferRole(ln) === 'fx') return;
        const hit = await findFirstExisting(buildLineAudioCandidates(audioDir, baseId, idx, ln));
        if (hit) lineFileMap.set(idx, hit);
      }));
    }
    if (sessionId !== recSessionId) return;

    if (onVoiceState) {
      if (muted || !voiceEnabled) {
        onVoiceState({ active: false, mode: 'fx', label: '자막 + 효과음 모드' });
      } else if (lineFileMap.size > 0) {
        onVoiceState({ active: true, mode: 'hybrid', label: `실제 음성 클립 ${lineFileMap.size}건 연동 재생 중` });
      } else if (!hasSpeech) {
        onVoiceState({ active: false, mode: 'unsupported', label: '브라우저 음성 미지원 (효과음만 재생)' });
      } else if (vInfo.legacyWarning) {
        onVoiceState({ active: true, mode: 'legacy', label: '구형 음성 감지됨 — Edge 브라우저 또는 MP3 교체 권장' });
      } else if (vInfo.hasNatural) {
        onVoiceState({ active: true, mode: 'tts', label: `자연 음성 재생 중 (${fVoice?.name || 'ko-KR'})` });
      } else {
        onVoiceState({ active: true, mode: 'tts', label: '브라우저 기본 한국어 음성 재생 중' });
      }
    }

    let simElapsed = 0;
    let currentIdx = 0;
    let finishing = false;
    recTickTimer = setInterval(() => {
      if (sessionId !== recSessionId || finishing) return;
      const nextLine = lines[currentIdx + 1];
      const cap = nextLine && typeof nextLine.t === 'number' ? Math.max(0.2, nextLine.t - 0.15) : durationSec - 0.35;
      simElapsed = Math.min(cap, simElapsed + 0.12 * speed);
      if (onTick) onTick(simElapsed);
    }, 120);

    function finishPlayback() {
      if (sessionId !== recSessionId || finishing) return;
      finishing = true;
      setRecBedDuck(false);
      playTapeClick(0);
      if (onTick) onTick(durationSec);
      scheduleLater(sessionId, () => {
        stopRec();
        if (onEnd) onEnd();
      }, 300);
    }

    function waitMs(ms) {
      return new Promise((resolve) => {
        scheduleLater(sessionId, resolve, ms);
      });
    }

    async function runSequence() {
      playTapeClick(0);
      await waitMs(Math.round(180 / speed));

      for (let idx = 0; idx < lines.length; idx++) {
        if (sessionId !== recSessionId) return;
        currentIdx = idx;
        const ln = lines[idx];
        const role = inferRole(ln);
        const rawText = String(ln.text || '');
        const isWhisper = Boolean(ln.whisper || /속삭임/.test(rawText));
        const hasHangup = /녹음\s*종료|달칵/.test(rawText);

        if (typeof ln.t === 'number' && ln.t > simElapsed) simElapsed = ln.t;
        if (onTick) onTick(simElapsed);
        if (onLine) onLine(idx, ln);

        // 순수 효과음 지문
        if (role === 'fx') {
          setRecBedDuck(false);
          if (/숨소리|헐떡/.test(rawText)) {
            playBreathPanting(3, speed);
            await waitMs(Math.round(2300 / speed));
          } else if (/계단|뛰어|발걸음|철문/.test(rawText)) {
            playWetFootsteps(6, speed);
            playDoorSlam(2.0 / speed);
            await waitMs(Math.round(2750 / speed));
          } else {
            await waitMs(Math.round(1200 / speed));
          }
          continue;
        }

        // 대사 전 연출 효과음
        if (role === 'machine') {
          playLockerBeep(0);
          await waitMs(Math.round(320 / speed));
        } else if (role === 'male') {
          playWetFootsteps(2, speed);
        }

        setRecBedDuck(true);

        // 해당 대사의 실제 MP3가 있으면 최우선 재생
        const clipUrl = lineFileMap.get(idx);
        if (clipUrl && !muted) {
          await playRealAudioEl(clipUrl, {
            sessionId,
            speed,
            volume: isWhisper ? 0.85 : 1.0,
            isMachine: role === 'machine'
          });
        } else {
          // 없을 때만 구절 분리 + 자연 피치 TTS 실행
          const clauses = splitIntoClauses(rawText, isWhisper);
          if (useSpeech && clauses.length > 0) {
            const targetVoice = role === 'male' ? mVoice : (role === 'machine' ? machVoice : fVoice);
            for (let ci = 0; ci < clauses.length; ci++) {
              if (sessionId !== recSessionId) return;
              const cl = clauses[ci];
              await speakClause(sessionId, targetVoice, cl.text, role, isWhisper, isSharedVoice, speed, ln);
              if (ci < clauses.length - 1) {
                await waitMs(Math.round(cl.pause / speed));
              }
            }
          } else {
            const len = rawText.replace(/\([^)]*\)/g, '').trim().length;
            await waitMs(Math.max(1500, Math.round((len * 135) / speed)));
          }
        }

        if (sessionId !== recSessionId) return;
        setRecBedDuck(false);
        if (hasHangup) playTapeClick(0);

        const gap = Math.round(((typeof ln.pauseAfter === 'number' ? ln.pauseAfter : 340)) / speed);
        await waitMs(gap);
      }

      finishPlayback();
    }

    runSequence();
  }

  // 기존 app.js 호환 래퍼
  function playRecStart(durationSec, speed, onTick, onEnd) {
    const rec = window.LF_CASES?.case001?.recording || {};
    playRecording({
      file: rec.file || 'rec_2335.m4a',
      lines: rec.lines || [],
      duration: durationSec,
      speed,
      onTick,
      onEnd
    });
  }

  // 음성 테스트용 유틸 (브라우저 콘솔에서 LFAudio.previewRole('male', '거기 서!') 확인 가능)
  async function previewRole(role, text) {
    stopRec();
    if (!hasSpeech || muted) return false;
    const v = pickVoice(role || 'female');
    const f = pickVoice('female');
    const m = pickVoice('male');
    const shared = Boolean(f && m && f.name === m.name);
    await speakClause(recSessionId, v, text || '테스트 음성입니다.', role || 'female', false, shared, 1, null);
    return true;
  }

  window.LFAudio = {
    unlock: ensureCtx,
    startRain,
    stopRain,
    toggleRain: () => { if (rainOn) stopRain(); else startRain(); return rainOn; },
    isRainOn: () => rainOn,
    toggleMute: () => {
      muted = !muted;
      if (muted) {
        if (rainOn) stopRain();
        stopRec();
      }
      return muted;
    },
    isMuted: () => muted,
    toggleVoice: () => { voiceEnabled = !voiceEnabled; if (!voiceEnabled) stopRec(); return voiceEnabled; },
    setVoiceEnabled: (v) => { voiceEnabled = Boolean(v); if (!voiceEnabled) stopRec(); },
    isVoiceEnabled: () => voiceEnabled,
    getVoiceInfo,
    previewRole,
    clearAudioCache: () => probeCache.clear(),
    playKeyTap,
    playUnlockOk,
    playUnlockFail,
    playCluePin,
    playHintSpend,
    playMsgPing,
    playStamp,
    playRecording,
    playRecStart,
    stopRec,
    playVerdict
  };
})();