/* ==========================================================================
   Hotel La Catena — Modern Booking Platform App (v3)
   v3 Upgrades:
   1. Full clickable room cards (photo, title, card body -> room detail)
   2. Lightbox gallery navigation (prev/next arrows, keyboard, touch swipe)
   3. Visual Range Calendar Picker (connected circles + live nights badge)
   4. Floating sticky top-left Back button on Room Detail page
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    lang: 'la_catena_lang',
    stay: 'la_catena_stay_reservation',
    dining: 'la_catena_dining_reservation'
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || 'ko',
    route: 'home',
    roomFilter: 'all',
    selectedRoomId: null,
    galleryIdx: 0,
    diningTab: 'menu',
    bookingStep: 1,
    calYear: 2026,
    calMonth: 11, // 0-indexed: 11 = December 2026
    lightboxGallery: null, // { room, idx, onSync }
    draft: {
      checkin: '2026-12-24',
      checkout: '2026-12-26',
      roomId: 'Suite',
      guests: 1,
      name: '',
      age: '',
      gender: '',
      trait: 'Omega',
      pheromone: '',
      occupation: '',
      appearance: '',
      purposePreset: '',
      purposeCustom: '',
      notes: ''
    }
  };

  const mainEl = document.getElementById('main-content');
  const modalEl = document.getElementById('global-modal');
  const modalBody = document.getElementById('global-modal-body');
  const toastEl = document.getElementById('toast');
  const drawerEl = document.getElementById('mobile-drawer');
  const hamburgerBtn = document.getElementById('hamburger-btn');

  /* ---------- Utilities ---------- */
  function t(path) {
    const parts = path.split('.');
    let cur = HOTEL_DATA.i18n[state.lang];
    for (const p of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
        cur = cur[p];
      } else {
        return path;
      }
    }
    return cur;
  }

  function loc(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.ko || obj.en || '';
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function getSavedStay() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.stay);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveStay(data) {
    localStorage.setItem(STORAGE_KEYS.stay, JSON.stringify(data));
  }

  function getSavedDining() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.dining);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveDining(data) {
    localStorage.setItem(STORAGE_KEYS.dining, JSON.stringify(data));
  }

  function calcNights(checkin, checkout) {
    if (!checkin || !checkout) return 0;
    const d1 = new Date(checkin + 'T00:00:00');
    const d2 = new Date(checkout + 'T00:00:00');
    const diff = Math.round((d2 - d1) / 86400000);
    return diff > 0 ? diff : 0;
  }

  function formatNights(n) {
    if (n <= 0) return state.lang === 'ko' ? '날짜 선택' : 'Select dates';
    return state.lang === 'ko' ? `${n}박` : `${n} Night${n > 1 ? 's' : ''}`;
  }

  function formatShortDate(iso) {
    if (!iso) return '—';
    const [y, m, d] = iso.split('-');
    if (state.lang === 'ko') return `${Number(m)}월 ${Number(d)}일`;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[Number(m) - 1]} ${Number(d)}`;
  }

  function getRoomById(id) {
    return HOTEL_DATA.rooms.find((r) => r.id === id) || HOTEL_DATA.rooms[0];
  }

  function generateRoomNumber(roomId) {
    const room = getRoomById(roomId);
    const [minF, maxF] = room.floorRange;
    const floor = Math.floor(Math.random() * (maxF - minF + 1)) + minF;
    const unit = String(Math.floor(Math.random() * 14) + 1).padStart(2, '0');
    return `${floor}${unit}`;
  }

  function generateConfirmationCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return `LC-2026-${code}`;
  }

  function amenityIconSVG(type) {
    const map = {
      wifi: '<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10.5 10.5 0 0 1 14 0M8.5 15.5a5.5 5.5 0 0 1 7 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/>',
      water: '<path d="M12 2.5C12 2.5 6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-11.5-6-11.5z"/>',
      towel: '<rect x="5" y="4" width="14" height="16" rx="1"/><path d="M5 15h14M8 8h8"/>',
      bath: '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3zM6 12V6a2 2 0 0 1 4 0"/>',
      coffee: '<path d="M4 8h12v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8zM16 10h2.5a2.5 2.5 0 0 1 0 5H16M7 4v2M11 4v2"/>',
      climate: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
      safe: '<rect x="3" y="4" width="18" height="16" rx="1"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5v7M8.5 12h7"/>',
      dining: '<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 7v3M10 7h4"/>'
    };
    return `<svg class="amenity-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${map[type] || map.wifi}</svg>`;
  }

  /* ==========================================================================
     (3) VISUAL RANGE CALENDAR COMPONENT (Circles + Connected Pill Band + Nights)
     ========================================================================== */
  function buildRangeCalendarHTML(year, month, checkin, checkout) {
    const monthNamesEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const monthLabel = state.lang === 'ko' ? `${year}년 ${month + 1}월` : `${monthNamesEn[month]} ${year}`;
    const weekdays = state.lang === 'ko' ? ['일', '월', '화', '수', '목', '금', '토'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const nights = calcNights(checkin, checkout);
    const hasRange = Boolean(checkin && checkout && nights > 0);
    const pickingCheckout = Boolean(checkin && !checkout);

    let cells = '';
    for (let i = 0; i < firstDay; i++) {
      cells += `<div class="cal-cell empty"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const cls = ['cal-cell'];
      if (iso === checkin) cls.push('range-start');
      if (iso === checkout) cls.push('range-end');
      if (hasRange) {
        if (iso === checkin || iso === checkout) cls.push('has-range');
        if (iso > checkin && iso < checkout) cls.push('in-range');
      }
      cells += `
        <div class="${cls.join(' ')}">
          <button type="button" class="cal-day-btn" data-cal-date="${iso}" aria-label="${iso}">${d}</button>
        </div>
      `;
    }

    return `
      <div class="range-cal-box">
        <div class="range-cal-status">
          <div class="range-cal-dates-display">
            <div class="cal-date-pill ${!pickingCheckout ? 'picking' : ''}">
              <span>${esc(t('booking.checkin'))}</span>
              <strong>${esc(checkin || '—')}</strong>
            </div>
            <span style="color:var(--ink-muted); font-weight:600;">→</span>
            <div class="cal-date-pill ${pickingCheckout ? 'picking' : ''}">
              <span>${esc(t('booking.checkout'))}</span>
              <strong>${esc(checkout || t('booking.calSelectCheckout'))}</strong>
            </div>
          </div>
          <div class="cal-nights-pill">${esc(hasRange ? formatNights(nights) : t('booking.calSelectCheckout'))}</div>
        </div>

        <div class="cal-nav">
          <button type="button" class="cal-nav-btn" data-cal-nav="-1" aria-label="Previous Month">‹</button>
          <strong class="cal-month-title">${esc(monthLabel)}</strong>
          <button type="button" class="cal-nav-btn" data-cal-nav="1" aria-label="Next Month">›</button>
        </div>

        <div class="cal-weekdays">
          ${weekdays.map((w) => `<span>${w}</span>`).join('')}
        </div>
        <div class="cal-days">
          ${cells}
        </div>
        <p class="cal-hint">${esc(t('booking.calHint'))}</p>
      </div>
    `;
  }

  function mountRangeCalendar(containerEl, onChange) {
    if (!containerEl) return;

    function syncMonthFromDraft() {
      const ref = state.draft.checkin || '2026-12-24';
      const [y, m] = ref.split('-').map(Number);
      if (y && m) {
        state.calYear = y;
        state.calMonth = m - 1;
      }
    }

    if (!containerEl.dataset.initialized) {
      syncMonthFromDraft();
      containerEl.dataset.initialized = '1';
    }

    function draw() {
      containerEl.innerHTML = buildRangeCalendarHTML(
        state.calYear,
        state.calMonth,
        state.draft.checkin,
        state.draft.checkout
      );

      containerEl.querySelectorAll('[data-cal-nav]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const delta = Number(btn.dataset.calNav);
          const next = new Date(state.calYear, state.calMonth + delta, 1);
          state.calYear = next.getFullYear();
          state.calMonth = next.getMonth();
          draw();
        });
      });

      containerEl.querySelectorAll('[data-cal-date]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const clicked = btn.dataset.calDate;
          if (!state.draft.checkin || (state.draft.checkin && state.draft.checkout)) {
            // Start a fresh selection
            state.draft.checkin = clicked;
            state.draft.checkout = '';
          } else if (clicked <= state.draft.checkin) {
            // Clicked earlier or same date -> reset start date
            state.draft.checkin = clicked;
            state.draft.checkout = '';
          } else {
            // Complete range
            state.draft.checkout = clicked;
          }
          draw();
          if (onChange) onChange();
        });
      });
    }

    draw();
  }

  function openDateRangeModal(onApplied) {
    openModal(`
      <div style="padding-top:6px;">
        <h2 class="card-title" style="margin-bottom:16px;">${esc(t('hero.quickDates'))}</h2>
        <div id="modal-cal-mount"></div>
        <div style="display:flex; justify-content:flex-end; margin-top:18px;">
          <button type="button" class="btn btn-primary" id="modal-cal-apply">${esc(t('booking.calApply'))}</button>
        </div>
      </div>
    `);
    const mount = document.getElementById('modal-cal-mount');
    mountRangeCalendar(mount, () => {
      if (onApplied) onApplied();
    });
    document.getElementById('modal-cal-apply')?.addEventListener('click', () => {
      if (!state.draft.checkout && state.draft.checkin) {
        // Default to 1 night if user clicks apply with only checkin selected
        const d = new Date(state.draft.checkin + 'T00:00:00');
        d.setDate(d.getDate() + 1);
        state.draft.checkout = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      }
      if (onApplied) onApplied();
      closeModal();
    });
  }

  /* ---------- RP Markdown Generator ---------- */
  function buildRpMarkdown(stay) {
    const room = getRoomById(stay.roomId);
    const isEn = state.lang === 'en';
    const lines = [];

    if (isEn) {
      lines.push('# U Guest Profile');
      if (stay.name) lines.push(`- Name: ${stay.name}`);
      if (stay.age) lines.push(`- Age: ${stay.age}`);
      if (stay.gender) lines.push(`- Gender: ${stay.gender}`);
      if (stay.trait) lines.push(`- Trait: ${stay.trait}`);
      if (stay.pheromone) lines.push(`- Pheromone: ${stay.pheromone}`);
      if (stay.occupation) lines.push(`- Occupation: ${stay.occupation}`);
      if (stay.appearance) lines.push(`- Appearance: ${stay.appearance}`);
      lines.push('');
      lines.push('## Hotel La Catena Stay Information');
      lines.push(`- Room Type: ${room.name.en}`);
      lines.push(`- Room Number: ${stay.roomNumber}`);
      lines.push(`- Stay Dates: ${stay.checkin} — ${stay.checkout} (${stay.nights}N)`);
      const purpose = [stay.purposePreset, stay.purposeCustom].filter(Boolean).join(' / ');
      if (purpose || stay.notes) {
        lines.push('');
        lines.push('## Notes');
        if (purpose) lines.push(`- Purpose of Visit: ${purpose}`);
        if (stay.notes) lines.push(`- Background & Notes: ${stay.notes}`);
      }
    } else {
      lines.push('# U 기본정보');
      if (stay.name) lines.push(`- 이름: ${stay.name}`);
      if (stay.age) lines.push(`- 나이: ${stay.age}`);
      if (stay.gender) lines.push(`- 성별: ${stay.gender}`);
      if (stay.trait) lines.push(`- 형질: ${stay.trait}`);
      if (stay.pheromone) lines.push(`- 페로몬: ${stay.pheromone}`);
      if (stay.occupation) lines.push(`- 직업: ${stay.occupation}`);
      if (stay.appearance) lines.push(`- 외형: ${stay.appearance}`);
      lines.push('');
      lines.push('## Hotel La Catena 투숙 정보');
      lines.push(`- 객실 유형: ${room.name.ko}`);
      lines.push(`- 객실 번호: ${stay.roomNumber}호`);
      lines.push(`- 투숙 일정: ${stay.checkin} ~ ${stay.checkout} (${stay.nights}박)`);
      const purpose = [stay.purposePreset, stay.purposeCustom].filter(Boolean).join(' / ');
      if (purpose || stay.notes) {
        lines.push('');
        lines.push('## 기타');
        if (purpose) lines.push(`- 방문 목적: ${purpose}`);
        if (stay.notes) lines.push(`- 배경 및 특이사항: ${stay.notes}`);
      }
    }

    return lines.join('\n');
  }

  /* ---------- Canvas API: Art Deco Digital Room Key Card ---------- */
  function drawKeyCard(canvas, stay) {
    if (!canvas || !stay) return;
    const ctx = canvas.getContext('2d');
    const W = 1000;
    const H = 620;
    canvas.width = W;
    canvas.height = H;

    const room = getRoomById(stay.roomId);

    ctx.fillStyle = '#0B232B';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W / 2, 130);
    ctx.strokeStyle = 'rgba(196, 164, 98, 0.14)';
    ctx.lineWidth = 1.5;
    for (let i = -8; i <= 8; i++) {
      const angle = (i * Math.PI) / 18;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.sin(angle) * 520, Math.cos(angle) * 520);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = '#C4A462';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, W - 56, H - 56);

    ctx.strokeStyle = 'rgba(196, 164, 98, 0.48)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    [[28, 28], [W - 56, 28], [28, H - 56], [W - 56, H - 56]].forEach(([x, y]) => {
      ctx.strokeStyle = '#C4A462';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, 28, 28);
    });

    ctx.fillStyle = '#C4A462';
    ctx.textAlign = 'center';
    ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('MIDTOWN MANHATTAN  ·  NEW YORK  ·  EST. 1920s', W / 2, 92);

    ctx.fillStyle = '#F7F5F0';
    ctx.font = '600 48px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('HOTEL LA CATENA', W / 2, 148);

    ctx.strokeStyle = 'rgba(196, 164, 98, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(140, 178);
    ctx.lineTo(W / 2 - 22, 178);
    ctx.moveTo(W / 2 + 22, 178);
    ctx.lineTo(W - 140, 178);
    ctx.stroke();

    ctx.fillStyle = '#C4A462';
    ctx.beginPath();
    ctx.moveTo(W / 2, 170);
    ctx.lineTo(W / 2 + 8, 178);
    ctx.lineTo(W / 2, 186);
    ctx.lineTo(W / 2 - 8, 178);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#C4A462';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('RESIDENT GUEST', 86, 242);

    ctx.fillStyle = '#F7F5F0';
    ctx.font = '600 36px "Noto Sans KR", "Cormorant Garamond", serif';
    ctx.fillText(stay.name || 'GUEST', 86, 288);

    ctx.fillStyle = '#C4A462';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ACCOMMODATION', 86, 356);

    ctx.fillStyle = '#F7F5F0';
    ctx.font = '500 24px "Cormorant Garamond", "Noto Sans KR", serif';
    ctx.fillText(room.name.en, 86, 390);

    ctx.fillStyle = '#C4A462';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('STAY DATES', 86, 452);

    ctx.fillStyle = 'rgba(247, 245, 240, 0.9)';
    ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${stay.checkin}  —  ${stay.checkout}  (${stay.nights}N)`, 86, 484);

    ctx.strokeStyle = 'rgba(196, 164, 98, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(W - 310, 224, 224, 176);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#C4A462';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ROOM NO.', W - 198, 266);

    ctx.fillStyle = '#F7F5F0';
    ctx.font = '600 76px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(String(stay.roomNumber), W - 198, 344);

    ctx.fillStyle = 'rgba(196, 164, 98, 0.9)';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('COMPLIMENTARY', W - 198, 382);

    ctx.strokeStyle = 'rgba(196, 164, 98, 0.32)';
    ctx.beginPath();
    ctx.moveTo(86, 526);
    ctx.lineTo(W - 86, 526);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(247, 245, 240, 0.65)';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`CONFIRMATION  ${stay.confirmationCode}`, 86, 558);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#C4A462';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('CHRISTMAS SEASON 2026  ·  DIGITAL KEY', W - 86, 558);
  }

  function downloadKeyCard(canvas, stay) {
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `Hotel-La-Catena-Key-${stay.roomNumber}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  /* ---------- Modal & (2) Gallery Lightbox with Prev/Next Navigation ---------- */
  function openModal(html) {
    modalBody.innerHTML = html;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    state.lightboxGallery = null;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openLightbox(src, caption) {
    state.lightboxGallery = null;
    openModal(`
      <div class="lightbox-wrap">
        <div class="lightbox-stage">
          <img src="${esc(src)}" alt="${esc(caption)}" class="lightbox-img" />
        </div>
        ${caption ? `<div class="lightbox-meta"><p class="lightbox-caption-text">${esc(caption)}</p></div>` : ''}
      </div>
    `);
  }

  function openGalleryLightbox(room, startIdx, onSync) {
    const photos = room.photos;
    state.lightboxGallery = { room, idx: startIdx, onSync };

    const ph = photos[startIdx];
    openModal(`
      <div class="lightbox-wrap">
        <div class="lightbox-stage" id="lb-stage">
          <button type="button" class="lightbox-nav-btn prev" id="lb-prev" aria-label="Previous photo">‹</button>
          <img src="${esc(ph.src)}" alt="${esc(loc(room.name))} — ${esc(loc(ph.label))}" class="lightbox-img" id="lb-img" />
          <button type="button" class="lightbox-nav-btn next" id="lb-next" aria-label="Next photo">›</button>
        </div>
        <div class="lightbox-meta">
          <p class="lightbox-caption-text" id="lb-caption">${esc(loc(room.name))} — ${esc(loc(ph.label))}</p>
          <span class="lightbox-counter-pill" id="lb-counter">${startIdx + 1} / ${photos.length}</span>
        </div>
      </div>
    `);

    const stepLightbox = (delta) => {
      if (!state.lightboxGallery) return;
      const g = state.lightboxGallery;
      g.idx = (g.idx + delta + photos.length) % photos.length;
      const cur = photos[g.idx];
      const imgEl = document.getElementById('lb-img');
      const capEl = document.getElementById('lb-caption');
      const cntEl = document.getElementById('lb-counter');
      if (imgEl) {
        imgEl.src = cur.src;
        imgEl.alt = `${loc(room.name)} — ${loc(cur.label)}`;
      }
      if (capEl) capEl.textContent = `${loc(room.name)} — ${loc(cur.label)}`;
      if (cntEl) cntEl.textContent = `${g.idx + 1} / ${photos.length}`;
      if (g.onSync) g.onSync(g.idx);
    };

    state.lightboxGallery.step = stepLightbox;

    document.getElementById('lb-prev')?.addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lb-next')?.addEventListener('click', () => stepLightbox(1));

    // Touch swipe inside zoomed lightbox
    const lbStage = document.getElementById('lb-stage');
    let lbStartX = 0;
    lbStage?.addEventListener('touchstart', (e) => {
      lbStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lbStage?.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - lbStartX;
      if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function openExperienceModal(exp) {
    state.lightboxGallery = null;
    openModal(`
      <div style="padding-top:4px;">
        <div class="rounded-photo ratio-16-10" style="margin-bottom:22px;">
          <img src="${exp.image}" alt="${esc(loc(exp.name))}" />
        </div>
        <div class="chip-row" style="margin-bottom:12px;">
          <span class="chip chip-gold">${esc(loc(exp.category))}</span>
          <span class="chip">${esc(t('expHome.modalHours'))}: ${esc(exp.hours)}</span>
        </div>
        <h2 class="section-title" style="font-size:2rem;">${esc(loc(exp.name))}</h2>
        <p class="lead" style="margin-bottom:12px;">${esc(loc(exp.summary))}</p>
        <p style="margin:0; font-size:0.95rem; color:#535C60; line-height:1.75;">${esc(loc(exp.detail))}</p>
      </div>
    `);
  }

  /* ---------- Shared Components ---------- */
  function renderPersonCard(p) {
    const labels = t('peopleHome.labels');
    return `
      <article class="person-card">
        <div class="person-media">
          <img src="${p.image}" alt="${esc(p.nameKo)} (${esc(p.nameEn)})" loading="lazy" />
          <span class="person-overlay-badge">${esc(loc(p.role))}</span>
        </div>
        <div class="person-body">
          <h3 class="person-name">${esc(state.lang === 'ko' ? p.nameKo : p.nameEn)}</h3>
          <p class="person-en">${esc(state.lang === 'ko' ? p.nameEn : p.nameKo)}</p>
          <p class="person-teaser">${esc(loc(p.teaser))}</p>
          <div style="margin-top:auto;">
            <button type="button" class="btn btn-outline btn-sm person-toggle-btn" data-person="${p.id}" aria-expanded="false">
              ${esc(t('peopleHome.moreOpen'))}
            </button>
          </div>
          <div class="person-expand" id="person-expand-${p.id}">
            <div class="person-spec-grid">
              <div class="person-spec-tile"><strong>${esc(labels.trait)}</strong>${esc(loc(p.trait))}</div>
              <div class="person-spec-tile"><strong>${esc(labels.age)}</strong>${esc(loc(p.age))}</div>
            </div>
            <div class="person-spec-full"><strong>${esc(labels.appearance)}</strong>${esc(loc(p.appearance))}</div>
            <div class="person-spec-full"><strong>${esc(labels.personality)}</strong>${esc(loc(p.personality))}</div>
          </div>
        </div>
      </article>
    `;
  }

  function renderDateRangeTriggerButton(id) {
    const nights = calcNights(state.draft.checkin, state.draft.checkout);
    const labelText = `${formatShortDate(state.draft.checkin)} → ${formatShortDate(state.draft.checkout)}`;
    return `
      <button type="button" class="date-range-trigger" id="${id}">
        <span class="date-range-trigger-dates">${esc(labelText)}</span>
        <span class="date-range-nights-badge">${esc(formatNights(nights))}</span>
      </button>
    `;
  }

  /* ==========================================================================
     PAGE 1: HOME
     ========================================================================== */
  function renderHome() {
    const imgs = HOTEL_DATA.images;
    const featuredRooms = [HOTEL_DATA.rooms[4], HOTEL_DATA.rooms[3], HOTEL_DATA.rooms[2]];

    return `
      <!-- HERO + QUICK BOOKING BAR -->
      <section class="hero-wrap">
        <div class="container">
          <div class="hero-card">
            <img src="${imgs.lobby}" alt="Hotel La Catena Main Lobby" class="hero-img" />
            <div class="hero-gradient" aria-hidden="true"></div>
            <div class="hero-body">
              <img src="${imgs.logo}" alt="Hotel La Catena Logo" class="hero-logo" onerror="this.style.display='none'" />
              <span class="kicker">${esc(t('hero.season'))}</span>
              <h1 class="display-title">${esc(t('hero.title'))}</h1>
              <p class="hero-desc">${esc(t('hero.desc'))}</p>
              <div class="hero-cta-row">
                <button type="button" class="btn btn-gold" data-open-booking="Suite">${esc(t('hero.ctaReserve'))}</button>
                <a href="#rooms" class="btn btn-outline-light" data-route="rooms">${esc(t('hero.ctaRooms'))}</a>
              </div>
            </div>
          </div>

          <form class="quick-bar quick-bar-v3" id="quick-book-form">
            <div class="quick-field">
              <label>${esc(t('hero.quickDates'))}</label>
              ${renderDateRangeTriggerButton('qb-date-trigger')}
            </div>
            <div class="quick-field">
              <label for="qb-room">${esc(t('hero.quickRoom'))}</label>
              <select id="qb-room">
                ${HOTEL_DATA.rooms.map((r) => `<option value="${r.id}" ${r.id === state.draft.roomId ? 'selected' : ''}>${esc(loc(r.name))}</option>`).join('')}
              </select>
            </div>
            <button type="submit" class="btn btn-primary">${esc(t('hero.quickGo'))}</button>
          </form>
        </div>
      </section>

      <!-- WELCOME TO LA CATENA -->
      <section class="section section-white">
        <div class="container welcome-grid">
          <div>
            <span class="kicker">${esc(t('welcome.eyebrow'))}</span>
            <h2 class="section-title">${esc(t('welcome.title'))}</h2>
            <p class="lead">${esc(t('welcome.p1'))}</p>
            <p class="lead" style="margin-bottom:0;">${esc(t('welcome.p2'))}</p>
            <div class="stat-cards">
              <div class="stat-card">
                <strong>${esc(t('welcome.fact1Num'))}</strong>
                <span>${esc(t('welcome.fact1Label'))}</span>
              </div>
              <div class="stat-card">
                <strong>${esc(t('welcome.fact2Num'))}</strong>
                <span>${esc(t('welcome.fact2Label'))}</span>
              </div>
              <div class="stat-card">
                <strong>${esc(t('welcome.fact3Num'))}</strong>
                <span>${esc(t('welcome.fact3Label'))}</span>
              </div>
            </div>
          </div>
          <div class="rounded-photo ratio-4-3 hover-zoom">
            <img src="${imgs.lobby}" alt="Hotel La Catena Interior" loading="lazy" />
          </div>
        </div>
      </section>

      <!-- FEATURED ROOMS PREVIEW (Entire Card Clickable) -->
      <section class="section section-ivory">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <span class="kicker">${esc(t('homeRooms.eyebrow'))}</span>
              <h2 class="section-title">${esc(t('homeRooms.title'))}</h2>
              <p class="lead" style="margin-bottom:0;">${esc(t('homeRooms.desc'))}</p>
            </div>
            <a href="#rooms" class="btn btn-outline" data-route="rooms">${esc(t('homeRooms.cta'))}</a>
          </div>

          <div class="room-preview-grid">
            ${featuredRooms.map((room) => `
              <article class="room-card" data-view-room="${room.id}" tabindex="0" role="link" aria-label="${esc(loc(room.name))}">
                <div class="room-card-media">
                  <img src="${room.photos[0].src}" alt="${esc(loc(room.name))}" loading="lazy" />
                  <span class="room-card-badge">${esc(room.area)}</span>
                </div>
                <div class="room-card-body">
                  <h3 class="card-title">${esc(loc(room.name))}</h3>
                  <p class="room-card-summary">${esc(loc(room.summary))}</p>
                  <div class="chip-row">
                    <span class="chip">${esc(loc(room.bed))}</span>
                    <span class="chip">${esc(t('roomsPage.guests'))} ${room.maxGuests}</span>
                  </div>
                  <div class="room-card-footer">
                    <button type="button" class="btn btn-outline btn-sm" data-view-room="${room.id}">${esc(t('roomsPage.viewDetail'))}</button>
                    <button type="button" class="btn btn-primary btn-sm" data-open-booking="${room.id}">${esc(t('roomsPage.reserveNow'))}</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- DINING SHOWCASE -->
      <section class="section section-petrol">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <span class="kicker">${esc(t('diningHome.eyebrow'))}</span>
              <h2 class="section-title">${esc(t('diningHome.title'))}</h2>
              <p class="lead" style="margin-bottom:0;">${esc(t('diningHome.desc'))}</p>
            </div>
            <a href="#dining" class="btn btn-gold" data-route="dining">${esc(t('diningHome.cta'))}</a>
          </div>

          <div class="dining-showcase">
            <a href="#dining" class="overlay-card" data-route="dining">
              <img src="${imgs.diningMain}" alt="Restaurant Petit Table" loading="lazy" />
              <div class="overlay-scrim">
                <span class="overlay-tag">2F · Main Dining</span>
                <h3 class="overlay-title">${esc(t('diningHome.capMain'))}</h3>
              </div>
            </a>
            <div class="dining-right-stack">
              <a href="#dining" class="overlay-card" data-route="dining">
                <img src="${imgs.steak}" alt="Christmas Prime Steak" loading="lazy" />
                <div class="overlay-scrim">
                  <span class="overlay-tag">Christmas Special</span>
                  <h3 class="overlay-title">${esc(t('diningHome.capSteak'))}</h3>
                </div>
              </a>
              <div class="dining-bottom-pair">
                <a href="#dining" class="overlay-card" data-route="dining" style="min-height:200px;">
                  <img src="${imgs.lobster}" alt="Lobster" loading="lazy" />
                  <div class="overlay-scrim">
                    <span class="overlay-tag">Seafood</span>
                    <h3 class="overlay-title" style="font-size:1rem;">${esc(t('diningHome.capLobster'))}</h3>
                  </div>
                </a>
                <a href="#dining" class="overlay-card" data-route="dining" style="min-height:200px;">
                  <img src="${imgs.breakfast}" alt="Breakfast" loading="lazy" />
                  <div class="overlay-scrim">
                    <span class="overlay-tag">Morning</span>
                    <h3 class="overlay-title" style="font-size:1rem;">${esc(t('diningHome.capBreakfast'))}</h3>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- HOTEL EXPERIENCES: BENTO GRID -->
      <section class="section section-white">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <span class="kicker">${esc(t('expHome.eyebrow'))}</span>
              <h2 class="section-title">${esc(t('expHome.title'))}</h2>
              <p class="lead" style="margin-bottom:0;">${esc(t('expHome.desc'))}</p>
            </div>
          </div>

          <div class="bento-grid">
            ${HOTEL_DATA.experiences.map((exp, idx) => `
              <button type="button" class="bento-card bento-${idx}" data-exp-modal="${exp.id}">
                <img src="${exp.image}" alt="${esc(loc(exp.name))}" loading="lazy" />
                <span class="bento-meta">${esc(exp.hours)}</span>
                <div class="overlay-scrim">
                  <span class="overlay-tag">${esc(loc(exp.category))}</span>
                  <h3 class="overlay-title">${esc(loc(exp.name))}</h3>
                  <p class="overlay-sub">${esc(loc(exp.summary))}</p>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- OUR PEOPLE -->
      <section class="section section-ivory">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <span class="kicker">${esc(t('peopleHome.eyebrow'))}</span>
              <h2 class="section-title">${esc(t('peopleHome.title'))}</h2>
              <p class="lead" style="margin-bottom:0;">${esc(t('peopleHome.desc'))}</p>
            </div>
            <a href="#people" class="btn btn-outline" data-route="people">${esc(t('peopleHome.cta'))}</a>
          </div>

          <div class="people-grid">
            ${HOTEL_DATA.people.map(renderPersonCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     PAGE 2: ROOMS & SUITES
     ========================================================================== */
  function renderRooms() {
    if (state.selectedRoomId) {
      return renderRoomDetail(getRoomById(state.selectedRoomId));
    }

    const filtered = HOTEL_DATA.rooms.filter((r) => {
      if (state.roomFilter === 'all') return true;
      return r.category === state.roomFilter;
    });

    return `
      <section class="page-header">
        <div class="container page-header-inner">
          <div style="max-width:600px;">
            <span class="kicker">${esc(t('roomsPage.eyebrow'))}</span>
            <h1 class="display-title" style="font-size:clamp(2.2rem,4vw,3.4rem);">${esc(t('roomsPage.title'))}</h1>
            <p class="lead" style="margin-bottom:0;">${esc(t('roomsPage.desc'))}</p>
          </div>
          <div class="filter-pills" role="tablist" aria-label="Room Filter">
            <button type="button" class="filter-tab ${state.roomFilter === 'all' ? 'active' : ''}" data-filter="all">${esc(t('roomsPage.filterAll'))}</button>
            <button type="button" class="filter-tab ${state.roomFilter === 'rooms' ? 'active' : ''}" data-filter="rooms">${esc(t('roomsPage.filterRooms'))}</button>
            <button type="button" class="filter-tab ${state.roomFilter === 'suites' ? 'active' : ''}" data-filter="suites">${esc(t('roomsPage.filterSuites'))}</button>
          </div>
        </div>
      </section>

      <section class="section section-ivory" style="padding-top:16px;">
        <div class="container">
          <div class="rooms-card-grid">
            ${filtered.map((room, idx) => `
              <article class="room-card ${state.roomFilter === 'all' && idx === filtered.length - 1 ? 'featured-span' : ''}" data-view-room="${room.id}" tabindex="0" role="link" aria-label="${esc(loc(room.name))}">
                <div class="room-card-media">
                  <img src="${room.photos[0].src}" alt="${esc(loc(room.name))}" loading="lazy" />
                  <span class="room-card-badge">${esc(room.area)} · Max ${room.maxGuests}</span>
                </div>
                <div class="room-card-body">
                  <h2 class="card-title">${esc(loc(room.name))}</h2>
                  <p class="room-card-summary">${esc(loc(room.summary))}</p>
                  <div class="chip-row">
                    <span class="chip">${esc(loc(room.bed))}</span>
                    <span class="chip">${esc(loc(room.view))}</span>
                  </div>
                  <div class="room-card-footer">
                    <span class="rate-tag">Complimentary</span>
                    <div style="display:flex; gap:8px;">
                      <button type="button" class="btn btn-outline btn-sm" data-view-room="${room.id}">${esc(t('roomsPage.viewDetail'))}</button>
                      <button type="button" class="btn btn-primary btn-sm" data-open-booking="${room.id}">${esc(t('roomsPage.reserveNow'))}</button>
                    </div>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderRoomDetail(room) {
    const photos = room.photos;
    const activePhoto = photos[state.galleryIdx] || photos[0];

    return `
      <div class="section-ivory has-mobile-cta" style="padding-bottom:88px;">
        <!-- (4) Floating Sticky Top-Left Back Button -->
        <div class="sticky-back-wrap">
          <div class="container">
            <button type="button" class="sticky-back-btn" id="back-to-rooms">${esc(t('roomsPage.backToList'))}</button>
          </div>
        </div>

        <section class="page-header room-detail-head-offset" style="padding-bottom:24px;">
          <div class="container">
            <span class="kicker" style="display:block;">${esc(t('roomsPage.eyebrow'))} · ${esc(room.id)}</span>
            <h1 class="display-title" style="font-size:clamp(2rem,4vw,3.2rem); margin-bottom:10px;">${esc(loc(room.name))}</h1>
            <p class="lead" style="max-width:720px; margin-bottom:0;">${esc(loc(room.summary))}</p>
          </div>
        </section>

        <div class="container">
          <!-- Mosaic Gallery (3:4 Portrait) -->
          <div class="mosaic-gallery">
            <div class="mosaic-main" id="gallery-stage">
              <img src="${activePhoto.src}" alt="${esc(loc(room.name))} - ${esc(loc(activePhoto.label))}" id="gallery-main-img" />
              <button type="button" class="gallery-nav-btn prev" id="gallery-prev" aria-label="Previous photo">‹</button>
              <button type="button" class="gallery-nav-btn next" id="gallery-next" aria-label="Next photo">›</button>
              <div class="gallery-pill-bar">
                <span class="gallery-pill" id="gallery-caption">${esc(loc(activePhoto.label))}</span>
                <div style="display:flex; gap:8px;">
                  <span class="gallery-pill" id="gallery-counter">${state.galleryIdx + 1} / ${photos.length}</span>
                  <button type="button" class="gallery-pill" id="gallery-zoom-btn" style="cursor:pointer;">${esc(t('roomsPage.viewAllPhotos'))}</button>
                </div>
              </div>
            </div>

            <div class="mosaic-side" id="gallery-thumbs">
              ${photos.map((ph, i) => `
                <button type="button" class="mosaic-tile ${i === state.galleryIdx ? 'active' : ''}" data-thumb-idx="${i}" aria-label="${esc(loc(ph.label))}">
                  <img src="${ph.src}" alt="${esc(loc(ph.label))}" loading="lazy" />
                  <span class="mosaic-tile-label">${esc(loc(ph.label))}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Detail Content + Sticky Booking Panel -->
          <div class="room-detail-grid">
            <div>
              <div class="spec-tile-grid">
                <div class="spec-tile"><span>${esc(t('roomsPage.area'))}</span><strong>${esc(room.area)}</strong></div>
                <div class="spec-tile"><span>${esc(t('roomsPage.guests'))}</span><strong>${room.maxGuests}${state.lang === 'ko' ? '명' : ' Max'}</strong></div>
                <div class="spec-tile"><span>${esc(t('roomsPage.bed'))}</span><strong>${esc(loc(room.bed))}</strong></div>
                <div class="spec-tile"><span>${esc(t('roomsPage.view'))}</span><strong>${esc(loc(room.view))}</strong></div>
              </div>

              <div class="content-card">
                <h2 class="sub-heading">${esc(t('roomsPage.amenitiesTitle'))}</h2>
                <div class="amenity-grid">
                  ${HOTEL_DATA.amenities.map((a) => `
                    <div class="amenity-pill">
                      ${amenityIconSVG(a.icon)}
                      <span>${esc(loc(a))}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="floorplan-card">
                <div>
                  <span class="kicker">2D Blueprint</span>
                  <h2 class="sub-heading">${esc(t('roomsPage.floorplanTitle'))}</h2>
                  <p style="font-size:0.88rem; color:var(--ink-secondary); margin:0 0 16px;">${esc(t('roomsPage.floorplanDesc'))}</p>
                  <button type="button" class="btn btn-outline btn-sm" id="zoom-floorplan-btn">${esc(t('roomsPage.floorplanZoom'))}</button>
                </div>
                <img src="${room.floorplan}" alt="${esc(loc(room.name))} Floor Plan" class="floorplan-thumb" id="floorplan-preview" loading="lazy" />
              </div>

              <div class="content-card">
                <h2 class="sub-heading">${esc(t('roomsPage.furnitureTitle'))}</h2>
                <div class="chip-row" style="margin-bottom:24px;">
                  ${loc(room.furniture).map((f) => `<span class="chip">${esc(f)}</span>`).join('')}
                </div>
                <h2 class="sub-heading">${esc(t('roomsPage.servicesTitle'))}</h2>
                <div class="chip-row">
                  ${loc(room.services).map((s) => `<span class="chip chip-gold">${esc(s)}</span>`).join('')}
                </div>
              </div>
            </div>

            <!-- PC Sticky Booking Panel -->
            <aside class="sticky-panel" aria-label="Quick Room Reservation">
              <div class="sticky-rate-head">
                <div>
                  <span style="font-size:0.76rem; color:var(--ink-muted); display:block;">${esc(t('roomsPage.stickySub'))}</span>
                  <strong>${esc(t('roomsPage.stickyRate'))}</strong>
                </div>
                <span class="chip chip-gold">${esc(room.area)}</span>
              </div>

              <div style="display:flex; flex-direction:column; gap:14px; margin-bottom:20px;">
                <div>
                  <label class="form-label">${esc(t('hero.quickDates'))}</label>
                  ${renderDateRangeTriggerButton('sp-date-trigger')}
                </div>
                <div>
                  <label class="form-label" for="sp-guests">${esc(t('booking.guests'))}</label>
                  <select id="sp-guests" class="form-control">
                    ${Array.from({ length: room.maxGuests }, (_, i) => i + 1).map((n) => `<option value="${n}">${n}${state.lang === 'ko' ? '명' : ' Guest(s)'}</option>`).join('')}
                  </select>
                </div>
              </div>

              <button type="button" class="btn btn-primary btn-block" id="sticky-reserve-btn">${esc(t('roomsPage.stickyBtn'))}</button>
            </aside>
          </div>
        </div>

        <!-- Mobile Fixed Bottom CTA -->
        <div class="mobile-sticky-cta active-mobile-cta">
          <div>
            <strong style="display:block; font-size:0.95rem;">${esc(loc(room.name))}</strong>
            <span style="font-size:0.78rem; color:#8A6E36; font-weight:600;">Complimentary</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-open-booking="${room.id}">${esc(t('roomsPage.reserveNow'))}</button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     PAGE 3: DINING
     ========================================================================== */
  function renderDining() {
    const imgs = HOTEL_DATA.images;
    const savedDining = getSavedDining();

    return `
      <section class="page-header">
        <div class="container">
          <span class="kicker">${esc(t('diningPage.eyebrow'))}</span>
          <h1 class="display-title" style="font-size:clamp(2.2rem,4vw,3.4rem);">${esc(t('diningPage.title'))}</h1>
          <p class="lead" style="max-width:640px; margin-bottom:0;">${esc(t('diningPage.desc'))}</p>
        </div>
      </section>

      <section class="section section-ivory" style="padding-top:16px;">
        <div class="container">
          <div class="dining-venue-grid">
            ${HOTEL_DATA.diningVenues.map((v, idx) => `
              <article class="venue-card venue-${idx}">
                <div class="venue-media">
                  <img src="${v.image}" alt="${esc(loc(v.name))}" loading="lazy" />
                </div>
                <div class="venue-body">
                  <div class="chip-row" style="margin-bottom:12px;">
                    <span class="chip chip-gold">${esc(loc(v.location))}</span>
                  </div>
                  <h2 class="card-title" style="font-size:1.35rem;">${esc(loc(v.name))}</h2>
                  <p style="font-size:0.92rem; color:var(--ink-secondary); margin:0 0 14px;">${esc(loc(v.desc))}</p>
                  <p style="font-size:0.82rem; color:var(--ink-muted); margin:0;">${esc(loc(v.hours))}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="promo-card">
            <div>
              <span class="kicker">${esc(t('diningPage.promoBadge'))}</span>
              <h2 class="section-title">${esc(t('diningPage.courseTitle'))}</h2>
              <p class="lead" style="margin-bottom:24px;">${esc(t('diningPage.courseSub'))}</p>
              <button type="button" class="btn btn-gold" id="jump-dining-reserve">${esc(t('diningPage.tabReserve'))}</button>
            </div>
            <div class="promo-photos">
              <img src="${imgs.steak}" alt="Christmas Prime Steak" loading="lazy" />
              <img src="${imgs.lobster}" alt="Butter-Poached Lobster" loading="lazy" />
            </div>
          </div>

          <div style="margin-top:48px;" id="dining-tabs-anchor">
            <div class="tabs-bar" role="tablist">
              <button type="button" class="tab-btn ${state.diningTab === 'menu' ? 'active' : ''}" data-dtab="menu">${esc(t('diningPage.tabMenu'))}</button>
              <button type="button" class="tab-btn ${state.diningTab === 'hours' ? 'active' : ''}" data-dtab="hours">${esc(t('diningPage.tabHours'))}</button>
              <button type="button" class="tab-btn ${state.diningTab === 'reserve' ? 'active' : ''}" data-dtab="reserve">${esc(t('diningPage.tabReserve'))}</button>
            </div>

            <div id="dining-tab-panel">
              ${renderDiningTabContent(savedDining)}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderDiningTabContent(savedDining) {
    if (state.diningTab === 'menu') {
      return `
        <div class="course-grid">
          ${HOTEL_DATA.christmasCourse.map((c) => `
            <div class="course-card">
              <span class="course-step-tag">${esc(c.step)}</span>
              <h3 class="card-title" style="font-size:1.1rem;">${esc(loc(c.name))}</h3>
              <p style="margin:0; font-size:0.88rem; color:var(--ink-secondary);">${esc(loc(c.desc))}</p>
            </div>
          `).join('')}
        </div>
      `;
    }
    if (state.diningTab === 'hours') {
      return `
        <div class="course-grid">
          ${HOTEL_DATA.diningVenues.map((v) => `
            <div class="course-card">
              <span class="course-step-tag">${esc(loc(v.location))}</span>
              <h3 class="card-title" style="font-size:1.1rem;">${esc(loc(v.name))}</h3>
              <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary);">${esc(loc(v.hours))}</p>
            </div>
          `).join('')}
        </div>
      `;
    }
    return `
      <form class="form-card" style="max-width:100%;" id="dining-form" novalidate>
        <div class="notice-card">${esc(t('diningPage.reserveNotice'))}</div>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="d-venue">${esc(t('diningPage.venue'))}</label>
            <select id="d-venue" class="form-control">
              <option value="Restaurant Petit Table" ${savedDining?.venue === 'Restaurant Petit Table' ? 'selected' : ''}>Restaurant Petit Table</option>
              <option value="Il Diciannove (B1 Bar)" ${savedDining?.venue === 'Il Diciannove (B1 Bar)' ? 'selected' : ''}>Il Diciannove (B1 Bar)</option>
              <option value="In-Room Dining" ${savedDining?.venue === 'In-Room Dining' ? 'selected' : ''}>In-Room Dining</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="d-name">${esc(t('diningPage.guestName'))} <span class="req-mark">*</span></label>
            <input id="d-name" type="text" class="form-control" required value="${esc(savedDining?.guestName || getSavedStay()?.name || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="d-date">${esc(t('diningPage.date'))}</label>
            <input id="d-date" type="date" class="form-control" value="${esc(savedDining?.date || '2026-12-25')}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="d-time">${esc(t('diningPage.time'))}</label>
            <select id="d-time" class="form-control">
              ${['08:30', '12:30', '18:00', '19:30', '21:00', '22:30'].map((tm) => `<option value="${tm}" ${(savedDining?.time || '19:30') === tm ? 'selected' : ''}>${tm}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="d-party">${esc(t('diningPage.party'))}</label>
            <select id="d-party" class="form-control">
              ${[1, 2, 3, 4].map((n) => `<option value="${n}" ${(Number(savedDining?.party) || 2) === n ? 'selected' : ''}>${n}${state.lang === 'ko' ? '명' : ' Guests'}</option>`).join('')}
            </select>
          </div>
          <div class="form-group full">
            <label class="form-label" for="d-req">${esc(t('diningPage.request'))}</label>
            <input id="d-req" type="text" class="form-control" value="${esc(savedDining?.request || '')}" />
          </div>
        </div>
        <p class="form-error" id="dining-error"></p>
        <div class="form-actions" style="justify-content:flex-end;">
          <button type="submit" class="btn btn-primary">${esc(t('diningPage.submit'))}</button>
        </div>
      </form>
    `;
  }

  /* ==========================================================================
     PAGE 4: OUR PEOPLE
     ========================================================================== */
  function renderPeople() {
    return `
      <section class="page-header">
        <div class="container">
          <span class="kicker">${esc(t('peoplePage.eyebrow'))}</span>
          <h1 class="display-title" style="font-size:clamp(2.2rem,4vw,3.4rem);">${esc(t('peoplePage.title'))}</h1>
          <p class="lead" style="max-width:640px; margin-bottom:0;">${esc(t('peoplePage.desc'))}</p>
        </div>
      </section>

      <section class="section section-ivory" style="padding-top:16px;">
        <div class="container">
          <div class="people-grid">
            ${HOTEL_DATA.people.map(renderPersonCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     PAGE 5: 4-STEP BOOKING WIZARD (Inline Visual Range Calendar in Step 1)
     ========================================================================== */
  function renderBooking() {
    const steps = t('booking.steps');
    const step = state.bookingStep;
    const d = state.draft;
    const room = getRoomById(d.roomId);
    const nights = calcNights(d.checkin, d.checkout);
    const savedStay = getSavedStay();

    let stepContent = '';

    if (step === 1) {
      stepContent = `
        <h2 class="card-title" style="font-size:1.3rem; margin-bottom:18px;">${esc(t('booking.step1Title'))}</h2>

        <!-- Inline Visual Range Calendar -->
        <div id="booking-cal-mount" style="margin-bottom:24px;"></div>

        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="b-room">${esc(t('booking.roomType'))}</label>
            <select id="b-room" class="form-control">
              ${HOTEL_DATA.rooms.map((r) => `<option value="${r.id}" ${d.roomId === r.id ? 'selected' : ''}>${esc(loc(r.name))} (${r.area} · Max ${r.maxGuests})</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="b-guests">${esc(t('booking.guests'))}</label>
            <select id="b-guests" class="form-control">
              ${[1, 2, 3].map((n) => `<option value="${n}" ${Number(d.guests) === n ? 'selected' : ''}>${n}${state.lang === 'ko' ? '명' : ' Guest(s)'}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="summary-strip">
          <div>
            <span style="font-size:0.78rem; opacity:0.8; display:block;">${esc(t('booking.nights'))}</span>
            <strong id="b-nights-display">${nights > 0 ? formatNights(nights) : '—'}</strong>
          </div>
          <div style="text-align:right;">
            <span style="font-size:0.78rem; opacity:0.8; display:block;">${esc(t('booking.rateLabel'))}</span>
            <strong>${esc(t('booking.rateValue'))}</strong>
          </div>
        </div>

        <p class="form-error" id="booking-error"></p>
        <div class="form-actions" style="justify-content:flex-end;">
          <button type="button" class="btn btn-primary" id="b-step1-next">${esc(t('booking.next'))}</button>
        </div>
      `;
    } else if (step === 2) {
      const purposes = t('purposes');
      const traits = t('traits');
      stepContent = `
        <h2 class="card-title" style="font-size:1.3rem; margin-bottom:14px;">${esc(t('booking.step2Title'))}</h2>
        <div class="notice-card">${esc(t('booking.fictionalWarning'))}</div>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="b-name">${esc(t('booking.name'))} <span class="req-mark">*</span></label>
            <input id="b-name" type="text" class="form-control" value="${esc(d.name)}" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="b-age">${esc(t('booking.age'))}</label>
            <input id="b-age" type="text" class="form-control" value="${esc(d.age)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="b-gender">${esc(t('booking.gender'))}</label>
            <input id="b-gender" type="text" class="form-control" value="${esc(d.gender)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="b-trait">${esc(t('booking.trait'))}</label>
            <select id="b-trait" class="form-control">
              <option value="">—</option>
              ${traits.map((tr) => `<option value="${esc(tr)}" ${d.trait === tr ? 'selected' : ''}>${esc(tr)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="b-pheromone">${esc(t('booking.pheromone'))}</label>
            <input id="b-pheromone" type="text" class="form-control" value="${esc(d.pheromone)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="b-occupation">${esc(t('booking.occupation'))}</label>
            <input id="b-occupation" type="text" class="form-control" value="${esc(d.occupation)}" />
          </div>
          <div class="form-group full">
            <label class="form-label" for="b-appearance">${esc(t('booking.appearance'))}</label>
            <input id="b-appearance" type="text" class="form-control" value="${esc(d.appearance)}" />
          </div>
          <div class="form-group full">
            <label class="form-label">${esc(t('booking.purpose'))}</label>
            <div class="purpose-chips">
              ${purposes.map((p) => `<button type="button" class="purpose-chip ${d.purposePreset === p ? 'active' : ''}" data-purpose="${esc(p)}">${esc(p)}</button>`).join('')}
            </div>
            <input id="b-purpose-custom" type="text" class="form-control" placeholder="${esc(t('booking.purposeCustom'))}" value="${esc(d.purposeCustom)}" />
          </div>
          <div class="form-group full">
            <label class="form-label" for="b-notes">${esc(t('booking.notes'))}</label>
            <textarea id="b-notes" class="form-control">${esc(d.notes)}</textarea>
          </div>
        </div>
        <p class="form-error" id="booking-error"></p>
        <div class="form-actions">
          <button type="button" class="btn btn-outline" id="b-step2-prev">${esc(t('booking.prev'))}</button>
          <button type="button" class="btn btn-primary" id="b-step2-next">${esc(t('booking.next'))}</button>
        </div>
      `;
    } else if (step === 3) {
      const purposeText = [d.purposePreset, d.purposeCustom].filter(Boolean).join(' / ');
      stepContent = `
        <h2 class="card-title" style="font-size:1.3rem; margin-bottom:20px;">${esc(t('booking.step3Title'))}</h2>
        <div class="review-grid">
          <div>
            <div class="rounded-photo ratio-4-3" style="margin-bottom:12px;">
              <img src="${room.photos[0].src}" alt="${esc(loc(room.name))}" />
            </div>
            <strong style="font-size:1.1rem; display:block;">${esc(loc(room.name))}</strong>
            <span class="rate-tag">${esc(t('booking.rateValue'))}</span>
          </div>
          <dl class="info-dl">
            <dt>${esc(t('booking.checkin'))}</dt><dd>${esc(d.checkin)}</dd>
            <dt>${esc(t('booking.checkout'))}</dt><dd>${esc(d.checkout)} (${formatNights(nights)})</dd>
            <dt>${esc(t('booking.guests'))}</dt><dd>${d.guests}${state.lang === 'ko' ? '명' : ''}</dd>
            <dt>${esc(t('booking.name'))}</dt><dd>${esc(d.name)}</dd>
            ${d.age ? `<dt>${esc(t('booking.age'))}</dt><dd>${esc(d.age)}</dd>` : ''}
            ${d.gender ? `<dt>${esc(t('booking.gender'))}</dt><dd>${esc(d.gender)}</dd>` : ''}
            ${d.trait ? `<dt>${esc(t('booking.trait'))}</dt><dd>${esc(d.trait)}</dd>` : ''}
            ${d.pheromone ? `<dt>${esc(t('booking.pheromone'))}</dt><dd>${esc(d.pheromone)}</dd>` : ''}
            ${d.occupation ? `<dt>${esc(t('booking.occupation'))}</dt><dd>${esc(d.occupation)}</dd>` : ''}
            ${d.appearance ? `<dt>${esc(t('booking.appearance'))}</dt><dd>${esc(d.appearance)}</dd>` : ''}
            ${purposeText ? `<dt>${esc(t('booking.purpose'))}</dt><dd>${esc(purposeText)}</dd>` : ''}
            ${d.notes ? `<dt>${esc(t('booking.notes'))}</dt><dd>${esc(d.notes)}</dd>` : ''}
          </dl>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-outline" id="b-step3-edit">${esc(t('booking.editBtn'))}</button>
          <button type="button" class="btn btn-primary" id="b-step3-confirm">${esc(t('booking.confirmBtn'))}</button>
        </div>
      `;
    } else if (step === 4 && savedStay) {
      const rpMd = buildRpMarkdown(savedStay);
      stepContent = `
        <div style="text-align:center; margin-bottom:20px;">
          <span class="chip chip-gold" style="margin-bottom:10px;">Confirmed</span>
          <h2 class="section-title" style="font-size:2rem;">${esc(t('booking.step4Title'))}</h2>
          <p class="lead" style="max-width:560px; margin:0 auto;">${esc(t('booking.step4Desc'))}</p>
        </div>

        <div class="summary-strip">
          <div>
            <span style="font-size:0.75rem; opacity:0.8; display:block;">${esc(t('booking.resNo'))}</span>
            <strong>${esc(savedStay.confirmationCode)}</strong>
          </div>
          <div style="text-align:right;">
            <span style="font-size:0.75rem; opacity:0.8; display:block;">${esc(t('booking.roomNo'))}</span>
            <strong>${esc(savedStay.roomNumber)}${state.lang === 'ko' ? '호' : ''}</strong>
          </div>
        </div>

        <div class="keycard-wrap">
          <span class="kicker" style="margin-bottom:12px;">${esc(t('booking.keycardTitle'))}</span>
          <canvas id="booking-keycard-canvas" class="keycard-canvas" aria-label="Digital Room Key Card"></canvas>
          <button type="button" class="btn btn-outline btn-sm" id="download-keycard-btn">${esc(t('booking.downloadCard'))}</button>
        </div>

        <div class="rp-box">
          <div class="rp-box-head">
            <strong style="font-size:0.9rem;">${esc(t('booking.rpTitle'))}</strong>
            <button type="button" class="btn btn-primary btn-sm" id="copy-rp-btn">${esc(t('booking.copyRp'))}</button>
          </div>
          <pre class="rp-pre" id="rp-md-output">${esc(rpMd)}</pre>
        </div>

        <div class="form-actions">
          <a href="#people" class="btn btn-outline" data-route="people">${esc(t('booking.goPeople'))}</a>
          <a href="#mystay" class="btn btn-primary" data-route="mystay">${esc(t('booking.goMystay'))}</a>
        </div>
      `;
    }

    return `
      <section class="page-header">
        <div class="container">
          <span class="kicker">${esc(t('booking.eyebrow'))}</span>
          <h1 class="display-title" style="font-size:clamp(2.1rem,4vw,3.2rem); margin-bottom:0;">${esc(t('booking.title'))}</h1>
        </div>
      </section>

      <section class="section section-ivory" style="padding-top:16px;">
        <div class="container">
          <div class="stepper" style="max-width:900px; margin:0 auto 28px;">
            ${steps.map((label, i) => `
              <div class="step-pill ${step === i + 1 ? 'active' : step > i + 1 ? 'done' : ''}">
                <span>0${i + 1}</span>
                <strong>${esc(label)}</strong>
              </div>
            `).join('')}
          </div>

          <div class="form-card">
            ${stepContent}
          </div>
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     PAGE 6: MY STAY
     ========================================================================== */
  function renderMyStay() {
    const stay = getSavedStay();
    const dining = getSavedDining();

    if (!stay) {
      return `
        <section class="page-header">
          <div class="container">
            <span class="kicker">${esc(t('mystay.eyebrow'))}</span>
            <h1 class="display-title" style="font-size:clamp(2.2rem,4vw,3.2rem);">${esc(t('mystay.title'))}</h1>
            <p class="lead" style="margin-bottom:0;">${esc(t('mystay.desc'))}</p>
          </div>
        </section>

        <section class="section section-ivory" style="padding-top:16px;">
          <div class="container">
            <div class="empty-card">
              <h2 class="card-title" style="font-size:1.35rem;">${esc(t('mystay.emptyTitle'))}</h2>
              <p class="lead">${esc(t('mystay.emptyDesc'))}</p>
              <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:12px;">
                <a href="#rooms" class="btn btn-outline" data-route="rooms">${esc(t('mystay.browseRooms'))}</a>
                <button type="button" class="btn btn-primary" data-open-booking="Suite">${esc(t('mystay.startReserve'))}</button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    const room = getRoomById(stay.roomId);
    const rpMd = buildRpMarkdown(stay);

    return `
      <section class="page-header">
        <div class="container">
          <span class="kicker">${esc(t('mystay.eyebrow'))} · ${esc(stay.confirmationCode)}</span>
          <h1 class="display-title" style="font-size:clamp(2rem,4vw,3.1rem); margin-bottom:0;">${esc(stay.name)}${esc(t('mystay.welcomeGuest'))}</h1>
        </div>
      </section>

      <section class="section section-ivory" style="padding-top:16px;">
        <div class="container">
          <div class="concierge-grid">
            <div style="display:flex; flex-direction:column; gap:24px;">
              <div class="concierge-card">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                  <span class="kicker" style="margin:0;">${esc(t('mystay.roomInfo'))}</span>
                  <span class="chip chip-gold">${esc(stay.roomNumber)}${state.lang === 'ko' ? '호' : ''}</span>
                </div>
                <div class="rounded-photo ratio-4-3" style="margin-bottom:18px;">
                  <img src="${room.photos[0].src}" alt="${esc(loc(room.name))}" />
                </div>
                <h2 class="card-title" style="font-size:1.3rem;">${esc(loc(room.name))}</h2>
                <dl class="info-dl" style="margin-top:14px;">
                  <dt>${esc(t('booking.resNo'))}</dt><dd>${esc(stay.confirmationCode)}</dd>
                  <dt>${esc(t('booking.checkin'))}</dt><dd>${esc(stay.checkin)}</dd>
                  <dt>${esc(t('booking.checkout'))}</dt><dd>${esc(stay.checkout)} (${formatNights(stay.nights)})</dd>
                  <dt>${esc(t('booking.guests'))}</dt><dd>${stay.guests}${state.lang === 'ko' ? '명' : ''}</dd>
                  <dt>${esc(t('booking.rateLabel'))}</dt><dd>${esc(t('booking.rateValue'))}</dd>
                </dl>

                <div class="manage-actions-grid">
                  <button type="button" class="icon-action-btn" id="mystay-edit-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                    <span>${esc(t('mystay.editStay'))}</span>
                  </button>
                  <button type="button" class="icon-action-btn danger" id="mystay-cancel-room-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg>
                    <span>${esc(t('mystay.cancelRoom'))}</span>
                  </button>
                  <button type="button" class="icon-action-btn danger" id="mystay-reset-all-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>
                    <span>${esc(t('mystay.resetAll'))}</span>
                  </button>
                </div>
              </div>

              <div class="concierge-card">
                <span class="kicker">${esc(t('mystay.diningInfo'))}</span>
                ${dining ? `
                  <dl class="info-dl" style="margin-top:8px;">
                    <dt>${esc(t('diningPage.venue'))}</dt><dd>${esc(dining.venue)}</dd>
                    <dt>${esc(t('diningPage.date'))}</dt><dd>${esc(dining.date)} · ${esc(dining.time)}</dd>
                    <dt>${esc(t('diningPage.party'))}</dt><dd>${esc(dining.party)}${state.lang === 'ko' ? '명' : ''}</dd>
                    ${dining.request ? `<dt>${esc(t('diningPage.request'))}</dt><dd>${esc(dining.request)}</dd>` : ''}
                  </dl>
                  <div style="margin-top:16px;">
                    <button type="button" class="btn btn-danger-soft btn-sm" id="cancel-dining-btn">${esc(t('mystay.cancelDining'))}</button>
                  </div>
                ` : `
                  <p style="font-size:0.9rem; color:var(--ink-secondary); margin:6px 0 14px;">${esc(t('mystay.noDining'))}</p>
                  <a href="#dining" class="btn btn-outline btn-sm" data-route="dining">${esc(t('mystay.goDining'))}</a>
                `}
              </div>
            </div>

            <div class="concierge-card">
              <span class="kicker">${esc(t('booking.keycardTitle'))}</span>
              <canvas id="mystay-keycard-canvas" class="keycard-canvas" aria-label="Digital Room Key Card"></canvas>
              <div style="text-align:center;">
                <button type="button" class="btn btn-outline btn-sm" id="mystay-download-card">${esc(t('booking.downloadCard'))}</button>
              </div>

              <div class="rp-box">
                <div class="rp-box-head">
                  <strong style="font-size:0.9rem;">${esc(t('booking.rpTitle'))}</strong>
                  <button type="button" class="btn btn-primary btn-sm" id="mystay-copy-rp">${esc(t('booking.copyRp'))}</button>
                </div>
                <pre class="rp-pre" id="mystay-rp-output">${esc(rpMd)}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     RENDER & EVENT BINDING
     ========================================================================== */
  function updateStaticChrome() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.route === state.route);
    });
  }

  function render(scrollTop = false) {
    updateStaticChrome();

    if (state.route === 'home') {
      mainEl.innerHTML = renderHome();
    } else if (state.route === 'rooms') {
      mainEl.innerHTML = renderRooms();
    } else if (state.route === 'dining') {
      mainEl.innerHTML = renderDining();
    } else if (state.route === 'people') {
      mainEl.innerHTML = renderPeople();
    } else if (state.route === 'booking') {
      mainEl.innerHTML = renderBooking();
    } else if (state.route === 'mystay') {
      mainEl.innerHTML = renderMyStay();
    } else {
      mainEl.innerHTML = renderHome();
    }

    bindPageEvents();
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function navigate(route, opts = {}) {
    state.route = route;
    if (route !== 'rooms') {
      state.selectedRoomId = null;
    }
    if (opts.roomId !== undefined) {
      state.selectedRoomId = opts.roomId;
      state.galleryIdx = 0;
    }
    if (route === 'booking' && opts.presetRoom) {
      state.draft.roomId = opts.presetRoom;
      state.bookingStep = opts.step || 1;
    }
    closeMobileDrawer();
    if (window.location.hash !== `#${route}`) {
      history.pushState(null, '', `#${route}`);
    }
    render(true);
  }

  function openRoomDetail(roomId) {
    state.route = 'rooms';
    state.selectedRoomId = roomId;
    state.galleryIdx = 0;
    if (window.location.hash !== '#rooms') {
      history.pushState(null, '', '#rooms');
    }
    render(true);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(t('booking.copied')));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('booking.copied'));
    }
  }

  function refreshDateTrigger(triggerId) {
    const btn = document.getElementById(triggerId);
    if (!btn) return;
    const nights = calcNights(state.draft.checkin, state.draft.checkout);
    const datesEl = btn.querySelector('.date-range-trigger-dates');
    const badgeEl = btn.querySelector('.date-range-nights-badge');
    if (datesEl) datesEl.textContent = `${formatShortDate(state.draft.checkin)} → ${formatShortDate(state.draft.checkout)}`;
    if (badgeEl) badgeEl.textContent = formatNights(nights);
  }

  function bindDiningFormEvent() {
    const diningForm = document.getElementById('dining-form');
    if (!diningForm) return;
    diningForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const guestName = document.getElementById('d-name').value.trim();
      const errEl = document.getElementById('dining-error');
      if (!guestName) {
        errEl.textContent = t('booking.errName');
        errEl.classList.add('show');
        return;
      }
      errEl.classList.remove('show');
      saveDining({
        venue: document.getElementById('d-venue').value,
        guestName,
        date: document.getElementById('d-date').value,
        time: document.getElementById('d-time').value,
        party: document.getElementById('d-party').value,
        request: document.getElementById('d-req').value.trim()
      });
      showToast(t('diningPage.confirmed'));
    });
  }

  function bindPageEvents() {
    mainEl.querySelectorAll('[data-route]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(el.dataset.route);
      });
    });

    // Reserve buttons (stopPropagation so clicking inside a room-card doesn't open detail)
    mainEl.querySelectorAll('[data-open-booking]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigate('booking', { presetRoom: btn.dataset.openBooking || 'Suite', step: 1 });
      });
    });

    // (1) Full Clickable Room Cards & View Detail Buttons
    mainEl.querySelectorAll('[data-view-room]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-booking]')) return;
        e.stopPropagation();
        openRoomDetail(el.dataset.viewRoom);
      });
      if (el.tagName === 'ARTICLE') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openRoomDetail(el.dataset.viewRoom);
          }
        });
      }
    });

    // HOME Quick Booking Bar with Visual Range Calendar Modal
    const qbTrigger = document.getElementById('qb-date-trigger');
    qbTrigger?.addEventListener('click', () => {
      openDateRangeModal(() => refreshDateTrigger('qb-date-trigger'));
    });

    const qbForm = document.getElementById('quick-book-form');
    if (qbForm) {
      qbForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.draft.roomId = document.getElementById('qb-room').value || 'Suite';
        navigate('booking', { presetRoom: state.draft.roomId, step: 1 });
      });
    }

    // Bento Experience Modals
    mainEl.querySelectorAll('[data-exp-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exp = HOTEL_DATA.experiences.find((x) => x.id === btn.dataset.expModal);
        if (exp) openExperienceModal(exp);
      });
    });

    // People profile expand toggle
    mainEl.querySelectorAll('.person-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(`person-expand-${btn.dataset.person}`);
        const isOpen = box.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        btn.textContent = isOpen ? t('peopleHome.moreClose') : t('peopleHome.moreOpen');
      });
    });

    // Room Filters
    mainEl.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.roomFilter = tab.dataset.filter;
        render(false);
      });
    });

    // Back to Rooms List
    const backBtn = document.getElementById('back-to-rooms');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        state.selectedRoomId = null;
        render(true);
      });
    }

    // Room Detail Gallery (In-place update + Zoom Lightbox with Prev/Next)
    if (state.route === 'rooms' && state.selectedRoomId) {
      const room = getRoomById(state.selectedRoomId);
      const photos = room.photos;
      const stage = document.getElementById('gallery-stage');
      const mainImg = document.getElementById('gallery-main-img');
      const captionEl = document.getElementById('gallery-caption');
      const counterEl = document.getElementById('gallery-counter');
      const thumbBtns = mainEl.querySelectorAll('[data-thumb-idx]');

      const updateSlideInPlace = (newIdx) => {
        state.galleryIdx = (newIdx + photos.length) % photos.length;
        const ph = photos[state.galleryIdx];
        mainImg.src = ph.src;
        mainImg.alt = `${loc(room.name)} - ${loc(ph.label)}`;
        captionEl.textContent = loc(ph.label);
        counterEl.textContent = `${state.galleryIdx + 1} / ${photos.length}`;
        thumbBtns.forEach((b) => {
          b.classList.toggle('active', Number(b.dataset.thumbIdx) === state.galleryIdx);
        });
      };

      document.getElementById('gallery-prev')?.addEventListener('click', () => updateSlideInPlace(state.galleryIdx - 1));
      document.getElementById('gallery-next')?.addEventListener('click', () => updateSlideInPlace(state.galleryIdx + 1));

      thumbBtns.forEach((th) => {
        th.addEventListener('click', () => updateSlideInPlace(Number(th.dataset.thumbIdx)));
      });

      // (2) Open Zoomed Lightbox with Prev/Next Navigation & Sync
      const openZoomGallery = () => {
        openGalleryLightbox(room, state.galleryIdx, (syncedIdx) => updateSlideInPlace(syncedIdx));
      };
      mainImg?.addEventListener('click', openZoomGallery);
      document.getElementById('gallery-zoom-btn')?.addEventListener('click', openZoomGallery);

      const zoomFp = () => openLightbox(room.floorplan, `${loc(room.name)} — Floor Plan`);
      document.getElementById('floorplan-preview')?.addEventListener('click', zoomFp);
      document.getElementById('zoom-floorplan-btn')?.addEventListener('click', zoomFp);

      // Sticky Panel Date Range Picker Modal
      document.getElementById('sp-date-trigger')?.addEventListener('click', () => {
        openDateRangeModal(() => refreshDateTrigger('sp-date-trigger'));
      });

      document.getElementById('sticky-reserve-btn')?.addEventListener('click', () => {
        state.draft.guests = Number(document.getElementById('sp-guests').value) || 1;
        navigate('booking', { presetRoom: room.id, step: 1 });
      });

      // Touch swipe support on main gallery
      let touchStartX = 0;
      stage?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      stage?.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) {
          updateSlideInPlace(dx < 0 ? state.galleryIdx + 1 : state.galleryIdx - 1);
        }
      }, { passive: true });
    }

    // Dining Tabs
    if (state.route === 'dining') {
      const tabPanel = document.getElementById('dining-tab-panel');
      const tabBtns = mainEl.querySelectorAll('[data-dtab]');

      const switchDiningTab = (tabName) => {
        state.diningTab = tabName;
        tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.dtab === tabName));
        tabPanel.innerHTML = renderDiningTabContent(getSavedDining());
        bindDiningFormEvent();
      };

      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => switchDiningTab(btn.dataset.dtab));
      });

      document.getElementById('jump-dining-reserve')?.addEventListener('click', () => {
        switchDiningTab('reserve');
        document.getElementById('dining-tabs-anchor')?.scrollIntoView({ behavior: 'smooth' });
      });

      bindDiningFormEvent();
    }

    // Booking Wizard
    if (state.route === 'booking') {
      if (state.bookingStep === 1) {
        const rm = document.getElementById('b-room');
        const gs = document.getElementById('b-guests');
        const nd = document.getElementById('b-nights-display');

        // Mount inline visual range calendar
        mountRangeCalendar(document.getElementById('booking-cal-mount'), () => {
          const n = calcNights(state.draft.checkin, state.draft.checkout);
          if (nd) nd.textContent = n > 0 ? formatNights(n) : '—';
        });

        document.getElementById('b-step1-next').addEventListener('click', () => {
          const err = document.getElementById('booking-error');
          const n = calcNights(state.draft.checkin, state.draft.checkout);
          const selectedRoom = getRoomById(rm.value);
          if (n <= 0) {
            err.textContent = t('booking.errDate');
            err.classList.add('show');
            return;
          }
          if (Number(gs.value) > selectedRoom.maxGuests) {
            err.textContent = `${t('booking.errGuests')} (Max ${selectedRoom.maxGuests})`;
            err.classList.add('show');
            return;
          }
          err.classList.remove('show');
          state.draft.roomId = rm.value;
          state.draft.guests = Number(gs.value);
          state.bookingStep = 2;
          render(true);
        });
      } else if (state.bookingStep === 2) {
        mainEl.querySelectorAll('.purpose-chip').forEach((chip) => {
          chip.addEventListener('click', () => {
            const val = chip.dataset.purpose;
            state.draft.purposePreset = state.draft.purposePreset === val ? '' : val;
            mainEl.querySelectorAll('.purpose-chip').forEach((c) => c.classList.toggle('active', c.dataset.purpose === state.draft.purposePreset));
          });
        });

        const collectStep2 = () => {
          state.draft.name = document.getElementById('b-name').value.trim();
          state.draft.age = document.getElementById('b-age').value.trim();
          state.draft.gender = document.getElementById('b-gender').value.trim();
          state.draft.trait = document.getElementById('b-trait').value;
          state.draft.pheromone = document.getElementById('b-pheromone').value.trim();
          state.draft.occupation = document.getElementById('b-occupation').value.trim();
          state.draft.appearance = document.getElementById('b-appearance').value.trim();
          state.draft.purposeCustom = document.getElementById('b-purpose-custom').value.trim();
          state.draft.notes = document.getElementById('b-notes').value.trim();
        };

        document.getElementById('b-step2-prev').addEventListener('click', () => {
          collectStep2();
          state.bookingStep = 1;
          render(true);
        });

        document.getElementById('b-step2-next').addEventListener('click', () => {
          collectStep2();
          const err = document.getElementById('booking-error');
          if (!state.draft.name) {
            err.textContent = t('booking.errName');
            err.classList.add('show');
            return;
          }
          err.classList.remove('show');
          state.bookingStep = 3;
          render(true);
        });
      } else if (state.bookingStep === 3) {
        document.getElementById('b-step3-edit').addEventListener('click', () => {
          state.bookingStep = 2;
          render(true);
        });

        document.getElementById('b-step3-confirm').addEventListener('click', () => {
          const existing = getSavedStay();
          const stayRecord = {
            ...state.draft,
            nights: calcNights(state.draft.checkin, state.draft.checkout),
            confirmationCode: existing?.confirmationCode || generateConfirmationCode(),
            roomNumber:
              existing && existing.roomId === state.draft.roomId
                ? existing.roomNumber
                : generateRoomNumber(state.draft.roomId)
          };
          saveStay(stayRecord);
          state.bookingStep = 4;
          render(true);
        });
      } else if (state.bookingStep === 4) {
        const stay = getSavedStay();
        const canvas = document.getElementById('booking-keycard-canvas');
        drawKeyCard(canvas, stay);
        document.getElementById('download-keycard-btn')?.addEventListener('click', () => downloadKeyCard(canvas, stay));
        document.getElementById('copy-rp-btn')?.addEventListener('click', () => {
          copyToClipboard(document.getElementById('rp-md-output').textContent);
        });
      }
    }

    // MY STAY
    if (state.route === 'mystay') {
      const stay = getSavedStay();
      if (stay) {
        const canvas = document.getElementById('mystay-keycard-canvas');
        drawKeyCard(canvas, stay);
        document.getElementById('mystay-download-card')?.addEventListener('click', () => downloadKeyCard(canvas, stay));
        document.getElementById('mystay-copy-rp')?.addEventListener('click', () => {
          copyToClipboard(document.getElementById('mystay-rp-output').textContent);
        });
        document.getElementById('mystay-edit-btn')?.addEventListener('click', () => {
          state.draft = { ...state.draft, ...stay };
          state.bookingStep = 1;
          navigate('booking');
        });
        document.getElementById('mystay-cancel-room-btn')?.addEventListener('click', () => {
          if (confirm(t('mystay.confirmCancelRoom'))) {
            localStorage.removeItem(STORAGE_KEYS.stay);
            render(true);
          }
        });
        document.getElementById('cancel-dining-btn')?.addEventListener('click', () => {
          localStorage.removeItem(STORAGE_KEYS.dining);
          render(false);
        });
        document.getElementById('mystay-reset-all-btn')?.addEventListener('click', () => {
          if (confirm(t('mystay.confirmReset'))) {
            localStorage.removeItem(STORAGE_KEYS.stay);
            localStorage.removeItem(STORAGE_KEYS.dining);
            render(true);
          }
        });
      }
    }
  }

  /* ---------- Global Chrome Listeners ---------- */
  function closeMobileDrawer() {
    drawerEl.classList.remove('open');
    drawerEl.setAttribute('aria-hidden', 'true');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = drawerEl.classList.toggle('open');
    drawerEl.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.querySelectorAll('.site-header [data-route], .mobile-drawer [data-route], .site-footer [data-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.route);
    });
  });

  document.getElementById('header-reserve-btn').addEventListener('click', () => {
    navigate('booking', { presetRoom: 'Suite', step: 1 });
  });
  document.getElementById('mobile-reserve-btn').addEventListener('click', () => {
    navigate('booking', { presetRoom: 'Suite', step: 1 });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      render(false);
    });
  });

  document.getElementById('global-modal-close').addEventListener('click', closeModal);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (!modalEl.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (state.lightboxGallery && e.key === 'ArrowLeft') {
      state.lightboxGallery.step(-1);
    } else if (state.lightboxGallery && e.key === 'ArrowRight') {
      state.lightboxGallery.step(1);
    }
  });

  const validRoutes = ['home', 'rooms', 'dining', 'people', 'booking', 'mystay'];
  function syncFromHash() {
    const h = window.location.hash.replace('#', '');
    state.route = validRoutes.includes(h) ? h : 'home';
    render(true);
  }

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();
})();
