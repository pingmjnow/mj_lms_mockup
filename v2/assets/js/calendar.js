/* DentaLearn — month view for the S11 calendar screen.
   The agenda stays in the page markup; this file renders the month grid, the
   per-day event chips and the inline event popover. No dependencies, no build
   step, and every time goes through app.js so the display timezone applies. */
(function () {
  'use strict';

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var KINDS = { live: 'Live class', lab: 'In-person lab', exam: 'Assessment', holiday: 'Holiday' };
  var VIEW_KEY = 'dl-cal-view';

  /* `inMin` events are the five the agenda also lists (minutes from page load,
     so the demo is always "this week"); `day`/`hour` events sit outside that
     14-day window so the neighbouring months are not empty. */
  var EVENTS = [
    { kind: 'live', code: 'DEN-101', inMin: 12, dur: 60, title: 'DEN-101 · Periodontal scaling demonstration', place: 'Online · Zoom', href: 'student-live.html', action: 'Join', note: 'Joining records your attendance automatically.' },
    { kind: 'live', code: 'DEN-102', inMin: 1560, dur: 60, title: 'DEN-102 · Radiology interpretation workshop', place: 'Online · Zoom', href: 'student-live.html', action: 'Details' },
    { kind: 'lab', code: 'DEN-103', inMin: 3000, dur: 120, title: 'DEN-103 · Infection control practical', place: 'Lagos teaching lab', href: 'student-live.html', action: 'Details', note: 'Bring your sterilisation log to the bench.' },
    { kind: 'exam', code: 'DEN-102', inMin: 4320, dur: 45, title: 'DEN-102 · Monthly quiz #3 closes', place: 'Online · 21 questions', href: 'student-exam.html', action: 'Open', note: 'One attempt. The timer starts when you open the quiz.' },
    { kind: 'holiday', code: 'No classes', allDay: true, inMin: 7200, title: 'Public holiday — no classes', note: 'Live sessions resume the next working day.' },

    { kind: 'live', code: 'DEN-101', day: -9, hour: 9, dur: 60, title: 'DEN-101 · Occlusion basics review', place: 'Online · Zoom' },
    { kind: 'exam', code: 'DEN-102', day: -3, hour: 14, dur: 30, title: 'DEN-102 · Formative quiz #2 closed', place: 'Online · 15 questions' },
    { kind: 'live', code: 'DEN-101', day: 16, hour: 10, dur: 90, title: 'DEN-101 · Suturing technique clinic', place: 'Online · Zoom' },
    { kind: 'lab', code: 'DEN-103', day: 19, hour: 11, dur: 120, title: 'DEN-103 · Sterilisation audit', place: 'Lagos teaching lab' },
    { kind: 'exam', code: 'DEN-102', day: 23, hour: 9, dur: 45, title: 'DEN-102 · Monthly quiz #4 opens', place: 'Online · 21 questions' },
    { kind: 'lab', code: 'DEN-101', day: 26, hour: 13, dur: 150, title: 'DEN-101 · Periodontal instrumentation lab', place: 'Lagos teaching lab' },
    { kind: 'live', code: 'DEN-102', day: 33, hour: 9, dur: 60, title: 'DEN-102 · CBCT interpretation', place: 'Online · Zoom' },
    { kind: 'exam', code: 'DEN-103', day: 40, hour: 10, dur: 120, title: 'DEN-103 · Semester 1 theory exam', place: 'Invigilated · Lagos campus' }
  ];

  function el(sel) { return document.querySelector(sel); }
  function els(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function icon(name) {
    if (window.DL && window.DL.icon) return window.DL.icon(name);
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }
  function dayKey(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function sameDay(a, b) { return dayKey(a) === dayKey(b); }
  function longDate(d) {
    return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function countLabel(n) { return n ? n + (n === 1 ? ' event' : ' events') : 'no events'; }

  var state = { view: 'agenda', cursor: new Date(), evs: [], byDay: {}, dayLabels: {} };
  var monthHost, agendaHost, weekHost, pop = null, lastFocus = null;

  /* --------------------------------------------------------------- events */

  function prepareEvents() {
    var loadTime = Date.now();
    EVENTS.forEach(function (e) {
      if (e.inMin != null) {
        e.at = new Date(loadTime + e.inMin * 60000);
      } else {
        e.at = new Date();
        e.at.setHours(e.hour || 9, 0, 0, 0);
        e.at.setDate(e.at.getDate() + (e.day || 0));
      }
    });
    EVENTS.sort(function (a, b) { return a.at - b.at; });
  }

  function indexByDay(start, todayKey) {
    state.evs = [];
    state.byDay = {};
    state.dayLabels = {};
    var i, k;
    for (i = 0; i < 42; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      k = dayKey(d);
      state.byDay[k] = [];
      state.dayLabels[k] = longDate(d);
    }
    for (i = 0; i < 42; i++) {
      var day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      state.byDay[dayKey(day)] = EVENTS.filter(function (e) { return sameDay(e.at, day); });
    }
    void todayKey;
  }

  /* ------------------------------------------------------------- rendering */

  function chipHtml(e) {
    var i = state.evs.push(e) - 1;
    /* a cell is ~130px wide, so the chip carries the time and the course code;
       the full title, place and action are one click away in the popover */
    return '<button class="cal__chip cal__chip--' + e.kind + '" type="button" data-ev="' + i + '"' +
      ' title="' + esc(e.title) + '">' +
      (e.allDay ? '' : '<time data-utc="' + e.at.toISOString() + '" data-fmt="clock">…</time>') +
      '<span class="cal__chip-t">' + esc(e.code || e.title) + '</span></button>';
  }

  function cellHtml(d, month, todayKey) {
    var k = dayKey(d);
    var evs = state.byDay[k] || [];
    var out = d.getMonth() !== month;
    var dots = evs.slice(0, 3).map(function (e) {
      return '<i class="cal__dot cal__dot--' + e.kind + '"></i>';
    }).join('');

    return '<td class="cal__cell' + (out ? ' is-out' : '') + (k === todayKey ? ' is-today' : '') + '">' +
      '<button class="cal__day" type="button" data-day="' + k + '"' +
      ' aria-label="' + esc(longDate(d)) + ', ' + countLabel(evs.length) + '">' +
      '<span class="cal__num">' + d.getDate() + '</span>' +
      (dots ? '<span class="cal__dots" aria-hidden="true">' + dots + '</span>' : '') +
      '</button>' +
      (evs.length ? '<div class="cal__evs">' + evs.map(chipHtml).join('') + '</div>' : '') +
      '</td>';
  }

  function legendHtml() {
    return ['live', 'lab', 'exam', 'holiday'].map(function (k) {
      return '<li><span class="cal__dot cal__dot--' + k + '" aria-hidden="true"></span>' + KINDS[k] + '</li>';
    }).join('');
  }

  function render() {
    if (!monthHost) return;
    var y = state.cursor.getFullYear();
    var m = state.cursor.getMonth();
    var first = new Date(y, m, 1);
    var lead = (first.getDay() + 6) % 7;                       /* Monday-first */
    var start = new Date(y, m, 1 - lead);
    var today = new Date();
    var todayKey = dayKey(today);

    indexByDay(start, todayKey);

    var html = '<div class="cal__bar">' +
      '<div class="cal__nav">' +
      '<button class="cal__btn" type="button" data-cal-nav="prev" aria-label="Previous month">' + icon('chevLeft') + '</button>' +
      '<button class="cal__btn" type="button" data-cal-nav="next" aria-label="Next month">' + icon('chevRight') + '</button>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-cal-nav="today"' +
      (y === today.getFullYear() && m === today.getMonth() ? ' disabled' : '') + '>Today</button>' +
      '</div>' +
      '<h2 class="cal__title" id="cal-month-title">' + MONTHS[m] + ' ' + y + '</h2>' +
      '<ul class="cal__legend">' + legendHtml() + '</ul>' +
      '</div>' +
      '<table class="cal__table" aria-labelledby="cal-month-title"><thead><tr>' +
      DOW.map(function (d) { return '<th scope="col">' + d + '</th>'; }).join('') +
      '</tr></thead><tbody>';

    for (var w = 0; w < 6; w++) {
      html += '<tr>';
      for (var c = 0; c < 7; c++) {
        html += cellHtml(new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + c), m, todayKey);
      }
      html += '</tr>';
    }

    monthHost.innerHTML = html + '</tbody></table>';
    applyTimes();
  }

  function applyTimes() {
    if (window.DL && window.DL.applyTimes) window.DL.applyTimes();
  }

  /* ------------------------------------------------------------- popovers */

  function evHtml(e) {
    var meta = [];
    if (e.dur) meta.push(e.dur + ' min');
    if (e.place) meta.push(e.place);

    return '<p class="evpop__eyebrow"><span class="cal__dot cal__dot--' + e.kind + '" aria-hidden="true"></span>' +
      KINDS[e.kind] + '</p>' +
      '<p class="evpop__title">' + esc(e.title) + '</p>' +
      '<p class="evpop__meta"><time data-utc="' + e.at.toISOString() + '" data-fmt="' + (e.allDay ? 'date' : 'datetime') + '">…</time></p>' +
      (meta.length ? '<p class="evpop__meta">' + esc(meta.join(' · ')) + '</p>' : '') +
      (e.note ? '<p class="evpop__note">' + esc(e.note) + '</p>' : '') +
      (e.href ? '<a class="btn btn--sm evpop__cta" href="' + e.href + '">' + esc(e.action || 'Open') + '</a>' : '');
  }

  function dayHtml(k) {
    var evs = state.byDay[k] || [];
    var body = evs.length
      ? '<ul class="evpop__list">' + evs.map(function (e) {
        return '<li class="evpop__row">' +
          '<span class="cal__dot cal__dot--' + e.kind + '" aria-hidden="true"></span>' +
          '<span class="evpop__row-main">' + (e.allDay ? '<span class="evpop__allday">All day</span>' : '<time data-utc="' + e.at.toISOString() + '" data-fmt="time">…</time>') +
          '<strong>' + esc(e.title) + '</strong></span>' +
          (e.href ? '<a class="evpop__link" href="' + e.href + '">' + esc(e.action || 'Open') + '</a>' : '') +
          '</li>';
      }).join('') + '</ul>'
      : '<p class="evpop__note">No classes, assessments or deadlines.</p>';

    return '<p class="evpop__eyebrow">' + esc(state.dayLabels[k] || '') + '</p>' + body;
  }

  function closePop() {
    if (!pop) return;
    pop.remove();
    pop = null;
    document.removeEventListener('keydown', onEsc, true);
    window.removeEventListener('scroll', closePop, true);
    window.removeEventListener('resize', closePop);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    lastFocus = null;
  }

  function onEsc(e) {
    if (e.key === 'Escape') { e.stopPropagation(); closePop(); }
  }

  function openPop(anchor, html, label) {
    closePop();
    pop = document.createElement('div');
    pop.className = 'evpop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', label);
    pop.tabIndex = -1;
    pop.innerHTML = '<button class="evpop__x" type="button" data-close-pop aria-label="Close">' + icon('x') + '</button>' + html;
    document.body.appendChild(pop);
    applyTimes();

    var r = anchor.getBoundingClientRect();
    var w = pop.offsetWidth;
    var h = pop.offsetHeight;
    var left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8);
    var top = r.bottom + 6;
    if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 6);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';

    lastFocus = anchor;
    pop.focus();
    document.addEventListener('keydown', onEsc, true);
    window.addEventListener('scroll', closePop, true);
    window.addEventListener('resize', closePop);
  }

  /* ----------------------------------------------------------------- views */

  function setView(v) {
    state.view = v;
    els('[data-cal-view]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-cal-view') === v));
    });
    if (agendaHost) agendaHost.hidden = v !== 'agenda';
    if (monthHost) monthHost.hidden = v !== 'month';
    if (weekHost) weekHost.hidden = v !== 'week';
    closePop();
    if (v === 'month') render();
    try { localStorage.setItem(VIEW_KEY, v); } catch (e) { }
  }

  function shiftMonth(delta) {
    state.cursor = new Date(state.cursor.getFullYear(), state.cursor.getMonth() + delta, 1);
    render();
  }

  function boot() {
    agendaHost = el('#cal-agenda');
    monthHost = el('#cal-month');
    weekHost = el('#cal-week');
    if (!monthHost) return;

    prepareEvents();

    els('[data-cal-view]').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.getAttribute('data-cal-view')); });
    });

    monthHost.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-cal-nav]');
      if (nav) {
        var what = nav.getAttribute('data-cal-nav');
        if (what === 'today') { state.cursor = new Date(); render(); }
        else shiftMonth(what === 'next' ? 1 : -1);
        return;
      }
      if (e.target.closest('[data-close-pop]')) { closePop(); return; }
      var chip = e.target.closest('[data-ev]');
      if (chip) {
        openPop(chip, evHtml(state.evs[parseInt(chip.getAttribute('data-ev'), 10)]), 'Event details');
        return;
      }
      var day = e.target.closest('[data-day]');
      if (day) openPop(day, dayHtml(day.getAttribute('data-day')), 'Day details');
    });

    document.addEventListener('click', function (e) {
      if (!pop) return;
      if (pop.contains(e.target)) return;
      if (e.target.closest && (e.target.closest('[data-ev]') || e.target.closest('[data-day]'))) return;
      closePop();
    });

    var saved = null;
    try { saved = localStorage.getItem(VIEW_KEY); } catch (e) { }
    setView(['week', 'month', 'agenda'].indexOf(saved) >= 0 ? saved : 'week');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
