window.LF_CASES = window.LF_CASES || {};
window.LF_CURRENT_CASE_ID = 'case001';

window.LF_CASES.case001 = {
  id: 'case001',
  badge: 'CASE #001',
  dossierNo: 'LF-2026-1014-01',
  title: '4번 출구 물품보관함',
  deviceOwner: '윤서연 (29)',
  deviceModel: '침수 복구 스마트폰 · 128GB',
  foundAt: '연화역 4번 출구 무인보관함 14번',
  client: '윤지연 (언니 · 33)',
  brief: '“동생이 10월 14일 밤 이후 연락 두절이에요. 경찰은 단순 가출로 넘겼습니다. 누구와 마지막으로 만났는지, 어디로 갔는지 꼭 알아봐 주세요.”',
  passcodes: {
    phone: '0918',
    hiddenAlbum: '4729',
    vault: '2328'
  },
  cookieMessage: '14번 확인. 회수하지 마. 내일 밤 두 번째 단말기가 간다.',

  hintPolicy: {
    maxCredits: 3,
    hideSolved: true
  },

  // 고해상도 인라인 SVG 삽화 6종 (추후 원화 이미지 교체 슬롯 / defs ID 완전 분리)
  art: {
    wall_0918: `
      <svg viewBox="0 0 360 660" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="w0918_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#060b14"/>
            <stop offset="36%" stop-color="#0e1a2d"/>
            <stop offset="68%" stop-color="#182a42"/>
            <stop offset="100%" stop-color="#0a111a"/>
          </linearGradient>
          <radialGradient id="w0918_lampCone" cx="50%" cy="10%" r="72%">
            <stop offset="0%" stop-color="rgba(254,243,199,0.52)"/>
            <stop offset="28%" stop-color="rgba(245,158,11,0.22)"/>
            <stop offset="68%" stop-color="rgba(245,158,11,0.05)"/>
            <stop offset="100%" stop-color="rgba(245,158,11,0)"/>
          </radialGradient>
          <radialGradient id="w0918_halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.95"/>
            <stop offset="26%" stop-color="#f59e0b" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="w0918_ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f1722"/>
            <stop offset="45%" stop-color="#0a1017"/>
            <stop offset="100%" stop-color="#05080c"/>
          </linearGradient>
          <linearGradient id="w0918_umb" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3b82f6"/>
            <stop offset="55%" stop-color="#1d4ed8"/>
            <stop offset="100%" stop-color="#1e3a8a"/>
          </linearGradient>
          <radialGradient id="w0918_vig" cx="50%" cy="46%" r="65%">
            <stop offset="55%" stop-color="rgba(0,0,0,0)"/>
            <stop offset="100%" stop-color="rgba(2,5,10,0.68)"/>
          </radialGradient>
          <linearGradient id="w0918_puddle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(251,191,36,0.22)"/>
            <stop offset="50%" stop-color="rgba(56,189,248,0.12)"/>
            <stop offset="100%" stop-color="rgba(15,23,42,0)"/>
          </linearGradient>
          <filter id="w0918_soft">
            <feGaussianBlur stdDeviation="2.4"/>
          </filter>
        </defs>

        <!-- 밤하늘 & 먹구름 -->
        <rect width="360" height="660" fill="url(#w0918_sky)"/>
        <g opacity="0.28" filter="url(#w0918_soft)">
          <ellipse cx="88" cy="110" rx="110" ry="28" fill="#1e293b"/>
          <ellipse cx="268" cy="90" rx="135" ry="34" fill="#172033"/>
          <ellipse cx="180" cy="175" rx="170" ry="26" fill="#0f172a"/>
        </g>

        <!-- 원경 서울 스카이라인 실루엣 & 희미한 창문 불빛 -->
        <g fill="#0a1220" opacity="0.9">
          <rect x="0" y="292" width="38" height="160"/>
          <rect x="40" y="268" width="28" height="184"/>
          <rect x="72" y="308" width="44" height="144"/>
          <rect x="122" y="282" width="34" height="170"/>
          <rect x="292" y="276" width="30" height="176"/>
          <rect x="324" y="256" width="40" height="196"/>
        </g>
        <g fill="#fde68a" opacity="0.32">
          <rect x="48" y="282" width="3" height="4"/><rect x="56" y="294" width="3" height="4"/>
          <rect x="48" y="310" width="3" height="4"/><rect x="132" y="298" width="3" height="4"/>
          <rect x="142" y="312" width="3" height="4"/><rect x="300" y="292" width="3" height="4"/>
          <rect x="334" y="274" width="4" height="4"/><rect x="346" y="288" width="4" height="4"/>
          <rect x="334" y="306" width="4" height="4"/><rect x="14" y="318" width="3" height="4"/>
        </g>

        <!-- 공원 수목 실루엣 (중경) -->
        <path d="M0 368 Q32 318 76 348 Q112 314 154 344 Q196 320 238 352 Q284 316 328 346 Q348 332 360 344 L360 456 L0 456 Z" fill="#0b151e"/>
        <path d="M0 392 Q54 348 118 378 Q174 346 244 374 Q306 344 360 370 L360 458 L0 458 Z" fill="#081017"/>

        <!-- 원경 공원 가로등 보케 -->
        <g filter="url(#w0918_soft)" opacity="0.55">
          <circle cx="58" cy="362" r="8" fill="#fbbf24"/>
          <circle cx="118" cy="370" r="6" fill="#38bdf8"/>
          <circle cx="312" cy="358" r="7" fill="#fbbf24"/>
        </g>

        <!-- 메인 나트륨 가로등 빛기둥 -->
        <polygon points="242,188 268,188 355,495 135,495" fill="url(#w0918_lampCone)"/>
        <circle cx="255" cy="186" r="84" fill="url(#w0918_halo)"/>
        <rect x="252" y="186" width="6" height="278" fill="#1e293b"/>
        <rect x="253" y="186" width="1.5" height="278" fill="#64748b" opacity="0.45"/>
        <path d="M235 186 Q255 170 275 186 Z" fill="#1f2937"/>
        <ellipse cx="255" cy="187" rx="18" ry="5.5" fill="#fef9c3"/>
        <rect x="247" y="458" width="16" height="8" rx="1.5" fill="#111827"/>

        <!-- 젖은 보도블록 바닥 & 원근 줄눈 -->
        <rect x="0" y="446" width="360" height="214" fill="url(#w0918_ground)"/>
        <g stroke="rgba(148,163,184,0.09)" stroke-width="1">
          <line x1="0" y1="458" x2="360" y2="458"/>
          <line x1="0" y1="480" x2="360" y2="480"/>
          <line x1="0" y1="510" x2="360" y2="510"/>
          <line x1="0" y1="548" x2="360" y2="548"/>
          <line x1="0" y1="598" x2="360" y2="598"/>
          <line x1="180" y1="446" x2="10" y2="660"/>
          <line x1="180" y1="446" x2="120" y2="660"/>
          <line x1="180" y1="446" x2="245" y2="660"/>
          <line x1="180" y1="446" x2="355" y2="660"/>
        </g>

        <!-- 바닥 빗물 웅덩이 & 가로등 반사 -->
        <ellipse cx="242" cy="518" rx="108" ry="30" fill="url(#w0918_puddle)"/>
        <ellipse cx="146" cy="492" rx="68" ry="12" fill="rgba(37,99,235,0.14)"/>
        <ellipse cx="255" cy="482" rx="56" ry="9" fill="rgba(253,224,71,0.16)" filter="url(#w0918_soft)"/>
        <g stroke="rgba(186,230,253,0.18)" stroke-width="1" fill="none">
          <ellipse cx="215" cy="514" rx="14" ry="3.2"/>
          <ellipse cx="286" cy="528" rx="10" ry="2.4"/>
          <ellipse cx="122" cy="502" rx="8" ry="1.8"/>
        </g>

        <!-- 벤치 그림자 -->
        <ellipse cx="148" cy="470" rx="88" ry="10" fill="rgba(0,0,0,0.62)"/>

        <!-- 공원 나무 벤치 (등받이·팔걸이·하이라이트) -->
        <g>
          <rect x="78" y="388" width="142" height="9" rx="2" fill="#443426"/>
          <rect x="78" y="388" width="142" height="2" rx="1" fill="#8b6b4a" opacity="0.45"/>
          <rect x="78" y="401" width="142" height="9" rx="2" fill="#3a2c20"/>
          <rect x="74" y="422" width="150" height="10" rx="2" fill="#4a3829"/>
          <rect x="74" y="422" width="150" height="2.2" rx="1" fill="#9c7a56" opacity="0.5"/>
          <rect x="74" y="434" width="150" height="6" rx="1.5" fill="#2b2017"/>
          <!-- 철제 다리 -->
          <path d="M90 388 L90 468 M208 388 L208 468" stroke="#18202b" stroke-width="6" stroke-linecap="round"/>
          <path d="M80 416 L100 416 M198 416 L218 416" stroke="#243040" stroke-width="4" stroke-linecap="round"/>
          <rect x="86" y="463" width="10" height="5" fill="#0b0f14"/>
          <rect x="202" y="463" width="10" height="5" fill="#0b0f14"/>
        </g>

        <!-- 파란 우산 (입체 뼈대·빗물 반사·물방울) -->
        <g>
          <path d="M167 372 L150 448" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
          <path d="M150 448 Q146 460 137 456" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
          <path d="M114 404 Q158 340 214 388 Q190 386 177 397 Q160 392 145 403 Q130 396 114 404 Z" fill="url(#w0918_umb)"/>
          <path d="M168 364 Q152 380 145 403 M168 364 Q173 379 177 397" fill="none" stroke="rgba(219,234,254,0.38)" stroke-width="1.2"/>
          <path d="M132 380 Q158 352 192 368" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="168" cy="362" r="2.6" fill="#e2e8f0"/>
          <!-- 떨어지는 물방울 -->
          <circle cx="116" cy="414" r="1.4" fill="#bae6fd" opacity="0.7"/>
          <circle cx="209" cy="399" r="1.3" fill="#bae6fd" opacity="0.65"/>
        </g>

        <!-- 빗줄기 (원경 미세 + 근경 사선) -->
        <g stroke="rgba(186,230,253,0.16)" stroke-width="1">
          <line x1="28" y1="18" x2="10" y2="108"/><line x1="88" y1="62" x2="70" y2="164"/>
          <line x1="146" y1="10" x2="128" y2="96"/><line x1="204" y1="54" x2="186" y2="152"/>
          <line x1="286" y1="22" x2="268" y2="112"/><line x1="334" y1="86" x2="316" y2="192"/>
          <line x1="42" y1="196" x2="22" y2="294"/><line x1="128" y1="210" x2="108" y2="308"/>
          <line x1="242" y1="228" x2="222" y2="328"/><line x1="312" y1="250" x2="294" y2="348"/>
          <line x1="68" y1="362" x2="48" y2="462"/><line x1="192" y1="372" x2="174" y2="468"/>
          <line x1="274" y1="388" x2="254" y2="484"/><line x1="340" y1="418" x2="320" y2="516"/>
        </g>
        <g stroke="rgba(224,242,254,0.28)" stroke-width="1.35">
          <line x1="18" y1="126" x2="-4" y2="252"/><line x1="168" y1="124" x2="144" y2="258"/>
          <line x1="264" y1="142" x2="240" y2="282"/><line x1="346" y1="188" x2="322" y2="326"/>
          <line x1="92" y1="448" x2="66" y2="588"/><line x1="298" y1="468" x2="274" y2="608"/>
        </g>

        <!-- 테이프로 붙인 폴라로이드 날짜 각인 (1단계 잠금 단서) -->
        <g transform="translate(206, 286) rotate(-5.5)">
          <rect x="4" y="6" width="124" height="36" rx="3" fill="rgba(0,0,0,0.45)"/>
          <rect width="124" height="36" rx="3" fill="#f5f0e1" stroke="#d4ccb8"/>
          <!-- 반투명 스카치 테이프 -->
          <rect x="42" y="-8" width="40" height="12" rx="1" fill="rgba(255,255,255,0.42)" transform="rotate(2 62 -2)"/>
          <text x="62" y="24" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, monospace" font-size="16" font-weight="900" letter-spacing="0.06em" fill="#1c1917">'23.09.18</text>
        </g>

        <!-- 시네마틱 비네팅 -->
        <rect width="360" height="660" fill="url(#w0918_vig)"/>
      </svg>
    `,

    ev_receipt: `
      <svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rcpt_desk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#221912"/>
            <stop offset="52%" stop-color="#17110d"/>
            <stop offset="100%" stop-color="#0d0a08"/>
          </linearGradient>
          <radialGradient id="rcpt_lamp" cx="76%" cy="22%" r="62%">
            <stop offset="0%" stop-color="rgba(251,191,36,0.20)"/>
            <stop offset="100%" stop-color="rgba(251,191,36,0)"/>
          </radialGradient>
          <linearGradient id="rcpt_paper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f6f1e3"/>
            <stop offset="48%" stop-color="#ece4cf"/>
            <stop offset="100%" stop-color="#e3d8be"/>
          </linearGradient>
          <filter id="rcpt_sh" x="-12%" y="-12%" width="128%" height="128%">
            <feDropShadow dx="4" dy="7" stdDeviation="6" flood-color="#000" flood-opacity="0.62"/>
          </filter>
        </defs>

        <!-- 어두운 나무 책상 & 결 -->
        <rect width="360" height="230" fill="url(#rcpt_desk)"/>
        <g stroke="rgba(255,220,180,0.04)" stroke-width="2">
          <line x1="0" y1="24" x2="360" y2="30"/><line x1="0" y1="62" x2="360" y2="58"/>
          <line x1="0" y1="104" x2="360" y2="112"/><line x1="0" y1="152" x2="360" y2="146"/>
          <line x1="0" y1="196" x2="360" y2="202"/>
        </g>
        <rect width="360" height="230" fill="url(#rcpt_lamp)"/>

        <!-- 증거용 L자 눈금자 (좌하단) -->
        <g transform="translate(12, 182)">
          <rect width="58" height="16" rx="1" fill="#e2e8f0" opacity="0.88"/>
          <g stroke="#0f172a" stroke-width="1">
            <line x1="6" y1="0" x2="6" y2="6"/><line x1="16" y1="0" x2="16" y2="8"/>
            <line x1="26" y1="0" x2="26" y2="6"/><line x1="36" y1="0" x2="36" y2="8"/>
            <line x1="46" y1="0" x2="46" y2="6"/>
          </g>
          <text x="52" y="13" text-anchor="end" font-family="ui-monospace, monospace" font-size="6.5" font-weight="800" fill="#0f172a">CM</text>
        </g>

        <!-- 감열지 영수증 본체 -->
        <g transform="translate(74, 8) rotate(-2.4)" filter="url(#rcpt_sh)">
          <path d="M0 4 L12 0 L24 4 L36 0 L48 4 L60 0 L72 4 L84 0 L96 4 L108 0 L120 4 L132 0 L144 4 L156 0 L168 4 L180 0 L192 4 L208 1 L208 202 L196 208 L184 202 L172 208 L160 202 L148 208 L136 202 L124 208 L112 202 L100 208 L88 202 L76 208 L64 202 L52 208 L40 202 L28 208 L16 202 L0 208 Z" fill="url(#rcpt_paper)" stroke="#c7b99a"/>
          <!-- 종이 접힌 자국 음영 -->
          <rect x="0" y="92" width="208" height="3" fill="rgba(75,60,40,0.09)"/>
          <rect x="0" y="95" width="208" height="3" fill="rgba(255,255,255,0.28)"/>

          <!-- 클립 -->
          <path d="M18 -6 L18 22 Q18 28 23 28 Q28 28 28 22 L28 0 Q28 -4 24 -4 Q20 -4 20 0 L20 18" fill="none" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>

          <!-- 인쇄 텍스트 -->
          <text x="104" y="25" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1c1917">간이 영수증 (야근 검토용)</text>
          <text x="104" y="36" text-anchor="middle" font-size="7.5" fill="#6b5e4c">RECEIPT · INTERNAL AUDIT COPY</text>
          <line x1="14" y1="43" x2="194" y2="43" stroke="#9c8d73" stroke-dasharray="3 2"/>

          <text x="16" y="59" font-size="10.5" fill="#2e261e">상호: <tspan font-weight="800">㈜청해컨설팅</tspan></text>
          <text x="16" y="77" font-size="11" font-weight="900" fill="#991b1b">사업자: 214-86-4729</text>
          <text x="16" y="91" font-size="9.2" fill="#4b4034">대표자: 최●식 (차명 정황)</text>
          <text x="16" y="108" font-size="9.5" fill="#4b4034">일시: 2026-10-14 19:18:42</text>

          <line x1="14" y1="116" x2="194" y2="116" stroke="#9c8d73" stroke-dasharray="3 2"/>
          <text x="16" y="132" font-size="9.5" fill="#2e261e">품목: 물류 자문 용역비 (월분)</text>
          <text x="16" y="146" font-size="8.5" fill="#5b4e3e">공급가액 4,363,636 / 부가세 436,364</text>
          <text x="192" y="166" text-anchor="end" font-size="16" font-weight="900" fill="#111827">4,800,000원</text>

          <!-- 하단 바코드 -->
          <g fill="#292524" opacity="0.72" transform="translate(26, 174)">
            <rect x="0" y="0" width="2" height="20"/><rect x="4" y="0" width="1" height="20"/>
            <rect x="7" y="0" width="3" height="20"/><rect x="12" y="0" width="1" height="20"/>
            <rect x="16" y="0" width="2" height="20"/><rect x="20" y="0" width="4" height="20"/>
            <rect x="26" y="0" width="1" height="20"/><rect x="30" y="0" width="2" height="20"/>
            <rect x="34" y="0" width="3" height="20"/><rect x="40" y="0" width="1" height="20"/>
            <rect x="43" y="0" width="2" height="20"/><rect x="48" y="0" width="1" height="20"/>
            <rect x="52" y="0" width="4" height="20"/><rect x="58" y="0" width="2" height="20"/>
            <rect x="63" y="0" width="1" height="20"/><rect x="66" y="0" width="3" height="20"/>
            <rect x="72" y="0" width="2" height="20"/><rect x="77" y="0" width="1" height="20"/>
            <rect x="81" y="0" width="3" height="20"/><rect x="86" y="0" width="2" height="20"/>
            <rect x="91" y="0" width="4" height="20"/><rect x="98" y="0" width="1" height="20"/>
            <rect x="102" y="0" width="2" height="20"/><rect x="107" y="0" width="3" height="20"/>
            <rect x="113" y="0" width="1" height="20"/><rect x="117" y="0" width="2" height="20"/>
            <rect x="122" y="0" width="3" height="20"/><rect x="128" y="0" width="1" height="20"/>
            <rect x="132" y="0" width="4" height="20"/><rect x="139" y="0" width="2" height="20"/>
            <rect x="144" y="0" width="2" height="20"/><rect x="149" y="0" width="3" height="20"/>
          </g>

          <!-- 빨간 볼펜 동그라미 (뒷 4자리 4729) -->
          <path d="M104 65 Q128 57 148 66 Q152 75 144 82 Q122 87 103 80 Q98 72 104 65 Z" fill="none" stroke="#dc2626" stroke-width="2.1" stroke-linecap="round" opacity="0.86"/>
          <!-- 커피 컵 얼룩 -->
          <circle cx="174" cy="138" r="24" fill="none" stroke="rgba(120,66,24,0.20)" stroke-width="3.5"/>
          <circle cx="175" cy="139" r="22" fill="none" stroke="rgba(120,66,24,0.12)" stroke-width="1"/>
        </g>

        <!-- 촬영 타임스탬프 -->
        <text x="348" y="218" text-anchor="end" font-family="ui-monospace, monospace" font-size="8.5" fill="rgba(253,230,138,0.72)">IMG_1920 · 2026-10-14 19:20</text>
      </svg>
    `,

    ev_car: `
      <svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="car_wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1d242d"/>
            <stop offset="56%" stop-color="#121820"/>
            <stop offset="100%" stop-color="#090d12"/>
          </linearGradient>
          <linearGradient id="car_floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#12171f"/>
            <stop offset="100%" stop-color="#070a0e"/>
          </linearGradient>
          <linearGradient id="car_body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2c3542"/>
            <stop offset="46%" stop-color="#181e27"/>
            <stop offset="100%" stop-color="#0b0f14"/>
          </linearGradient>
          <radialGradient id="car_tailGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(239,68,68,0.78)"/>
            <stop offset="45%" stop-color="rgba(220,38,38,0.28)"/>
            <stop offset="100%" stop-color="rgba(220,38,38,0)"/>
          </radialGradient>
          <pattern id="car_scan" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="1" fill="rgba(255,255,255,0.03)"/>
          </pattern>
        </defs>

        <!-- 콘크리트 벽 & 천장 보 -->
        <rect width="360" height="230" fill="url(#car_wall)"/>
        <rect x="0" y="0" width="360" height="24" fill="#0d1117"/>
        <rect x="0" y="24" width="360" height="4" fill="#252f3d"/>
        <rect x="18" y="34" width="324" height="2" fill="#334155" opacity="0.5"/>
        <!-- 배관 -->
        <rect x="0" y="16" width="360" height="3" fill="#3b4757" opacity="0.55"/>

        <!-- 천장 형광등 2기 & 빛기둥 -->
        <rect x="64" y="20" width="76" height="4" rx="1.5" fill="#e0f2fe" opacity="0.68"/>
        <rect x="218" y="20" width="76" height="4" rx="1.5" fill="#e0f2fe" opacity="0.72"/>
        <polygon points="64,24 140,24 176,170 28,170" fill="rgba(186,230,253,0.045)"/>
        <polygon points="218,24 294,24 334,170 182,170" fill="rgba(186,230,253,0.055)"/>

        <!-- 에폭시 바닥 & 주차 라인 -->
        <rect x="0" y="156" width="360" height="74" fill="url(#car_floor)"/>
        <line x1="78" y1="156" x2="12" y2="230" stroke="#eab308" stroke-width="2.4" opacity="0.45"/>
        <line x1="282" y1="156" x2="348" y2="230" stroke="#eab308" stroke-width="2.4" opacity="0.45"/>
        <line x1="78" y1="156" x2="282" y2="156" stroke="#94a3b8" stroke-width="1" opacity="0.22"/>

        <!-- B2-07 콘크리트 기둥 & 위험 사선 -->
        <rect x="18" y="24" width="46" height="168" fill="#232b36" stroke="#11161d"/>
        <rect x="59" y="24" width="5" height="168" fill="#171d26"/>
        <rect x="18" y="114" width="46" height="24" fill="#eab308" opacity="0.75"/>
        <path d="M18 138 L30 114 L38 114 L26 138 Z M36 138 L48 114 L56 114 L44 138 Z" fill="#111827" opacity="0.82"/>
        <rect x="22" y="72" width="38" height="20" rx="2" fill="#0f172a" stroke="#64748b"/>
        <text x="41" y="86" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="900" fill="#fef08a">B2-07</text>

        <!-- 바닥 그림자 & 붉은 후미등 반사광 -->
        <ellipse cx="180" cy="176" rx="86" ry="12" fill="rgba(0,0,0,0.82)"/>
        <ellipse cx="126" cy="182" rx="34" ry="10" fill="url(#car_tailGlow)" opacity="0.58"/>
        <ellipse cx="234" cy="182" rx="34" ry="10" fill="url(#car_tailGlow)" opacity="0.58"/>

        <!-- 타이어 -->
        <rect x="112" y="150" width="24" height="29" rx="5" fill="#090c10" stroke="#1f2937"/>
        <rect x="224" y="150" width="24" height="29" rx="5" fill="#090c10" stroke="#1f2937"/>
        <line x1="116" y1="162" x2="132" y2="162" stroke="#1e293b" stroke-width="1"/>
        <line x1="228" y1="162" x2="244" y2="162" stroke="#1e293b" stroke-width="1"/>

        <!-- SUV 루프랙 & 차체 -->
        <rect x="128" y="64" width="6" height="8" rx="1" fill="#334155"/>
        <rect x="226" y="64" width="6" height="8" rx="1" fill="#334155"/>
        <path d="M108 112 L123 70 Q126 65 134 65 L226 65 Q234 65 237 70 L252 112 L258 148 Q258 162 246 164 L114 164 Q102 162 102 148 Z" fill="url(#car_body)" stroke="#475569" stroke-width="1.2"/>
        <!-- 사이드 미러 -->
        <rect x="96" y="96" width="14" height="9" rx="3" fill="#1e293b"/>
        <rect x="250" y="96" width="14" height="9" rx="3" fill="#1e293b"/>
        <!-- 리어 유리 & 반사 하이라이트 -->
        <path d="M128 73 L232 73 L242 105 L118 105 Z" fill="#0a111c" stroke="#334155"/>
        <path d="M134 75 L154 75 L138 103 L124 103 Z" fill="rgba(186,230,253,0.12)"/>
        <!-- 리어 와이퍼 -->
        <line x1="180" y1="103" x2="212" y2="94" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
        <!-- 보조 제동등 -->
        <rect x="164" y="68" width="32" height="3" rx="1.5" fill="#ef4444" opacity="0.88"/>

        <!-- 후미등 + 글로우 -->
        <circle cx="122" cy="118" r="24" fill="url(#car_tailGlow)" opacity="0.72"/>
        <circle cx="238" cy="118" r="24" fill="url(#car_tailGlow)" opacity="0.72"/>
        <path d="M107 113 L142 115 L140 124 L108 122 Z" fill="#dc2626"/>
        <path d="M253 113 L218 115 L220 124 L252 122 Z" fill="#dc2626"/>
        <line x1="110" y1="117.5" x2="138" y2="119" stroke="#fecaca" stroke-width="1.4" opacity="0.85"/>
        <line x1="250" y1="117.5" x2="222" y2="119" stroke="#fecaca" stroke-width="1.4" opacity="0.85"/>

        <!-- 번호판 조명 & 선명한 한국 번호판 -->
        <rect x="148" y="121" width="64" height="7" fill="rgba(255,255,255,0.16)"/>
        <rect x="146" y="127" width="68" height="19" rx="2.5" fill="#f8fafc" stroke="#334155" stroke-width="1"/>
        <rect x="146" y="127" width="7" height="19" rx="1" fill="#1d4ed8"/>
        <text x="183" y="140.5" text-anchor="middle" font-size="10.2" font-weight="900" letter-spacing="0.02em" fill="#0f172a">48도 4081</text>

        <!-- 범퍼 & 머플러 -->
        <rect x="108" y="150" width="144" height="10" rx="3" fill="#11161d"/>
        <rect x="122" y="156" width="12" height="5" rx="2" fill="#475569"/>
        <rect x="226" y="156" width="12" height="5" rx="2" fill="#475569"/>

        <!-- CCTV 스캔라인 & HUD 프레임 -->
        <rect width="360" height="230" fill="url(#car_scan)"/>
        <g stroke="#86efac" stroke-width="1.4" opacity="0.65" fill="none">
          <path d="M12 22 L12 12 L24 12"/><path d="M336 12 L348 12 L348 22"/>
          <path d="M12 208 L12 218 L24 218"/><path d="M336 218 L348 218 L348 208"/>
        </g>
        <circle cx="24" cy="24" r="3.5" fill="#ef4444"/>
        <text x="32" y="27.5" font-family="ui-monospace, monospace" font-size="9" font-weight="800" fill="#e2e8f0">REC  CAM-B2-03</text>
        <text x="344" y="212" text-anchor="end" font-family="ui-monospace, monospace" font-size="9" font-weight="700" fill="#d1fae5">2026-10-12  20:11:44</text>
      </svg>
    `,

    ev_locker: `
      <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lkr_wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#19222e"/>
            <stop offset="100%" stop-color="#0d131b"/>
          </linearGradient>
          <linearGradient id="lkr_door" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3c495a"/>
            <stop offset="52%" stop-color="#2c3746"/>
            <stop offset="100%" stop-color="#202834"/>
          </linearGradient>
          <linearGradient id="lkr_door14" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#485669"/>
            <stop offset="100%" stop-color="#293341"/>
          </linearGradient>
          <radialGradient id="lkr_ledGlow" cx="50%" cy="0%" r="72%">
            <stop offset="0%" stop-color="rgba(224,242,254,0.38)"/>
            <stop offset="58%" stop-color="rgba(125,211,252,0.08)"/>
            <stop offset="100%" stop-color="rgba(125,211,252,0)"/>
          </radialGradient>
        </defs>

        <!-- 지하철 역사 타일 배경 & 천장 조명 -->
        <rect width="360" height="220" fill="url(#lkr_wall)"/>
        <rect x="0" y="0" width="360" height="190" fill="url(#lkr_ledGlow)"/>
        <rect x="0" y="0" width="360" height="20" fill="#090d12"/>
        <rect x="92" y="8" width="176" height="5" rx="2" fill="#e0f2fe"/>
        <!-- 벽면 타일 -->
        <g stroke="rgba(148,163,184,0.08)" stroke-width="1">
          <line x1="0" y1="54" x2="360" y2="54"/><line x1="0" y1="90" x2="360" y2="90"/>
          <line x1="0" y1="126" x2="360" y2="126"/><line x1="0" y1="162" x2="360" y2="162"/>
        </g>

        <!-- 보관함 캐비닛 프레임 -->
        <rect x="24" y="29" width="268" height="162" rx="3" fill="#151b23" stroke="#0b0f14" stroke-width="2"/>

        <!-- 1행 (09, 10, 11, 12) -->
        <g stroke="#111720" stroke-width="1.6">
          <rect x="29" y="34" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <rect x="94" y="34" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <rect x="159" y="34" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <rect x="224" y="34" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <!-- 2행 (13, 14, 15, 16) -->
          <rect x="29" y="86" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <rect x="94" y="86" width="62" height="48" rx="1.5" fill="url(#lkr_door14)"/>
          <rect x="159" y="86" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <rect x="224" y="86" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <!-- 3행 (17, 18, 19, 20) -->
          <rect x="29" y="138" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <rect x="94" y="138" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <rect x="159" y="138" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
          <rect x="224" y="138" width="62" height="48" rx="1.5" fill="url(#lkr_door)"/>
        </g>

        <!-- 환기구 & 손잡이 디테일 -->
        <g stroke="rgba(15,23,42,0.55)" stroke-width="1.5">
          <path d="M50 74 h20 M50 77 h20 M115 74 h20 M115 77 h20 M180 74 h20 M180 77 h20 M245 74 h20 M245 77 h20"/>
          <path d="M50 126 h20 M50 129 h20 M115 126 h20 M115 129 h20 M180 126 h20 M180 129 h20 M245 126 h20 M245 129 h20"/>
        </g>
        <g fill="#0f172a">
          <rect x="81" y="54" width="4" height="10" rx="1"/><rect x="146" y="54" width="4" height="10" rx="1"/>
          <rect x="211" y="54" width="4" height="10" rx="1"/><rect x="276" y="54" width="4" height="10" rx="1"/>
          <rect x="81" y="106" width="4" height="10" rx="1"/><rect x="146" y="106" width="4" height="10" rx="1"/>
          <rect x="211" y="106" width="4" height="10" rx="1"/><rect x="276" y="106" width="4" height="10" rx="1"/>
        </g>

        <!-- 번호 라벨 -->
        <g font-family="ui-monospace, monospace" font-size="9.5" font-weight="800" fill="#cbd5e1">
          <text x="36" y="48">09</text><text x="101" y="48">10</text><text x="166" y="48">11</text><text x="231" y="48">12</text>
          <text x="36" y="100">13</text><text x="166" y="100">15</text><text x="231" y="100">16</text>
          <text x="36" y="152">17</text><text x="101" y="152">18</text><text x="166" y="152">19</text><text x="231" y="152">20</text>
        </g>

        <!-- 14번 집중 하이라이트 + 미세 긁힘 + 빨간 LED -->
        <rect x="94" y="86" width="62" height="48" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="101" y="101" font-family="ui-monospace, monospace" font-size="11" font-weight="900" fill="#fef08a">14</text>
        <circle cx="144" cy="96" r="3" fill="#ef4444"/>
        <circle cx="144" cy="96" r="6" fill="rgba(239,68,68,0.35)"/>
        <!-- 긁힘 흔적 -->
        <path d="M107 110 L127 120 M116 107 L138 117 M112 118 L128 122" stroke="#f1f5f9" stroke-width="1.2" opacity="0.68"/>

        <!-- 우측 중앙 결제 키오스크 -->
        <rect x="298" y="34" width="44" height="156" rx="3" fill="#1b232e" stroke="#334155"/>
        <rect x="304" y="48" width="32" height="24" rx="2" fill="#0284c7" opacity="0.72"/>
        <rect x="306" y="52" width="22" height="3" rx="1" fill="#e0f2fe" opacity="0.8"/>
        <rect x="306" y="58" width="14" height="2.5" rx="1" fill="#bae6fd" opacity="0.7"/>
        <rect x="305" y="80" width="30" height="24" rx="2" fill="#0f172a"/>
        <g fill="#64748b">
          <rect x="309" y="84" width="5" height="4"/><rect x="317" y="84" width="5" height="4"/><rect x="325" y="84" width="5" height="4"/>
          <rect x="309" y="91" width="5" height="4"/><rect x="317" y="91" width="5" height="4"/><rect x="325" y="91" width="5" height="4"/>
          <rect x="309" y="98" width="5" height="4"/><rect x="317" y="98" width="5" height="4"/><rect x="325" y="98" width="5" height="4"/>
        </g>
        <rect x="308" y="114" width="24" height="6" rx="1" fill="#020617" stroke="#475569"/>
        <text x="320" y="144" text-anchor="middle" font-size="6.5" font-weight="800" fill="#7dd3fc">CARD</text>

        <!-- 젖은 역사 바닥 반사 -->
        <rect x="0" y="191" width="360" height="29" fill="#0a0f15"/>
        <ellipse cx="125" cy="202" rx="46" ry="5" fill="rgba(245,158,11,0.14)"/>
        <ellipse cx="320" cy="201" rx="22" ry="4" fill="rgba(56,189,248,0.18)"/>
        <text x="180" y="213" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="#93c5fd">연화역 4번 출구 보관함 · #14 (습득 현장)</text>
      </svg>
    `,

    ev_invoice: `
      <svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="inv_bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#111827"/>
            <stop offset="100%" stop-color="#070a0f"/>
          </linearGradient>
          <filter id="inv_sh" x="-8%" y="-8%" width="118%" height="120%">
            <feDropShadow dx="2" dy="6" stdDeviation="5" flood-color="#000" flood-opacity="0.58"/>
          </filter>
        </defs>

        <rect width="360" height="230" fill="url(#inv_bg)"/>

        <!-- 노란 포스트잇 -->
        <g transform="translate(274, 152) rotate(6)" filter="url(#inv_sh)">
          <rect width="70" height="54" rx="2" fill="#fde047"/>
          <rect width="70" height="10" fill="#facc15"/>
          <text x="8" y="27" font-size="8.5" font-weight="800" fill="#422006">결재자</text>
          <text x="8" y="40" font-size="8.5" font-weight="800" fill="#422006">직인 확인!</text>
        </g>

        <!-- 내부망 감사 대조 문서 -->
        <g filter="url(#inv_sh)">
          <rect x="24" y="14" width="298" height="200" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
          <path d="M24 19 Q24 14 29 14 L317 14 Q322 14 322 19 L322 44 L24 44 Z" fill="#1e3a8a"/>
          <text x="38" y="33" font-size="11.5" font-weight="800" fill="#ffffff">한빛로지스 · 허위 세금계산서 대조표</text>
          <text x="310" y="32" text-anchor="end" font-family="ui-monospace, monospace" font-size="7.5" fill="#bfdbfe">AUDIT-2026-Q4</text>

          <g font-size="9.8" fill="#1e293b">
            <text x="38" y="64" font-weight="800">거래처: ㈜청해컨설팅 <tspan fill="#b91c1c">(214-86-4729)</tspan></text>
            <text x="38" y="81">최종 결재: <tspan font-weight="800">회계팀 최민호 과장</tspan> (단독 전결)</text>

            <!-- 테이블 헤더 -->
            <rect x="36" y="92" width="274" height="19" fill="#e2e8f0" stroke="#cbd5e1"/>
            <text x="42" y="105" font-size="8.5" font-weight="800" fill="#334155">청구 기간</text>
            <text x="148" y="105" font-size="8.5" font-weight="800" fill="#334155">항목</text>
            <text x="234" y="105" font-size="8.5" font-weight="800" fill="#334155">청구액</text>
            <text x="278" y="105" font-size="8.5" font-weight="800" fill="#334155">증빙</text>

            <!-- 행 1 -->
            <rect x="36" y="111" width="274" height="21" fill="#ffffff" stroke="#e2e8f0"/>
            <text x="42" y="125" font-size="8.5">25.04 ~ 26.03</text>
            <text x="148" y="125" font-size="8.5">물류 용역</text>
            <text x="234" y="125" font-size="8.5" font-weight="700">2억 4,000만</text>
            <text x="280" y="125" font-size="8" font-weight="800" fill="#dc2626">없음</text>

            <!-- 행 2 -->
            <rect x="36" y="132" width="274" height="21" fill="#f8fafc" stroke="#e2e8f0"/>
            <text x="42" y="146" font-size="8.5">26.04 ~ 26.10</text>
            <text x="148" y="146" font-size="8.5">전략 자문</text>
            <text x="234" y="146" font-size="8.5" font-weight="700">1억 8,000만</text>
            <text x="280" y="146" font-size="8" font-weight="800" fill="#dc2626">없음</text>

            <!-- 합계 강조 -->
            <rect x="36" y="160" width="274" height="28" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
            <text x="173" y="178" text-anchor="middle" font-size="12" font-weight="900" fill="#991b1b">누적 횡령 의심 합계: 4억 2,000만 원</text>

            <text x="38" y="203" font-size="8.2" fill="#64748b">비고: 납품 기록·회의록·사무실 실체 전무 (페이퍼컴퍼니 확인)</text>
          </g>

          <!-- 대각선 감사 도장 -->
          <g transform="translate(242, 68) rotate(-14)">
            <rect x="-32" y="-12" width="64" height="22" rx="3" fill="none" stroke="#dc2626" stroke-width="2" opacity="0.72"/>
            <text x="0" y="3.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#dc2626" opacity="0.78">허위 의심</text>
          </g>
        </g>

        <!-- 모니터 유리 사선 반사 -->
        <polygon points="0,0 130,0 40,230 0,230" fill="rgba(255,255,255,0.03)"/>
      </svg>
    `,

    ev_dog: `
      <svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dog_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60a5fa"/>
            <stop offset="56%" stop-color="#bfdbfe"/>
            <stop offset="100%" stop-color="#fef3c7"/>
          </linearGradient>
          <radialGradient id="dog_sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#fde047" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="dog_grass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#65a30d"/>
            <stop offset="45%" stop-color="#4d7c0f"/>
            <stop offset="100%" stop-color="#1a2e05"/>
          </linearGradient>
        </defs>

        <!-- 따뜻한 오후 공원 하늘 -->
        <rect width="360" height="122" fill="url(#dog_sky)"/>
        <circle cx="294" cy="44" r="68" fill="url(#dog_sun)"/>
        <circle cx="294" cy="44" r="19" fill="#fef9c3"/>

        <!-- 원경 공원 나무 -->
        <g fill="#3f6212" opacity="0.58">
          <circle cx="38" cy="108" r="28"/><circle cx="78" cy="112" r="22"/>
          <circle cx="242" cy="106" r="26"/><circle cx="318" cy="102" r="34"/>
        </g>

        <!-- 잔디밭 & 들꽃 -->
        <rect y="114" width="360" height="116" fill="url(#dog_grass)"/>
        <g fill="#fef9c3" opacity="0.82">
          <circle cx="52" cy="148" r="2.2"/><circle cx="96" cy="166" r="2"/>
          <circle cx="268" cy="158" r="2.3"/><circle cx="314" cy="140" r="1.8"/>
          <circle cx="78" cy="184" r="1.9"/><circle cx="288" cy="182" r="2"/>
        </g>

        <!-- 그림자 -->
        <ellipse cx="176" cy="176" rx="54" ry="11" fill="rgba(20,38,8,0.45)"/>

        <!-- 작은 흰 강아지 뭉치 (복슬복슬 말티즈) -->
        <g>
          <!-- 몸통 -->
          <ellipse cx="176" cy="152" rx="40" ry="26" fill="#f8fafc"/>
          <ellipse cx="172" cy="150" rx="34" ry="20" fill="#ffffff"/>
          <!-- 발 -->
          <ellipse cx="154" cy="172" rx="11" ry="7" fill="#e2e8f0"/>
          <ellipse cx="196" cy="172" rx="11" ry="7" fill="#e2e8f0"/>
          <!-- 꼬리 -->
          <circle cx="215" cy="140" r="10" fill="#f1f5f9"/>
          <!-- 귀 -->
          <ellipse cx="144" cy="116" rx="12" ry="20" fill="#e2e8f0" transform="rotate(14 144 116)"/>
          <ellipse cx="204" cy="116" rx="12" ry="20" fill="#e2e8f0" transform="rotate(-14 204 116)"/>
          <!-- 얼굴 -->
          <circle cx="174" cy="116" r="28" fill="#ffffff"/>
          <circle cx="156" cy="108" r="10" fill="#ffffff"/>
          <circle cx="192" cy="108" r="10" fill="#ffffff"/>
          <circle cx="174" cy="96" r="12" fill="#f8fafc"/>
          <!-- 목줄 & 태그 -->
          <path d="M150 138 Q174 148 198 138" fill="none" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="174" cy="146" r="4.5" fill="#fbbf24" stroke="#b45309" stroke-width="1"/>
          <!-- 눈·코 -->
          <circle cx="163" cy="115" r="4" fill="#0f172a"/>
          <circle cx="185" cy="115" r="4" fill="#0f172a"/>
          <circle cx="164.5" cy="113.5" r="1.4" fill="#ffffff"/>
          <circle cx="186.5" cy="113.5" r="1.4" fill="#ffffff"/>
          <ellipse cx="174" cy="124" rx="5" ry="3.4" fill="#0f172a"/>
          <path d="M168 130 Q174 134 180 130" fill="none" stroke="#334155" stroke-width="1.4" stroke-linecap="round"/>
        </g>

        <!-- 간식 파우치 -->
        <g transform="translate(228, 152) rotate(8)">
          <rect width="28" height="24" rx="4" fill="#f59e0b" stroke="#b45309"/>
          <rect x="2" y="2" width="24" height="5" rx="1" fill="#fde68a"/>
        </g>

        <!-- 따뜻한 필름 날짜 각인 -->
        <text x="342" y="214" text-anchor="end" font-family="ui-monospace, monospace" font-size="11.5" font-weight="800" fill="#fdba74" opacity="0.92">'23 09 18</text>
        <text x="16" y="214" font-size="10.5" font-weight="700" fill="#ecfccb">뭉치 생일 산책</text>
      </svg>
    `
  },

  // 잠금화면 알림
  lockNotifications: [
    { app: '메시지', sender: '윤지연 (언니)', time: '어제', text: '서연아 어디야? 9월 18일 뭉치 생일 사진 보고 한참 울었어… 연락 좀 해.' },
    { app: '메시지', sender: '박도현', time: '10/14 22:41', text: '우리 처음 만난 날도 잊은 거야? 답장해.' }
  ],

  // 문자 대화 스레드
  threads: [
    {
      id: 'choi',
      name: '최민호 과장',
      avatar: '최',
      color: '#475569',
      preview: '어제 22:10에 헤어지고 바로 귀가했습니다.',
      time: '10/15 08:12',
      messages: [
        { day: '10월 14일 (수)' },
        { from: 'them', time: '21:46', text: '서연 씨, 아직 회사 근처죠? 급히 이야기할 게 있어서요. 연화역 스타카페로 잠깐 나올 수 있어요?' },
        { from: 'me', time: '21:47', text: '네, 확인하고 바로 나가겠습니다.' },
        { from: 'them', time: '21:49', text: '아까 통화한 건 잊고, 영수증 서류는 혹시 들고 나왔나요? 커피 시켜 둘게요.' },
        { day: '10월 15일 (목)' },
        {
          from: 'them', time: '08:12',
          text: '서연 씨, 밤새 연락이 안 돼서 걱정돼서요. 어제 22:10에 헤어지고 바로 귀가했습니다. 경찰에도 그렇게 전달했어요. 괜찮으면 연락 꼭 주세요.',
          clueId: 'clue_fake_alibi'
        }
      ]
    },
    {
      id: 'dohyun',
      name: '박도현',
      avatar: '도',
      color: '#2563eb',
      preview: '우리 처음 만난 날도 잊은 거야?',
      time: '10/14 22:41',
      messages: [
        { day: '10월 14일 (수)' },
        { from: 'them', time: '18:30', text: '오늘 비 많이 온다던데 야근 끝나면 연화역으로 데리러 갈게. 저녁 같이 먹자.' },
        {
          from: 'me', time: '21:12',
          text: '오늘 못 가. 당분간 혼자 있고 싶어. 찾지 마.',
          clueId: 'clue_breakup_msg'
        },
        { from: 'them', time: '22:02', text: '갑자기 왜 그래? 아까까지 괜찮았잖아.' },
        { from: 'them', time: '22:41', text: '우리 처음 만난 날도 잊은 거야? 전화도 안 받고… 답장해.' },
        { day: '10월 15일 (목)' },
        { from: 'them', time: '07:55', text: '미안해, 밤새 화낸 거. 근데 아까 그 송금 메모… 무슨 뜻이야? 너 괜찮은 거지?' }
      ]
    },
    {
      id: 'jiyeon',
      name: '윤지연 (언니)',
      avatar: '언',
      color: '#0d9488',
      preview: '서연아, 언니한테 문자라도 한 통 줘.',
      time: '10/15 09:05',
      messages: [
        { day: '10월 14일 (수)' },
        { from: 'them', time: '17:15', text: '이번 주말에 뭉치 데리고 집에 올 거지? 엄마가 반찬 해 둔대.' },
        { from: 'me', time: '17:22', text: '응, 그런데 회사 감사 건 때문에 오늘 조금 늦을 수도 있어.' },
        { day: '10월 15일 (목)' },
        { from: 'them', time: '09:05', text: '서연아, 언니한테 문자라도 한 통 줘. 회사 최 과장님한테 전화해 보니까 어젯밤 10시 10분에 헤어졌다던데…' }
      ]
    },
    {
      id: 'noise_card',
      name: '[카드] 승인알림',
      avatar: '카',
      color: '#334155',
      preview: '10/14 21:54 연화역 스타카페 11,800원',
      time: '10/14 21:54',
      messages: [
        { from: 'them', time: '10/13 13:10', text: '[한빛카드] 승인 윤*연 / CU 연화점 4,500원 일시불' },
        { from: 'them', time: '10/14 21:54', text: '[한빛카드] 승인 윤*연 / 연화역 스타카페 11,800원 일시불' },
        { from: 'them', time: '10/14 23:39', text: '[한빛카드] 승인 윤*연 / 연화역 무인보관함 2,000원 일시불' }
      ]
    },
    {
      id: 'noise_spam',
      name: '[광고] 특가몰',
      avatar: '광',
      color: '#475569',
      preview: '(광고) 가을 침구 최대 60% 할인 쿠폰',
      time: '10/14 14:02',
      messages: [
        { from: 'them', time: '10/14 14:02', text: '(광고) 가을 침구 최대 60% 할인 쿠폰이 도착했습니다. 무료수신거부 080-000-1234' }
      ]
    }
  ],

  // 통화 기록
  calls: [
    { name: '윤지연 (언니)', type: 'missed', label: '부재중 전화', time: '10/15 09:04', dur: '' },
    { name: '최민호 과장', type: 'missed', label: '부재중 전화 (3회 울림)', time: '10/14 23:47', dur: '', clueId: 'clue_missed_call' },
    { name: '박도현', type: 'missed', label: '부재중 전화', time: '10/14 22:39', dur: '' },
    { name: '최민호 과장', type: 'in', label: '수신 통화', time: '10/14 21:48', dur: '1분 12초' },
    { name: '한빛로지스 감사팀', type: 'out', label: '발신 통화', time: '10/14 18:45', dur: '4분 08초' }
  ],

  // 갤러리 사진
  photos: [
    {
      id: 'p_receipt',
      hidden: false,
      artKey: 'ev_receipt',
      title: '청해컨설팅 영수증',
      date: '2026-10-14 19:20',
      loc: '한빛로지스 본사 7층 회계팀',
      note: '야근 중 결재 철에서 촬영. 빨간 동그라미 친 사업자번호 뒷자리 확인.',
      clueId: 'clue_receipt'
    },
    {
      id: 'p_dog',
      hidden: false,
      artKey: 'ev_dog',
      title: '뭉치 생일 산책',
      date: '2023-09-18 15:42',
      loc: '연화근린공원',
      note: '배경화면 원본 사진. 잠금 해제 날짜와 동일.'
    },
    {
      id: 'p_locker',
      hidden: false,
      artKey: 'ev_locker',
      title: '연화역 4번 출구 보관함',
      date: '2026-10-15 11:08',
      loc: '센터 접수 현장 기록',
      note: '습득 당시 14번 문 모서리에 미세한 긁힘 자국 확인.'
    },
    {
      id: 'p_invoice',
      hidden: true,
      artKey: 'ev_invoice',
      title: '허위 세금계산서 대조표',
      date: '2026-10-14 19:34',
      loc: '한빛로지스 내부망 캡처',
      note: '최민호 과장이 결재한 청해컨설팅 누적 청구액 4억 2,000만 원.',
      clueId: 'clue_fake_invoices'
    },
    {
      id: 'p_car',
      hidden: true,
      artKey: 'ev_car',
      title: '지하주차장 B2-07 차량',
      date: '2026-10-12 20:11',
      loc: '한빛로지스 지하 2층 주차장',
      note: '최민호 과장이 평소 타고 다니던 어두운 SUV. 번호판 48도 4081.',
      clueId: 'clue_car_photo'
    }
  ],

  // 메모장
  notes: [
    {
      id: 'n_check',
      title: '검토할 것',
      preview: '숨김 앨범 비번: 그날 영수증 사업자 뒷 4자리',
      locked: false,
      body: '1. 청해컨설팅 법인 등기 확인\n2. 감사팀 보고서 초안 USB 백업\n3. 숨김 앨범 비밀번호 = 그날 영수증 사업자 뒷 4자리\n   (사진첩에 찍어 둔 간이영수증 확인)\n4. 퇴근길 누가 따라오는 느낌 있음. 주의.'
    },
    {
      id: 'n_shop',
      title: '장보기 목록',
      preview: '계란, 우유, 두부, 뭉치 간식…',
      locked: false,
      body: '- 계란 1판\n- 저지방 우유 2팩\n- 찌개용 두부\n- 뭉치 연어 트릿\n- 접이식 우산 여분 (하나 부러짐)'
    },
    {
      id: 'n_backup',
      title: '1014 백업',
      preview: '잠긴 메모 · 힌트: 내가 남긴 1원의 시간',
      locked: true,
      lockHint: '힌트: 내가 남긴 1원의 시간 (24시간제 4자리)',
      body: '[2026-10-14 23:29 임시 저장]\n\n최 과장이 역 앞까지 차로 따라왔다.\n도현이가 말려들까 봐 일부러 냉정하게 보냈다.\n\n원본 증거가 담긴 microSD는 어젯밤 도현이 카메라 가방의\n「필름통 7번」에 몰래 넣어 두었다. 1원 송금 메모를 보면 알아챌 거다.\n\n휴대폰이 빗물에 빠졌지만 아직 켜져 있다.\n녹음을 남기고 4번 출구 14번 보관함에 넣고 피한다.'
    }
  ],

  // 뱅킹 거래내역
  bankBalance: '3,418,200원',
  transactions: [
    { title: '연화역 무인보관함', meta: '10/14 23:39 · 체크카드', amt: '-2,000원', memo: '4번 출구 14번 칸', clueId: 'clue_locker_pay' },
    { title: '박도현 (송금)', meta: '10/14 23:28 · 이체', amt: '-1원', memo: '입금 메모: 필름통 7번', clueId: 'clue_1won_msg' },
    { title: '연화역 스타카페', meta: '10/14 21:54 · 체크카드', amt: '-11,800원', memo: '아메리카노 2잔', clueId: 'clue_cafe_pay' },
    { title: 'CU 연화역점', meta: '10/14 19:02 · 체크카드', amt: '-4,500원', memo: '' },
    { title: 'GS25 본사점', meta: '10/13 18:17 · 체크카드', amt: '-6,200원', memo: '' }
  ],

  // DataTrace 포렌식 로그
  logs: [
    { time: '10/14 23:47:11', tag: 'CALL', level: 'warn', text: '수신 벨소리 3회 울림 (발신: 최민호 과장) / 응답 없음' },
    {
      time: '10/14 23:45:03', tag: 'BT', level: 'crit',
      text: '블루투스 근접 페어링 요청 감지: ID [M_Sorento_4081] / 신호 강도 -51dBm (약 6m 이내)',
      clueId: 'clue_bt_log'
    },
    { time: '10/14 23:39:42', tag: 'NFC', level: '', text: '결제 단말기 태그 완료 · 연화역 4번 출구 보관함' },
    { time: '10/14 23:35:18', tag: 'MIC', level: 'warn', text: '음성 녹음 시작 (rec_2335.m4a · 일부 헤더 손상)' },
    {
      time: '10/14 23:16:04', tag: 'HW', level: 'crit',
      text: 'USB-C 포트 수분 유입 감지 · 터치 패널 오작동 경고 발생',
      clueId: 'clue_water_log'
    }
  ],

  // 복구 음성 녹음 (01, 02, 04, 05번이 assets/audio/case001/rec_2335_XX.wav와 1:1 매칭)
  recording: {
    file: 'rec_2335.m4a',
    audioDir: 'assets/audio/case001',
    duration: 22,
    lockHint: '힌트: 내가 남긴 1원의 시간 (24시간제 4자리)',
    clueId: 'clue_audio_rec',
    lines: [
      { t: 0.4, speaker: '배경음', badge: '현장음', voiceRole: 'fx', text: '(거센 빗소리 · 헐떡이는 숨소리)' },
      { t: 3.4, speaker: '윤서연', badge: '윤서연', voiceRole: 'female', pauseAfter: 320, text: '“하… 이거 들리면… 제발. 최민호 과장이, 지금 저 쫓아오고 있어요.”' },
      { t: 8.2, speaker: '남성 음성', badge: '추격 남성', voiceRole: 'male', pauseAfter: 260, text: '“야, 거기 서! 서연 씨! USB 내놔! 그냥 얘기만 하자니까, 어?”', key: true },
      { t: 12.6, speaker: '배경음', badge: '현장음', voiceRole: 'fx', text: '(젖은 계단을 급히 뛰어 내려가는 소리 · 철문 닫히는 굉음)' },
      { t: 15.6, speaker: '기계음', badge: '단말 안내', voiceRole: 'machine', pauseAfter: 400, text: '“삑— 보관함을 선택하세요. 14번.”', key: true },
      { t: 19.0, speaker: '윤서연', badge: '속삭임', voiceRole: 'female', whisper: true, pauseAfter: 260, text: '“(속삭임) 도현아… 필름통…” (달칵, 녹음 종료)' }
    ]
  },

  // 증거 목록 (총 12건)
  clues: [
    { id: 'clue_receipt', code: 'E-01', cat: 'media', src: '갤러리', title: '청해컨설팅 영수증 (214-86-4729)', desc: '10/14 19:20 촬영. 월 480만 원 자문료. 사업자번호 뒷 4자리 4729.' },
    { id: 'clue_breakup_msg', code: 'E-02', cat: 'comm', src: '문자·박도현', title: '갑작스러운 결별 문자 (21:12)', desc: '평소 말투와 달리 지나치게 딱딱함. 도현을 보호하려 떼어놓은 정황.' },
    { id: 'clue_cafe_pay', code: 'E-03', cat: 'log', src: '뱅킹', title: '연화역 스타카페 결제 (21:54)', desc: '최민호 호출 직후 2잔 결제. 두 사람의 실제 만남 시각을 입증.' },
    { id: 'clue_water_log', code: 'E-04', cat: 'log', src: 'DataTrace', title: '수분 유입 감지 로그 (23:16)', desc: '최민호가 22:10 헤어졌다고 주장한 뒤인 23:16에 실랑이·침수 발생.' },
    { id: 'clue_1won_msg', code: 'E-05', cat: 'log', src: '뱅킹', title: '1원 송금 비상 신호 (23:28)', desc: '박도현에게 1원 이체. 입금 메모: 「필름통 7번」.' },
    { id: 'clue_locker_pay', code: 'E-06', cat: 'log', src: '뱅킹', title: '연화역 보관함 결제 (23:39)', desc: '4번 출구 14번 칸 결제 기록. 단말기 유기 시각과 일치.' },
    { id: 'clue_bt_log', code: 'E-07', cat: 'log', src: 'DataTrace', title: '블루투스 근접 탐지 (23:45)', desc: 'M_Sorento_4081 차량이 보관함 6m 이내에 있었음을 증명하는 물증.' },
    { id: 'clue_missed_call', code: 'E-08', cat: 'comm', src: '통화기록', title: '최민호 부재중 전화 (23:47)', desc: '보관함 벨소리로 위치를 찾으려 건 것으로 추정되는 심야 발신.' },
    { id: 'clue_fake_alibi', code: 'E-09', cat: 'comm', src: '문자·최민호', title: '최민호 거짓 알리바이 (10/15 08:12)', desc: '“어제 22:10에 헤어지고 바로 귀가했습니다.”라고 허위 진술.' },
    { id: 'clue_fake_invoices', code: 'E-10', cat: 'media', src: '숨김 앨범', title: '허위 세금계산서 (4억 2,000만 원)', desc: '최민호가 결재한 청해컨설팅 페이퍼컴퍼니 횡령 증거.' },
    { id: 'clue_car_photo', code: 'E-11', cat: 'media', src: '숨김 앨범', title: '지하주차장 차량 사진 (48도 4081)', desc: '최민호 과장 소유의 SUV 번호판. 블루투스 ID 뒷자리(4081)와 일치.' },
    { id: 'clue_audio_rec', code: 'E-12', cat: 'media', src: '복구 녹음', title: '복구 음성 rec_2335.m4a', desc: '“USB 내놔!”라는 추격 음성 직후 14번 보관함 투입 기계음 기록.' }
  ],

  // 신규 3회 선택형 힌트 목록 (해결 시 자동 숨김 / 정답 숫자 직접 노출 금지)
  hintItems: [
    {
      id: 'h_lock',
      group: '잠금 해제',
      title: '스마트폰 잠금화면 비밀번호',
      text: '배경화면의 테이프 붙은 폴라로이드 사진과 언니의 알림 문구에서 공통된 날짜 4자리(월·일)를 조합하세요.',
      solvedRule: { type: 'flag', key: 'phoneUnlocked' }
    },
    {
      id: 'h_receipt',
      group: '갤러리 · 메모',
      title: '숨김 앨범을 열 단서가 있는 곳',
      text: '먼저 메모 앱의 「검토할 것」을 읽은 뒤, 갤러리 일반 사진 중 붉은 동그라미가 쳐진 문서를 확대해 보세요.',
      solvedRule: { type: 'flag', key: 'hiddenUnlocked' }
    },
    {
      id: 'h_hidden_clues',
      group: '숨김 앨범',
      title: '숨김 앨범 안에서 꼭 챙길 증거',
      text: '복구된 두 장의 사진(결재 합계표·주차장 차량 뒷모습)을 모두 확대해 증거로 수집하세요. 뒷번호가 나중에 로그와 이어집니다.',
      solvedRule: { type: 'allClues', clueIds: ['clue_fake_invoices', 'clue_car_photo'] }
    },
    {
      id: 'h_breakup',
      group: '문자 · 인물',
      title: '박도현에게 보낸 21:12 문자 해석',
      text: '박도현과의 대화방에서 갑자기 딱딱해진 21:12 문자를 수집하고, 다음 날 아침 도현이 언급한 “송금 메모”와 연결해 보세요.',
      solvedRule: { type: 'clue', clueId: 'clue_breakup_msg' }
    },
    {
      id: 'h_1won',
      group: '뱅킹',
      title: '수상한 비상 신호 거래 찾기',
      text: '뱅킹 앱에서 금액이 유독 작은 이체 내역 하나를 눌러 증거로 고정하고, 시각과 입금 메모를 모두 메모해 두세요.',
      solvedRule: { type: 'clue', clueId: 'clue_1won_msg' }
    },
    {
      id: 'h_vault',
      group: '백업 · 녹음',
      title: '「1014 백업」·손상 녹음 암호 규칙',
      text: '두 잠금은 같은 암호를 씁니다. 뱅킹 앱에 남은 이례적 소액 송금의 시각(24시간제 4자리)을 입력해 보세요.',
      solvedRule: { type: 'flag', key: 'vaultUnlocked' }
    },
    {
      id: 'h_audio_clue',
      group: '복구 녹음',
      title: '녹음 파일에서 남길 증거',
      text: 'DataTrace에서 암호를 푼 뒤 「rec_2335.m4a」 아래 수집 버튼을 눌러 추격 음성과 14번 보관함 안내음을 보드에 고정하세요.',
      solvedRule: { type: 'clue', clueId: 'clue_audio_rec' }
    },
    {
      id: 'h_bt_log',
      group: '모순 대조',
      title: '거짓 알리바이를 무너뜨릴 물증',
      text: '최민호의 10/15 아침 문자(“22:10 귀가”)와 가장 직접적으로 충돌하는 무선 근접 기록을 DataTrace 로그에서 찾아 수집하세요.',
      solvedRule: { type: 'allClues', clueIds: ['clue_fake_alibi', 'clue_bt_log'] }
    },
    {
      id: 'h_report_pair',
      group: '최종 보고서',
      title: '모순 검증에 제출할 증거 조합',
      text: '인물의 “귀가 시각 주장” 문자와, 보관함 근처에서 잡힌 “차량 블루투스 근접 로그”를 양쪽 칸에 넣고 검증해 보세요.',
      solvedRule: { type: 'pairVerified' }
    }
  ],

  // 5단계(app.js) 교체 전까지 기존 UI가 오류 나지 않도록 남겨 둔 임시 호환 배열 (직접 정답 제외)
  hints: [
    {
      stage: '1단계',
      name: '잠금화면',
      levels: [
        '배경화면 폴라로이드와 언니 알림 문구의 공통 날짜를 확인하세요.',
        '월·일 순서의 4자리 숫자를 조합하세요.',
        '직접 추리용으로 정답은 숨겨 두었습니다. (2/5~5/5 업데이트 후 3회 선택형으로 전환)'
      ]
    },
    {
      stage: '2단계',
      name: '숨김 앨범',
      levels: [
        '메모 앱의 「검토할 것」을 먼저 확인하세요.',
        '갤러리 영수증의 붉은 원 안 숫자 4자리를 살펴보세요.',
        '직접 추리용으로 정답은 숨겨 두었습니다.'
      ]
    },
    {
      stage: '3단계',
      name: '백업·녹음',
      levels: [
        '뱅킹 앱에서 가장 금액이 작은 송금 내역을 확인하세요.',
        '해당 송금 시각을 24시간제 4자리로 입력하세요.',
        '직접 추리용으로 정답은 숨겨 두었습니다.'
      ]
    },
    {
      stage: '4단계',
      name: '최종 보고',
      levels: [
        '최민호의 아침 문자와 DataTrace 무선 로그 시각을 비교해 보세요.',
        '숨김 앨범의 차량 사진 뒷번호와 블루투스 ID가 연결됩니다.',
        '뱅킹 메모의 은닉 위치도 함께 적어 제출하세요.'
      ]
    }
  ],

  // 실제 사건 타임라인 (엔딩 공개)
  timeline: [
    { time: '10/14 19:20', text: '서연이 야근 중 ㈜청해컨설팅 허위 용역(4억 2천만 원) 정황을 촬영' },
    { time: '10/14 21:12', text: '최민호의 감시를 눈치채고 도현을 보호하기 위해 일부러 냉정히 약속 취소' },
    { time: '10/14 21:54', text: '연화역 스타카페에서 최민호와 대면, 감사팀 신고를 경고' },
    { time: '10/14 23:16', text: '폭우 속 귀갓길에 최민호가 차량 추격, 실랑이 중 폰이 침수' },
    { time: '10/14 23:28', text: '박도현에게 1원 송금 메모(필름통 7번)로 원본 microSD 위치 전송' },
    { time: '10/14 23:39', text: '녹음을 켠 뒤 연화역 4번 출구 14번 보관함에 단말기 은닉 후 대피' },
    { time: '10/14 23:45', text: '최민호의 SUV(48도 4081 / M_Sorento_4081)가 역 앞에 접근해 23:47 발신 시도' },
    { time: '10/15 08:12', text: '최민호가 “22:10에 헤어지고 귀가했다”는 거짓 알리바이 문자 발송' }
  ]
};