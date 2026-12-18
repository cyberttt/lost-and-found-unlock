(function () {
  'use strict';

  const CASE = window.LF_CASES?.case001;
  if (!CASE) return;

  const SAVE_KEY = 'lf_unlock_case001_v1';

  const defaultState = () => ({
    phoneUnlocked: false,
    hiddenUnlocked: false,
    vaultUnlocked: false,
    pairVerified: false,
    currentApp: 'home',   // home | messages | calls | gallery | notes | bank | trace
    activeThreadId: null,
    activeNoteId: null,
    inHiddenAlbum: false,
    pinned: [],
    boardCat: 'all',
    revealedHints: [],    // 사용한 선택형 힌트 ID (최대 3개)
    hintStage: 0,         // 구버전 저장 호환용
    hintLevels: [0, 0, 0, 0],
    pinDraft: '',
    pinTarget: null,      // 'hidden' | 'vault'
    reportDraft: {
      suspect: '',
      pairA: '',
      pairB: '',
      motive: '',
      vehicle: '',
      secretLoc: ''
    },
    endingRank: null,
    cookieShown: false
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        pinned: Array.isArray(parsed.pinned) ? parsed.pinned : [],
        revealedHints: Array.isArray(parsed.revealedHints) ? parsed.revealedHints : [],
        hintLevels: Array.isArray(parsed.hintLevels) && parsed.hintLevels.length === 4 ? parsed.hintLevels : [0, 0, 0, 0],
        reportDraft: { ...defaultState().reportDraft, ...(parsed.reportDraft || {}) },
        pinDraft: '',
        pinTarget: null
      };
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();
  let toastTimer = null;
  let notifTimer = null;
  let resetConfirm = false;
  let resetTimer = null;
  let hintConfirmId = null;
  let hintConfirmTimer = null;
  let lockBusy = false;
  let modalPinBusy = false;
  let recPlaying = false;
  let recElapsed = 0;
  let recSpeed = 1;
  let recDoneOnce = false;

  function saveState() {
    try {
      const copy = { ...state, pinDraft: '', pinTarget: null };
      localStorage.setItem(SAVE_KEY, JSON.stringify(copy));
    } catch (_) {}
  }

  function escHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getClue(id) {
    return CASE.clues.find(c => c.id === id) || null;
  }

  function isPinned(id) {
    return state.pinned.includes(id);
  }

  function getMaxHintCredits() {
    const raw = Number(CASE.hintPolicy?.maxCredits);
    return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 3;
  }

  function getHintItems() {
    return Array.isArray(CASE.hintItems) ? CASE.hintItems : [];
  }

  function isHintSolved(item) {
    const rule = item?.solvedRule;
    if (!rule) return false;
    if (rule.type === 'flag') return Boolean(state[rule.key]);
    if (rule.type === 'clue') return isPinned(rule.clueId);
    if (rule.type === 'allClues') {
      return Array.isArray(rule.clueIds) && rule.clueIds.every(id => isPinned(id));
    }
    if (rule.type === 'pairVerified') {
      return Boolean(state.pairVerified || state.endingRank === 'S');
    }
    return false;
  }

  function clearHintConfirm() {
    hintConfirmId = null;
    clearTimeout(hintConfirmTimer);
    hintConfirmTimer = null;
  }

  function pinClue(id) {
    if (!id) return;
    const clue = getClue(id);
    if (!clue) return;
    if (isPinned(id)) {
      showToast(`이미 수집됨 · ${clue.code} ${clue.title}`);
      return;
    }
    state.pinned.push(id);
    saveState();
    window.LFAudio?.playCluePin();
    showToast(`📌 증거 수집 · ${clue.code} ${clue.title}`);
    renderBoard();
    renderHints();
    renderPhone();
    updateCounters();
  }

  function showToast(text) {
    const el = document.getElementById('global-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function pushPhoneNotif(sender, text, ms) {
    const el = document.getElementById('phone-notif');
    if (!el) return;
    el.innerHTML = `<strong>${escHtml(sender)}</strong><span>${escHtml(text)}</span>`;
    el.classList.add('show');
    clearTimeout(notifTimer);
    notifTimer = setTimeout(() => el.classList.remove('show'), ms || 4200);
  }

  function shakePhone() {
    const frame = document.getElementById('phone-frame');
    if (!frame) return;
    frame.classList.remove('shake');
    void frame.offsetWidth;
    frame.classList.add('shake');
  }

  function getBatteryPct() {
    if (!state.phoneUnlocked) return 19;
    if (!state.hiddenUnlocked && !state.vaultUnlocked) return 14;
    if (state.hiddenUnlocked && !state.vaultUnlocked) return 9;
    return 4;
  }

  function updateStatusBar() {
    const pct = getBatteryPct();
    const fill = document.getElementById('sb-bat-fill');
    const txt = document.getElementById('sb-bat-text');
    if (fill) {
      fill.style.width = `${pct}%`;
      fill.classList.toggle('crit', pct <= 9);
    }
    if (txt) {
      txt.textContent = `${pct}%`;
      txt.classList.toggle('crit', pct <= 9);
    }
  }

  function updateCounters() {
    const total = CASE.clues.length;
    const got = state.pinned.length;
    const clueEl = document.getElementById('clue-progress');
    if (clueEl) clueEl.textContent = `${got} / ${total}`;
    const mClueEl = document.getElementById('m-clue-count');
    if (mClueEl) mClueEl.textContent = `${got}/${total}`;

    const stagesDone =
      (state.phoneUnlocked ? 1 : 0) +
      (state.hiddenUnlocked ? 1 : 0) +
      (state.vaultUnlocked ? 1 : 0) +
      (state.endingRank ? 1 : 0);
    const stageEl = document.getElementById('stage-progress');
    if (stageEl) stageEl.textContent = `${stagesDone} / 4`;

    const readyEl = document.getElementById('report-ready-text');
    if (readyEl) {
      readyEl.textContent = state.endingRank
        ? `이전 판정: ${state.endingRank}랭크 · 재검증 또는 수정 제출 가능`
        : (got >= 8 ? '핵심 증거가 충분합니다. 모순을 대조해 제출하세요!' : `수집 증거 ${got}건 · 최소 모순 쌍을 찾으면 제출 가능`);
    }

    const maxCredits = getMaxHintCredits();
    const used = Math.min(maxCredits, state.revealedHints.length);
    const remain = Math.max(0, maxCredits - used);
    const hintPill = document.getElementById('hint-count-pill');
    if (hintPill) hintPill.textContent = `잔여 ${remain} / ${maxCredits}`;
  }

  // =========================================================================
  // 좌측 패널 (접수증 / 진행 단계 / 선택형 힌트 3회)
  // =========================================================================
  function renderDossier() {
    const topBadge = document.getElementById('top-case-badge');
    if (topBadge) topBadge.textContent = CASE.badge;
    const codeEl = document.getElementById('dossier-code');
    if (codeEl) codeEl.textContent = CASE.dossierNo;
    const titleEl = document.getElementById('dossier-title');
    if (titleEl) titleEl.textContent = CASE.title;

    const metaEl = document.getElementById('dossier-meta');
    if (metaEl) {
      metaEl.innerHTML = `
        <strong>소유자</strong><span>${escHtml(CASE.deviceOwner)}</span>
        <strong>기기</strong><span>${escHtml(CASE.deviceModel)}</span>
        <strong>습득지</strong><span>${escHtml(CASE.foundAt)}</span>
        <strong>의뢰인</strong><span>${escHtml(CASE.client)}</span>
      `;
    }

    const briefEl = document.getElementById('dossier-brief');
    if (briefEl) briefEl.textContent = CASE.brief;

    const lockerBox = document.getElementById('dossier-locker-box');
    if (lockerBox) {
      lockerBox.innerHTML = CASE.art.ev_locker;
      lockerBox.onclick = () => openPhotoModal(CASE.photos.find(p => p.id === 'p_locker'));
    }

    const cookieCard = document.getElementById('cookie-card');
    const cookieText = document.getElementById('cookie-text');
    if (cookieCard && cookieText && state.cookieShown) {
      cookieCard.hidden = false;
      cookieText.textContent = `“${CASE.cookieMessage}”`;
    }
  }

  function renderStages() {
    const listEl = document.getElementById('stage-list');
    if (!listEl) return;
    const items = [
      { label: '1. 스마트폰 잠금 해제', done: state.phoneUnlocked, cur: !state.phoneUnlocked },
      { label: '2. 갤러리 숨김 앨범 복구', done: state.hiddenUnlocked, cur: state.phoneUnlocked && !state.hiddenUnlocked },
      { label: '3. 백업 메모 · 음성 녹음 해금', done: state.vaultUnlocked, cur: state.phoneUnlocked && state.hiddenUnlocked && !state.vaultUnlocked },
      { label: '4. 최종 복구 보고서 제출', done: Boolean(state.endingRank), cur: state.vaultUnlocked && !state.endingRank }
    ];
    listEl.innerHTML = items.map(it =>
      `<li class="stage-item ${it.done ? 'done' : (it.cur ? 'current' : '')}">${it.done ? '✅' : (it.cur ? '▸' : '○')} <span>${escHtml(it.label)}</span></li>`
    ).join('');
  }

  function renderHints() {
    const body = document.getElementById('hint-body');
    const tokensEl = document.getElementById('hint-tokens');
    const footEl = document.getElementById('hint-footnote');
    if (!body) return;

    const prevScroll = body.scrollTop;
    const items = getHintItems();
    const maxCredits = getMaxHintCredits();
    const used = state.revealedHints.length;
    const remain = Math.max(0, maxCredits - used);
    const hideSolved = CASE.hintPolicy?.hideSolved !== false;

    if (tokensEl) {
      tokensEl.innerHTML = Array.from({ length: maxCredits }, (_, i) => {
        const isActive = i < remain;
        return `<span class="hint-token ${isActive ? 'active' : 'used'}" title="${isActive ? '사용 가능' : '사용 완료'}"></span>`;
      }).join('');
    }

    if (items.length === 0) {
      clearHintConfirm();
      body.innerHTML = `<div class="hint-empty-box">등록된 선택형 힌트가 없습니다.</div>`;
      if (footEl) footEl.textContent = '';
      return;
    }

    let solvedCount = 0;
    const revealedActive = [];
    const selectable = [];

    for (const item of items) {
      const solved = isHintSolved(item);
      if (solved) solvedCount += 1;
      if (hideSolved && solved) continue;

      if (state.revealedHints.includes(item.id)) {
        revealedActive.push(item);
      } else {
        selectable.push(item);
      }
    }

    if (hintConfirmId && (remain <= 0 || !selectable.some(it => it.id === hintConfirmId))) {
      clearHintConfirm();
    }

    let html = '';

    if (revealedActive.length > 0) {
      html += `<div class="hint-revealed-list">` + revealedActive.map(item => `
        <div class="hint-step hint-revealed">
          <div class="hint-step-meta">
            <span class="hint-group-tag">${escHtml(item.group)}</span>
            <span class="hint-used-tag">열람됨</span>
          </div>
          <strong>${escHtml(item.title)}</strong>
          <p>${escHtml(item.text)}</p>
        </div>
      `).join('') + `</div>`;
    }

    if (solvedCount === items.length) {
      html += `<div class="hint-empty-box">모든 단서와 잠금 단계를 해결했습니다. 최종 보고서를 제출해 보세요.</div>`;
    } else if (remain > 0 && selectable.length > 0) {
      html += `<div class="hint-choice-list">` + selectable.map(item => {
        const isConfirm = hintConfirmId === item.id;
        return `
          <button type="button" class="hint-choice-btn ${isConfirm ? 'confirm' : ''}" data-hid="${escHtml(item.id)}">
            <span class="hint-choice-main">
              <span class="hint-group-tag">${escHtml(item.group)}</span>
              <span class="hint-choice-title">${escHtml(item.title)}</span>
            </span>
            <span class="hint-choice-cta">${isConfirm ? '1회 차감 · 확인' : '선택'}</span>
          </button>
        `;
      }).join('') + `</div>`;
    } else if (revealedActive.length === 0) {
      html += `<div class="hint-empty-box">힌트 기회 ${maxCredits}회를 모두 사용했습니다.<br>단말기의 문자·사진·로그를 조합해 추리해 보세요.</div>`;
    }

    body.innerHTML = html;
    body.scrollTop = prevScroll;

    body.querySelectorAll('[data-hid]').forEach(btn => {
      btn.onclick = () => {
        const hid = btn.dataset.hid;
        if (!hid || state.revealedHints.includes(hid)) return;
        if (state.revealedHints.length >= maxCredits) {
          showToast('남은 힌트 기회가 없습니다.');
          return;
        }
        if (hintConfirmId !== hid) {
          clearHintConfirm();
          hintConfirmId = hid;
          hintConfirmTimer = setTimeout(() => {
            hintConfirmId = null;
            renderHints();
          }, 4000);
          window.LFAudio?.playKeyTap();
          renderHints();
          return;
        }
        clearHintConfirm();
        const chosen = items.find(it => it.id === hid);
        state.revealedHints.push(hid);
        saveState();
        window.LFAudio?.playKeyTap();
        if (chosen) showToast(`💡 힌트 열람 · ${chosen.title}`);
        renderHints();
        updateCounters();
      };
    });

    if (footEl) {
      const notes = [];
      if (hintConfirmId) {
        notes.push('한 번 더 누르면 힌트 1회가 차감됩니다.');
      } else if (remain > 0 && selectable.length > 0) {
        notes.push('원하는 항목을 두 번 눌러 1회 차감 (최대 3회).');
      } else if (remain === 0) {
        notes.push(`힌트 기회 ${maxCredits}회 모두 사용 완료.`);
      }
      if (hideSolved && solvedCount > 0) {
        notes.push(`해결 완료 ${solvedCount}건 자동 숨김.`);
      }
      footEl.textContent = notes.join(' ');
    }
  }

  // =========================================================================
  // 우측 증거 보드
  // =========================================================================
  function renderBoard() {
    document.querySelectorAll('.bf-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.cat === state.boardCat);
    });

    const listEl = document.getElementById('clue-list');
    if (!listEl) return;
    const clues = state.pinned
      .map(id => getClue(id))
      .filter(Boolean)
      .filter(c => state.boardCat === 'all' || c.cat === state.boardCat);

    if (clues.length === 0) {
      listEl.innerHTML = `<div class="clue-empty">${state.pinned.length === 0 ? '아직 수집한 증거가 없습니다.<br>휴대폰 안의 문자·사진·로그를 눌러 보세요.' : '해당 분류에 수집된 증거가 없습니다.'}</div>`;
      return;
    }

    listEl.innerHTML = clues.map(c => `
      <article class="clue-card">
        <div class="clue-card-head">
          <span class="clue-code">${escHtml(c.code)}</span>
          <span class="clue-src">${escHtml(c.src)}</span>
        </div>
        <div class="clue-title">${escHtml(c.title)}</div>
        <div class="clue-desc">${escHtml(c.desc)}</div>
      </article>
    `).join('');
  }

  // =========================================================================
  // 스마트폰 화면 렌더러
  // =========================================================================
  function stopRecordingIfAny() {
    if (recPlaying) {
      window.LFAudio?.stopRec();
      recPlaying = false;
    }
  }

  function renderPhone() {
    updateStatusBar();
    const scr = document.getElementById('phone-screen');
    if (!scr) return;
    if (!state.phoneUnlocked) {
      renderLockScreen(scr);
      return;
    }
    if (state.currentApp === 'home') renderHome(scr);
    else if (state.currentApp === 'messages') renderMessages(scr);
    else if (state.currentApp === 'calls') renderCalls(scr);
    else if (state.currentApp === 'gallery') renderGallery(scr);
    else if (state.currentApp === 'notes') renderNotes(scr);
    else if (state.currentApp === 'bank') renderBank(scr);
    else if (state.currentApp === 'trace') renderTrace(scr);
  }

  function renderKeypadMarkup(prefix) {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '지움', '0', '←'];
    return keys.map(k => {
      const cls = (k === '지움' || k === '←') ? 'kp-btn kp-sub' : 'kp-btn';
      return `<button type="button" class="${cls}" data-${prefix}-key="${k}">${k}</button>`;
    }).join('');
  }

  function renderLockScreen(scr) {
    scr.innerHTML = `
      <div class="lock-screen">
        <div class="lock-wallpaper">${CASE.art.wall_0918}</div>
        <div class="lock-scrim"></div>
        <div class="lock-top">
          <div class="lock-clock">
            <div class="lock-time">00:14</div>
            <div class="lock-date">10월 16일 금요일 · 데이터 복구 대기</div>
          </div>
          <div class="lock-notifs">
            ${CASE.lockNotifications.map(n => `
              <div class="lock-notif-card">
                <div class="lock-notif-head"><span>${escHtml(n.app)} · ${escHtml(n.sender)}</span><span>${escHtml(n.time)}</span></div>
                <p>${escHtml(n.text)}</p>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="lock-bottom">
          <div class="lock-pin-area">
            <div class="lock-pin-label">비밀번호 4자리 입력</div>
            <div class="pin-dots" id="lock-dots">
              ${[0, 1, 2, 3].map(i => `<span class="${i < state.pinDraft.length ? 'filled' : ''}"></span>`).join('')}
            </div>
            <div class="pin-msg" id="lock-msg"></div>
            <div class="keypad">${renderKeypadMarkup('lock')}</div>
          </div>
        </div>
      </div>
    `;

    scr.querySelectorAll('[data-lock-key]').forEach(btn => {
      btn.onclick = () => handleLockKey(btn.dataset.lockKey);
    });
  }

  function handleLockKey(k) {
    if (lockBusy) return;
    window.LFAudio?.unlock();
    if (k === '지움') {
      state.pinDraft = '';
      window.LFAudio?.playKeyTap();
    } else if (k === '←') {
      state.pinDraft = state.pinDraft.slice(0, -1);
      window.LFAudio?.playKeyTap();
    } else if (/^\d$/.test(k) && state.pinDraft.length < 4) {
      state.pinDraft += k;
      window.LFAudio?.playKeyTap();
    }

    const dots = document.getElementById('lock-dots');
    if (dots) {
      dots.querySelectorAll('span').forEach((sp, i) => sp.classList.toggle('filled', i < state.pinDraft.length));
    }

    if (state.pinDraft.length === 4) {
      if (state.pinDraft === CASE.passcodes.phone) {
        state.pinDraft = '';
        state.phoneUnlocked = true;
        state.currentApp = 'home';
        clearHintConfirm();
        saveState();
        window.LFAudio?.playUnlockOk();
        renderStages();
        renderHints();
        updateCounters();
        renderPhone();
        pushPhoneNotif('복구 시스템', '잠금 해제 완료. 6개 앱 데이터가 복원되었습니다.');
      } else {
        lockBusy = true;
        window.LFAudio?.playUnlockFail();
        shakePhone();
        const msg = document.getElementById('lock-msg');
        if (msg) msg.textContent = '비밀번호가 일치하지 않습니다.';
        setTimeout(() => {
          state.pinDraft = '';
          lockBusy = false;
          if (!state.phoneUnlocked) {
            const scr = document.getElementById('phone-screen');
            if (scr) renderLockScreen(scr);
          }
        }, 420);
      }
    }
  }

  function renderHome(scr) {
    const apps = [
      { id: 'messages', name: '메시지', icon: '💬', cls: 'ico-msg', badge: '2' },
      { id: 'calls', name: '통화 기록', icon: '📞', cls: 'ico-call', badge: '3' },
      { id: 'gallery', name: '갤러리', icon: '🖼️', cls: 'ico-gal', lock: !state.hiddenUnlocked },
      { id: 'notes', name: '메모', icon: '📝', cls: 'ico-note', lock: !state.vaultUnlocked },
      { id: 'bank', name: '뱅킹', icon: '₩', cls: 'ico-bank' },
      { id: 'trace', name: 'DataTrace', icon: '📡', cls: 'ico-trace', lock: !state.vaultUnlocked }
    ];

    scr.innerHTML = `
      <div class="home-screen">
        <div>
          <div class="home-widget">
            <div class="hw-top">
              <span class="hw-owner">${escHtml(CASE.deviceOwner)}</span>
              <span class="hw-tag">복구율 ${state.vaultUnlocked ? '98%' : (state.hiddenUnlocked ? '81%' : '64%')}</span>
            </div>
            <p class="hw-desc">단서 문장·사진·거래·로그를 눌러 증거 보드에 고정하세요.</p>
          </div>
          <div class="app-grid">
            ${apps.map(a => `
              <button type="button" class="app-tile" data-app="${a.id}">
                <span class="app-icon ${a.cls}">
                  ${a.icon}
                  ${a.badge ? `<span class="app-badge">${a.badge}</span>` : ''}
                  ${a.lock ? `<span class="app-lock-dot">🔒</span>` : ''}
                </span>
                <span class="app-name">${a.name}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="home-dock">
          <span>수집 증거 ${state.pinned.length} / ${CASE.clues.length}</span>
          <button type="button" class="dock-report-btn" id="dock-report-btn">보고서 작성</button>
        </div>
      </div>
    `;

    scr.querySelectorAll('.app-tile').forEach(btn => {
      btn.onclick = () => {
        window.LFAudio?.playKeyTap();
        state.currentApp = btn.dataset.app;
        state.activeThreadId = null;
        state.activeNoteId = null;
        state.inHiddenAlbum = false;
        saveState();
        renderPhone();
      };
    });
    const dockBtn = document.getElementById('dock-report-btn');
    if (dockBtn) dockBtn.onclick = () => openReportModal();
  }

  function appHeader(title, sub) {
    return `
      <div class="app-header">
        <button type="button" class="app-back" id="app-back-btn">‹</button>
        <div class="app-title">${escHtml(title)}</div>
        ${sub ? `<div class="app-sub">${escHtml(sub)}</div>` : ''}
      </div>
    `;
  }

  function bindBack(fn) {
    const b = document.getElementById('app-back-btn');
    if (b) b.onclick = () => {
      stopRecordingIfAny();
      window.LFAudio?.playKeyTap();
      fn();
    };
  }

  // 메시지 앱
  function renderMessages(scr) {
    if (state.activeThreadId) {
      const th = CASE.threads.find(t => t.id === state.activeThreadId);
      if (!th) { state.activeThreadId = null; renderMessages(scr); return; }

      scr.innerHTML = `
        <div class="app-view">
          ${appHeader(th.name, '대화 기록')}
          <div class="app-scroll">
            ${th.messages.map(m => {
              if (m.day) return `<div class="chat-day">${escHtml(m.day)}</div>`;
              const pinCls = m.clueId ? `pinnable ${isPinned(m.clueId) ? 'pinned' : ''}` : '';
              const tag = m.clueId && isPinned(m.clueId) ? `<span class="pin-tag">수집됨</span>` : '';
              return `
                <div class="msg-wrap ${m.from}">
                  <div class="msg-bubble ${pinCls}" ${m.clueId ? `data-clue="${m.clueId}"` : ''}>
                    ${escHtml(m.text)}${tag}
                  </div>
                  <div class="msg-time">${escHtml(m.time)}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      bindBack(() => { state.activeThreadId = null; renderPhone(); });
      scr.querySelectorAll('[data-clue]').forEach(el => {
        el.onclick = () => pinClue(el.dataset.clue);
      });
      return;
    }

    scr.innerHTML = `
      <div class="app-view">
        ${appHeader('메시지', `${CASE.threads.length}개 대화`)}
        <div class="app-scroll">
          ${CASE.threads.map(th => `
            <button type="button" class="thread-row" data-tid="${th.id}">
              <span class="avatar" style="background:${th.color}">${escHtml(th.avatar)}</span>
              <span class="thread-body">
                <span class="thread-top"><span>${escHtml(th.name)}</span><span class="thread-time">${escHtml(th.time)}</span></span>
                <span class="thread-preview">${escHtml(th.preview)}</span>
              </span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    bindBack(() => { state.currentApp = 'home'; renderPhone(); });
    scr.querySelectorAll('[data-tid]').forEach(b => {
      b.onclick = () => {
        window.LFAudio?.playKeyTap();
        state.activeThreadId = b.dataset.tid;
        renderPhone();
      };
    });
  }

  // 통화 기록 앱
  function renderCalls(scr) {
    scr.innerHTML = `
      <div class="app-view">
        ${appHeader('통화 기록', '최근 내역')}
        <div class="app-scroll">
          ${CASE.calls.map(c => {
            const cls = c.clueId ? `pinnable ${isPinned(c.clueId) ? 'pinned' : ''}` : '';
            const icon = c.type === 'missed' ? '↙' : (c.type === 'in' ? '↓' : '↑');
            const tag = c.clueId && isPinned(c.clueId) ? `<span class="pin-tag">수집됨</span>` : '';
            return `
              <div class="call-row ${cls}" ${c.clueId ? `data-clue="${c.clueId}"` : ''}>
                <div>
                  <div class="call-name ${c.type === 'missed' ? 'missed' : ''}">${icon} ${escHtml(c.name)}${tag}</div>
                  <div class="call-meta">${escHtml(c.label)}${c.dur ? ` · ${escHtml(c.dur)}` : ''}</div>
                </div>
                <div class="call-time">${escHtml(c.time)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    bindBack(() => { state.currentApp = 'home'; renderPhone(); });
    scr.querySelectorAll('[data-clue]').forEach(el => {
      el.onclick = () => pinClue(el.dataset.clue);
    });
  }

  // 갤러리 앱
  function renderGallery(scr) {
    const showHidden = state.inHiddenAlbum && state.hiddenUnlocked;
    const list = CASE.photos.filter(p => showHidden ? p.hidden : !p.hidden);

    scr.innerHTML = `
      <div class="app-view">
        ${appHeader(showHidden ? '숨김 앨범' : '갤러리', showHidden ? '복구 완료' : '최근 사진')}
        <div class="app-scroll">
          <div class="gal-grid">
            ${list.map(p => {
              const pinned = p.clueId && isPinned(p.clueId);
              return `
                <button type="button" class="gal-card pinnable ${pinned ? 'pinned' : ''}" data-pid="${p.id}">
                  ${CASE.art[p.artKey]}
                  <div class="gal-cap">${escHtml(p.title)}${pinned ? ' ✓' : ''}</div>
                </button>
              `;
            }).join('')}
            ${!showHidden ? `
              <button type="button" class="gal-folder" id="btn-hidden-folder">
                <span style="font-size:24px">${state.hiddenUnlocked ? '📂' : '🔒'}</span>
                <span>숨김 앨범</span>
                <small>${state.hiddenUnlocked ? '2장의 사진 열람 가능' : '4자리 비밀번호 필요'}</small>
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    bindBack(() => {
      if (showHidden) state.inHiddenAlbum = false;
      else state.currentApp = 'home';
      renderPhone();
    });

    scr.querySelectorAll('[data-pid]').forEach(btn => {
      btn.onclick = () => {
        const photo = CASE.photos.find(p => p.id === btn.dataset.pid);
        if (photo) openPhotoModal(photo);
      };
    });

    const hf = document.getElementById('btn-hidden-folder');
    if (hf) {
      hf.onclick = () => {
        if (state.hiddenUnlocked) {
          state.inHiddenAlbum = true;
          renderPhone();
        } else {
          openPinModal('hidden', '숨김 앨범 잠금', '힌트: 메모장 「검토할 것」을 먼저 확인하세요.');
        }
      };
    }
  }

  // 메모 앱
  function renderNotes(scr) {
    if (state.activeNoteId) {
      const note = CASE.notes.find(n => n.id === state.activeNoteId);
      if (!note) { state.activeNoteId = null; renderNotes(scr); return; }
      scr.innerHTML = `
        <div class="app-view">
          ${appHeader(note.title, '메모 상세')}
          <div class="app-scroll">
            <div class="note-detail-box">${escHtml(note.body)}</div>
          </div>
        </div>
      `;
      bindBack(() => { state.activeNoteId = null; renderPhone(); });
      return;
    }

    scr.innerHTML = `
      <div class="app-view">
        ${appHeader('메모', `${CASE.notes.length}개 메모`)}
        <div class="app-scroll">
          ${CASE.notes.map(n => {
            const isLock = n.locked && !state.vaultUnlocked;
            return `
              <button type="button" class="note-card ${isLock ? 'locked' : ''}" data-nid="${n.id}">
                <div class="note-title">${isLock ? '🔒 ' : ''}${escHtml(n.title)}</div>
                <div class="note-preview">${escHtml(isLock ? n.preview : n.body.split('\n')[0])}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
    bindBack(() => { state.currentApp = 'home'; renderPhone(); });
    scr.querySelectorAll('[data-nid]').forEach(btn => {
      btn.onclick = () => {
        const note = CASE.notes.find(n => n.id === btn.dataset.nid);
        if (!note) return;
        if (note.locked && !state.vaultUnlocked) {
          openPinModal('vault', '1014 백업 잠금', note.lockHint);
        } else {
          window.LFAudio?.playKeyTap();
          state.activeNoteId = note.id;
          renderPhone();
        }
      };
    });
  }

  // 뱅킹 앱
  function renderBank(scr) {
    scr.innerHTML = `
      <div class="app-view">
        ${appHeader('뱅킹', '입출금 내역')}
        <div class="app-scroll">
          <div class="bank-hero">
            <div class="bank-label">주거래 입출금 계좌</div>
            <div class="bank-bal">${escHtml(CASE.bankBalance)}</div>
          </div>
          ${CASE.transactions.map(tx => {
            const cls = tx.clueId ? `pinnable ${isPinned(tx.clueId) ? 'pinned' : ''}` : '';
            const tag = tx.clueId && isPinned(tx.clueId) ? `<span class="pin-tag">수집됨</span>` : '';
            return `
              <div class="tx-row ${cls}" ${tx.clueId ? `data-clue="${tx.clueId}"` : ''}>
                <div class="tx-main">
                  <strong>${escHtml(tx.title)}${tag}</strong>
                  <div class="tx-meta">${escHtml(tx.meta)}</div>
                  ${tx.memo ? `<div class="tx-memo">${escHtml(tx.memo)}</div>` : ''}
                </div>
                <div class="tx-amt">${escHtml(tx.amt)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    bindBack(() => { state.currentApp = 'home'; renderPhone(); });
    scr.querySelectorAll('[data-clue]').forEach(el => {
      el.onclick = () => pinClue(el.dataset.clue);
    });
  }

  // DataTrace 앱 (로그 + 손상 녹음)
  function renderTrace(scr) {
    const rec = CASE.recording;
    const recPinned = isPinned(rec.clueId);

    scr.innerHTML = `
      <div class="app-view">
        ${appHeader('DataTrace', '시스템 포렌식 로그')}
        <div class="app-scroll">
          <div class="rec-box">
            <div class="rec-top">
              <strong style="font-size:12.5px;color:#fecaca;">🎙 ${escHtml(rec.file)}</strong>
              <span style="font-size:10px;color:${state.vaultUnlocked ? '#86efac' : '#fde047'};font-weight:700;">
                ${state.vaultUnlocked ? '복구 완료' : '암호화됨'}
              </span>
            </div>
            ${!state.vaultUnlocked ? `
              <p style="margin:0 0 9px;font-size:11px;color:#cbd5e1;">${escHtml(rec.lockHint)}</p>
              <button type="button" class="btn-primary full" id="btn-unlock-rec">🔒 손상 녹음 복구하기</button>
            ` : `
              <div class="rec-waves ${recPlaying ? 'playing' : ''}" id="rec-waves">
                ${Array.from({ length: 16 }, (_, i) => `<span style="animation-delay:${(i % 5) * 0.09}s"></span>`).join('')}
              </div>
              <div class="rec-ctrl">
                <button type="button" class="tb-btn accent" id="btn-rec-play">${recPlaying ? '⏹ 정지' : '▶ 재생'}</button>
                <button type="button" class="tb-btn" id="btn-rec-speed">${recSpeed}x</button>
                <span class="rec-time" id="rec-time">${formatSec(recElapsed)} / ${formatSec(rec.duration)}</span>
              </div>
              <div class="rec-lines" id="rec-lines">
                ${rec.lines.map(ln => {
                  const shown = recDoneOnce || recElapsed >= ln.t;
                  const roleCls = `role-${ln.voiceRole || 'fx'}`;
                  const badgeLabel = ln.badge || ln.speaker;
                  return `<div class="rec-line ${shown ? 'shown' : ''} ${ln.key ? 'key' : ''} ${ln.whisper ? 'whisper' : ''}" data-t="${ln.t}">
                    <span class="rec-ts">[${formatSec(ln.t)}]</span><span class="rec-badge ${roleCls}">${escHtml(badgeLabel)}</span> ${escHtml(ln.text)}
                  </div>`;
                }).join('')}
              </div>
              <button type="button" class="tb-btn ${recPinned ? 'active' : 'accent'}" style="width:100%;margin-top:9px;" id="btn-pin-rec">
                ${recPinned ? '✓ E-12 녹음 증거 수집됨' : '📌 이 녹음 핵심 구간을 증거로 수집'}
              </button>
            `}
          </div>

          <div style="font-size:11px;color:#94a3b8;font-weight:700;margin-top:4px;">하드웨어 · 무선 신호 기록</div>
          ${CASE.logs.map(lg => {
            const cls = lg.clueId ? `pinnable ${isPinned(lg.clueId) ? 'pinned' : ''}` : '';
            const tag = lg.clueId && isPinned(lg.clueId) ? `<span class="pin-tag">수집됨</span>` : '';
            return `
              <div class="log-row ${lg.level} ${cls}" ${lg.clueId ? `data-clue="${lg.clueId}"` : ''}>
                <div class="log-head"><span>[${escHtml(lg.tag)}]</span><span>${escHtml(lg.time)}</span></div>
                <div>${escHtml(lg.text)}${tag}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    bindBack(() => { state.currentApp = 'home'; renderPhone(); });

    scr.querySelectorAll('[data-clue]').forEach(el => {
      el.onclick = () => pinClue(el.dataset.clue);
    });

    const unBtn = document.getElementById('btn-unlock-rec');
    if (unBtn) {
      unBtn.onclick = () => openPinModal('vault', '손상 녹음 복구', rec.lockHint);
    }

    const playBtn = document.getElementById('btn-rec-play');
    if (playBtn) {
      playBtn.onclick = () => {
        window.LFAudio?.unlock();
        if (recPlaying) {
          stopRecordingIfAny();
          renderTrace(scr);
          return;
        }
        recPlaying = true;
        recElapsed = 0;
        const waves = document.getElementById('rec-waves');
        if (waves) waves.classList.add('playing');
        playBtn.textContent = '⏹ 정지';

        window.LFAudio?.playRecStart(
          rec.duration,
          recSpeed,
          (sec) => {
            recElapsed = sec;
            const tEl = document.getElementById('rec-time');
            if (tEl) tEl.textContent = `${formatSec(sec)} / ${formatSec(rec.duration)}`;
            document.querySelectorAll('#rec-lines .rec-line').forEach(row => {
              if (recDoneOnce || sec >= Number(row.dataset.t)) row.classList.add('shown');
            });
          },
          () => {
            recPlaying = false;
            recDoneOnce = true;
            recElapsed = rec.duration;
            if (state.currentApp === 'trace') {
              const curScr = document.getElementById('phone-screen');
              if (curScr) renderTrace(curScr);
            }
          }
        );
      };
    }

    const spdBtn = document.getElementById('btn-rec-speed');
    if (spdBtn) {
      spdBtn.onclick = () => {
        recSpeed = recSpeed === 1 ? 2 : 1;
        spdBtn.textContent = `${recSpeed}x`;
      };
    }

    const pinRecBtn = document.getElementById('btn-pin-rec');
    if (pinRecBtn) {
      pinRecBtn.onclick = () => pinClue(rec.clueId);
    }
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  // =========================================================================
  // 사진 확대 모달
  // =========================================================================
  function openPhotoModal(photo) {
    if (!photo) return;
    document.getElementById('photo-modal-title').textContent = photo.title;
    document.getElementById('photo-modal-art').innerHTML = CASE.art[photo.artKey];
    document.getElementById('photo-modal-meta').innerHTML = `
      <div><strong>촬영 일시:</strong> ${escHtml(photo.date)}</div>
      <div><strong>위치:</strong> ${escHtml(photo.loc)}</div>
      <div><strong>메모:</strong> ${escHtml(photo.note)}</div>
    `;
    const foot = document.getElementById('photo-modal-foot');
    if (photo.clueId) {
      const done = isPinned(photo.clueId);
      foot.innerHTML = `<button type="button" class="${done ? 'tb-btn active' : 'btn-primary'}" id="btn-photo-pin">${done ? '✓ 증거 수집 완료' : '📌 이 사진을 증거로 수집'}</button>`;
      document.getElementById('btn-photo-pin').onclick = () => {
        pinClue(photo.clueId);
        document.getElementById('modal-photo').hidden = true;
      };
    } else {
      foot.innerHTML = `<button type="button" class="tb-btn" data-close="modal-photo">닫기</button>`;
      foot.querySelector('[data-close]').onclick = () => { document.getElementById('modal-photo').hidden = true; };
    }
    document.getElementById('modal-photo').hidden = false;
  }

  // =========================================================================
  // 서브 잠금 키패드 모달 (숨김 앨범 4729 / 백업·녹음 2328)
  // =========================================================================
  function openPinModal(target, title, hint) {
    state.pinTarget = target;
    state.pinDraft = '';
    modalPinBusy = false;
    document.getElementById('pin-modal-title').textContent = title;
    document.getElementById('pin-modal-hint').textContent = hint;
    document.getElementById('pin-modal-msg').textContent = '';
    updateModalPinDots();

    const kp = document.getElementById('pin-modal-keypad');
    kp.innerHTML = renderKeypadMarkup('mpin');
    kp.querySelectorAll('[data-mpin-key]').forEach(btn => {
      btn.onclick = () => handleModalPinKey(btn.dataset.mpinKey);
    });
    document.getElementById('modal-pin').hidden = false;
  }

  function updateModalPinDots() {
    document.querySelectorAll('#pin-modal-dots span').forEach((sp, i) => {
      sp.classList.toggle('filled', i < state.pinDraft.length);
    });
  }

  function handleModalPinKey(k) {
    if (!state.pinTarget || modalPinBusy) return;
    window.LFAudio?.unlock();
    if (k === '지움') { state.pinDraft = ''; window.LFAudio?.playKeyTap(); }
    else if (k === '←') { state.pinDraft = state.pinDraft.slice(0, -1); window.LFAudio?.playKeyTap(); }
    else if (/^\d$/.test(k) && state.pinDraft.length < 4) { state.pinDraft += k; window.LFAudio?.playKeyTap(); }
    updateModalPinDots();

    if (state.pinDraft.length === 4) {
      const answer = state.pinTarget === 'hidden' ? CASE.passcodes.hiddenAlbum : CASE.passcodes.vault;
      if (state.pinDraft === answer) {
        const solvedTarget = state.pinTarget;
        state.pinTarget = null;
        state.pinDraft = '';
        clearHintConfirm();
        document.getElementById('modal-pin').hidden = true;
        window.LFAudio?.playUnlockOk();

        if (solvedTarget === 'hidden') {
          state.hiddenUnlocked = true;
          state.inHiddenAlbum = true;
          pushPhoneNotif('갤러리', '숨김 앨범 잠금 해제! 2장의 증거 사진이 복원되었습니다.');
        } else {
          state.vaultUnlocked = true;
          if (state.currentApp === 'notes') state.activeNoteId = 'n_backup';
          pushPhoneNotif('복구 완료', '1014 백업 메모와 DataTrace 음성 녹음(rec_2335.m4a)이 동시에 해금되었습니다!');
        }
        saveState();
        renderStages();
        renderHints();
        updateCounters();
        renderPhone();
      } else {
        modalPinBusy = true;
        window.LFAudio?.playUnlockFail();
        document.getElementById('pin-modal-msg').textContent = '암호가 맞지 않습니다. 단서를 다시 확인하세요.';
        setTimeout(() => {
          state.pinDraft = '';
          modalPinBusy = false;
          updateModalPinDots();
        }, 380);
      }
    }
  }

  // =========================================================================
  // 최종 보고서 & 모순 대조 아레나 & 엔딩 판정
  // =========================================================================
  function fillClueSelect(sel, placeholder, selectedVal) {
    const options = state.pinned.map(id => getClue(id)).filter(Boolean);
    sel.innerHTML = `<option value="">${escHtml(placeholder)}</option>` +
      options.map(c => `<option value="${c.id}" ${c.id === selectedVal ? 'selected' : ''}>${escHtml(c.code)} · ${escHtml(c.title)}</option>`).join('');
  }

  function openReportModal() {
    const d = state.reportDraft;
    document.getElementById('rep-suspect').value = d.suspect || '';
    fillClueSelect(document.getElementById('rep-pair-a'), '— 증거 A 선택 —', d.pairA);
    fillClueSelect(document.getElementById('rep-pair-b'), '— 증거 B 선택 —', d.pairB);
    fillClueSelect(document.getElementById('rep-motive'), '— 범행 동기 증거 —', d.motive);
    fillClueSelect(document.getElementById('rep-vehicle'), '— 차량 특정 증거 —', d.vehicle);
    document.getElementById('rep-secret-loc').value = d.secretLoc || '';
    document.getElementById('clash-arena').hidden = true;
    document.getElementById('clash-note').textContent = '';
    document.getElementById('modal-report').hidden = false;
  }

  function syncReportDraft() {
    state.reportDraft = {
      suspect: document.getElementById('rep-suspect').value,
      pairA: document.getElementById('rep-pair-a').value,
      pairB: document.getElementById('rep-pair-b').value,
      motive: document.getElementById('rep-motive').value,
      vehicle: document.getElementById('rep-vehicle').value,
      secretLoc: document.getElementById('rep-secret-loc').value.trim()
    };
    saveState();
  }

  function evaluatePair(a, b) {
    const set = new Set([a, b]);
    if (!a || !b || a === b) return { level: 'none', stamp: '', note: '서로 다른 두 증거를 선택해 주세요.' };
    if (set.has('clue_fake_alibi') && set.has('clue_bt_log')) {
      return { level: 'ok', stamp: '모순 확인', note: '최민호의 “22:10 귀가” 진술과 23:45 차량 블루투스 근접 로그가 정면 충돌합니다!' };
    }
    if (set.has('clue_fake_alibi') && (set.has('clue_missed_call') || set.has('clue_audio_rec') || set.has('clue_water_log'))) {
      return { level: 'warn', stamp: '정황 충돌', note: '의미 있는 충돌이지만, 최민호의 물리적 현장 체류를 확정하는 가장 결정적인 기록(M_Sorento_4081)을 찾아보세요.' };
    }
    return { level: 'fail', stamp: '입증 실패', note: '두 증거만으로는 거짓 알리바이를 직접 반박하기 어렵습니다.' };
  }

  function runClashPreview() {
    syncReportDraft();
    const { pairA, pairB } = state.reportDraft;
    const res = evaluatePair(pairA, pairB);
    const noteEl = document.getElementById('clash-note');
    const arena = document.getElementById('clash-arena');

    if (res.level === 'none') {
      arena.hidden = true;
      noteEl.textContent = res.note;
      return;
    }

    if (res.level === 'ok' && !state.pairVerified) {
      state.pairVerified = true;
      saveState();
      renderHints();
    }

    const cA = getClue(pairA);
    const cB = getClue(pairB);
    document.getElementById('clash-a').innerHTML = `<strong>${escHtml(cA.code)}</strong><br>${escHtml(cA.title)}`;
    document.getElementById('clash-b').innerHTML = `<strong>${escHtml(cB.code)}</strong><br>${escHtml(cB.title)}`;
    const st = document.getElementById('clash-stamp');
    st.textContent = res.stamp;
    st.className = `clash-stamp ${res.level === 'ok' ? '' : (res.level === 'warn' ? 'warn' : 'fail')}`;
    arena.hidden = false;
    noteEl.textContent = res.note;
    window.LFAudio?.playStamp(res.level === 'ok');
  }

  function submitReport() {
    syncReportDraft();
    const d = state.reportDraft;
    if (!d.suspect) {
      showToast('용의자를 먼저 지목해 주세요.');
      return;
    }

    const pairRes = evaluatePair(d.pairA, d.pairB);
    const isChoi = d.suspect === 'choi';
    const hasExactPair = pairRes.level === 'ok';
    const hasMotive = d.motive === 'clue_fake_invoices' || d.motive === 'clue_receipt';
    const hasVehicle = d.vehicle === 'clue_car_photo';
    const normLoc = d.secretLoc.replace(/\s+/g, '');
    const hasSecretLoc = normLoc.includes('필름통') && normLoc.includes('7');

    if (hasExactPair) state.pairVerified = true;

    let rank = 'C';
    let title = '';
    let summary = '';
    let soundKind = 'bad';

    if (!isChoi) {
      rank = 'C';
      soundKind = 'bad';
      title = '빗나간 추적';
      summary = d.suspect === 'dohyun'
        ? '남자친구 박도현이 유력 용의자로 지목되어 참고인 조사를 받는 48시간 동안, 진짜 범인 최민호 과장은 청해컨설팅 서버와 차량 블랙박스를 모두 파기했습니다. 연화역 14번 보관함의 침수 단말기는 단순 가출자의 유실물로 봉인되었습니다.'
        : '지목한 인물은 사건의 주범이 아닙니다. 경찰 수사가 방향을 잃은 사이 횡령 정황은 은폐되었고, 윤서연의 행방은 여전히 묘연합니다.';
    } else if (hasExactPair && d.motive === 'clue_fake_invoices' && hasVehicle && hasSecretLoc) {
      rank = 'S';
      soundKind = 'truth';
      title = '보관함 밖의 새벽';
      summary = '완벽한 복구 보고서입니다. 최민호 과장의 거짓 알리바이 문자와 23:45 블루투스 로그(M_Sorento_4081), 지하주차장 SUV 사진(48도 4081), 4억 2,000만 원 허위 세금계산서가 맞물리며 긴급 체포 영장이 발부되었습니다. 박도현이 맡고 있던 「필름통 7번」 microSD 원본도 안전하게 회수되었고, 윤서연은 다음 날 새벽 언니와 재회했습니다.';
    } else {
      const score = (hasExactPair ? 2 : (pairRes.level === 'warn' ? 1 : 0)) + (hasMotive ? 1 : 0) + (hasVehicle ? 1 : 0) + (hasSecretLoc ? 1 : 0);
      rank = score >= 4 ? 'A' : 'B';
      soundKind = 'partial';
      title = '반쪽짜리 보고서';
      summary = '진범 최민호 과장을 정확히 지목했지만, 일부 핵심 물증 또는 원본 은닉 위치가 누락되었습니다. 최민호는 일단 불구속 수사로 전환되었고, 윤서연은 완벽한 증거가 확보될 때까지 은신을 이어 가기로 했습니다. 부족한 증거를 채워 다시 제출할 수 있습니다.';
    }

    state.endingRank = rank;
    saveState();
    document.getElementById('modal-report').hidden = true;

    const stamp = document.getElementById('ending-stamp');
    stamp.textContent = rank;
    stamp.className = `ending-stamp rank-${rank}`;
    document.getElementById('ending-title').textContent = title;
    document.getElementById('ending-summary').textContent = summary;

    const checks = [
      { ok: isChoi, text: `핵심 용의자 지목: ${isChoi ? '최민호 과장 (정답)' : '오판 (진범: 최민호 과장)'}` },
      { ok: hasExactPair, text: `거짓 알리바이 모순 쌍: ${hasExactPair ? 'E-09 ↔ E-07 완벽 입증' : (pairRes.level === 'warn' ? '정황 충돌 확인 (E-07 블루투스 로그 권장)' : '핵심 모순 쌍 누락')}` },
      { ok: d.motive === 'clue_fake_invoices', text: `범행 동기 증거: ${d.motive === 'clue_fake_invoices' ? 'E-10 허위 세금계산서 확인' : (d.motive === 'clue_receipt' ? '부분 확인 (숨김 앨범 E-10 권장)' : '미제출')}` },
      { ok: hasVehicle, text: `차량 특정 증거: ${hasVehicle ? 'E-11 지하주차장 48도 4081 일치' : '누락'}` },
      { ok: hasSecretLoc, text: `원본 microSD 위치: ${hasSecretLoc ? '필름통 7번 확인' : '누락 또는 불일치'}` }
    ];
    document.getElementById('ending-checks').innerHTML = checks.map(ch =>
      `<div class="ec-row ${ch.ok ? 'ok' : 'miss'}">${ch.ok ? '✅' : '✕'} ${escHtml(ch.text)}</div>`
    ).join('');

    document.getElementById('ending-timeline').innerHTML = CASE.timeline.map(t =>
      `<div class="tl-item"><strong>${escHtml(t.time)}</strong><span>${escHtml(t.text)}</span></div>`
    ).join('');

    document.getElementById('modal-ending').hidden = false;
    window.LFAudio?.playVerdict(soundKind);
    renderStages();
    renderHints();
    updateCounters();

    if (!state.cookieShown) {
      setTimeout(() => {
        state.cookieShown = true;
        saveState();
        const card = document.getElementById('cookie-card');
        const txt = document.getElementById('cookie-text');
        if (card) card.hidden = false;
        if (txt) txt.textContent = `“${CASE.cookieMessage}”`;
        pushPhoneNotif('미확인 발신자', CASE.cookieMessage, 6500);
        window.LFAudio?.playMsgPing();
      }, 2800);
    }
  }

  // =========================================================================
  // 초기화 및 이벤트 바인딩
  // =========================================================================
  function fullReset() {
    stopRecordingIfAny();
    clearHintConfirm();
    lockBusy = false;
    modalPinBusy = false;
    state = defaultState();
    recDoneOnce = false;
    recElapsed = 0;
    try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
    document.getElementById('cookie-card').hidden = true;
    document.getElementById('modal-ending').hidden = true;
    document.getElementById('modal-report').hidden = true;
    document.getElementById('modal-photo').hidden = true;
    document.getElementById('modal-pin').hidden = true;
    renderAll();
    showToast('처음 상태로 초기화되었습니다.');
  }

  function renderAll() {
    renderDossier();
    renderStages();
    renderHints();
    renderBoard();
    renderPhone();
    updateCounters();
  }

  function bindEvents() {
    document.getElementById('phone-home-bar').onclick = () => {
      if (!state.phoneUnlocked) return;
      stopRecordingIfAny();
      window.LFAudio?.playKeyTap();
      state.currentApp = 'home';
      state.activeThreadId = null;
      state.activeNoteId = null;
      state.inHiddenAlbum = false;
      saveState();
      renderPhone();
    };

   document.getElementById('btn-rain').onclick = (e) => {
      window.LFAudio?.unlock();
      const on = window.LFAudio?.toggleRain();
      e.target.textContent = on ? '🌧 빗소리 ON' : '🌧 빗소리 OFF';
      e.target.classList.toggle('active', Boolean(on));
    };
    document.getElementById('btn-mute').onclick = (e) => {
      window.LFAudio?.unlock();
      const muted = window.LFAudio?.toggleMute();
      e.target.textContent = muted ? '🔇 음향 OFF' : '🔊 음향 ON';
      if (muted) {
        const rb = document.getElementById('btn-rain');
        rb.textContent = '🌧 빗소리 OFF';
        rb.classList.remove('active');
      }
    };

    document.getElementById('btn-reset').onclick = (e) => {
      if (!resetConfirm) {
        resetConfirm = true;
        e.target.textContent = '정말 초기화?';
        e.target.classList.add('confirm');
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          resetConfirm = false;
          e.target.textContent = '↺ 초기화';
          e.target.classList.remove('confirm');
        }, 3000);
        return;
      }
      resetConfirm = false;
      e.target.textContent = '↺ 초기화';
      e.target.classList.remove('confirm');
      fullReset();
    };

    document.querySelectorAll('.bf-btn').forEach(btn => {
      btn.onclick = () => {
        state.boardCat = btn.dataset.cat;
        renderBoard();
      };
    });

    document.getElementById('btn-open-report').onclick = openReportModal;
    document.getElementById('btn-check-pair').onclick = runClashPreview;
    document.getElementById('btn-submit-report').onclick = submitReport;
    document.getElementById('btn-ending-close').onclick = () => { document.getElementById('modal-ending').hidden = true; };
    document.getElementById('btn-ending-replay').onclick = fullReset;

    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.close;
        document.getElementById(id).hidden = true;
        if (id === 'modal-pin') { state.pinTarget = null; state.pinDraft = ''; modalPinBusy = false; }
      };
    });
    document.querySelectorAll('.modal-backdrop').forEach(bd => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) {
          bd.hidden = true;
          if (bd.id === 'modal-pin') { state.pinTarget = null; state.pinDraft = ''; modalPinBusy = false; }
        }
      });
    });

    document.querySelectorAll('.m-tab').forEach(tab => {
      tab.onclick = () => {
        document.querySelectorAll('.m-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.pane;
        document.getElementById('pane-dossier').classList.toggle('active', target === 'dossier');
        document.getElementById('pane-phone').classList.toggle('active', target === 'phone');
        document.getElementById('pane-board').classList.toggle('active', target === 'board');
      };
    });

    document.addEventListener('keydown', (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'select' || tag === 'textarea') return;

      if (e.key === 'Escape') {
        ['modal-photo', 'modal-pin', 'modal-report', 'modal-ending'].forEach(id => {
          document.getElementById(id).hidden = true;
        });
        state.pinTarget = null;
        state.pinDraft = '';
        modalPinBusy = false;
        return;
      }

      const pinModalOpen = !document.getElementById('modal-pin').hidden;
      if (pinModalOpen && state.pinTarget) {
        if (/^\d$/.test(e.key)) handleModalPinKey(e.key);
        else if (e.key === 'Backspace') handleModalPinKey('←');
        return;
      }

      if (!state.phoneUnlocked) {
        if (/^\d$/.test(e.key)) handleLockKey(e.key);
        else if (e.key === 'Backspace') handleLockKey('←');
      }
    });
  }

  bindEvents();
  renderAll();
})();