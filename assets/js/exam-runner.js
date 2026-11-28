/* ==========================================================================
   DentaLearn — exam runner
   Renders the 24-question quiz: single choice, select-all, ordering, static
   image-identification items and interactive anatomy images with real
   clickable regions.
   Depends on window.DL (app.js), window.EXAM_QUESTIONS (exam-data.js) and
   window.EXAM_FIGURES / EXAM_TOOTH_NAMES / EXAM_REGION_LABELS (exam-figures.js).
   ========================================================================== */
(function () {
  'use strict';

  var NAMES = window.EXAM_TOOTH_NAMES || {};
  var LABELS = window.EXAM_REGION_LABELS || {};

  var TYPE_LABEL = {
    single: 'Single choice',
    multi: 'Select all that apply',
    order: 'Put in order',
    figure: 'Identify the image',
    video: 'Watch the clip',
    image: 'Click the image'
  };

  var Q = window.EXAM_QUESTIONS || [];
  var state = { i: 0, answers: {}, flags: {}, touched: {}, submitted: false };
  var saveTimer = null;
  var tickTimer = null;
  var remaining = 45 * 60;
  var tabSwitches = 0, tabLimit = 3;

  function icon(n) { return window.DL ? window.DL.icon(n) : ''; }
  function byId(id) { return document.getElementById(id); }

  function regionLabel(key) {
    if (!key) return '';
    if (key.charAt(0) === 't' && NAMES[key.slice(1)]) return 'tooth #' + key.slice(1) + ' — ' + NAMES[key.slice(1)];
    return LABELS[key] || key;
  }

  /* ------------------------------------------------------------- helpers */

  function isAnswered(idx) {
    var q = Q[idx], a = state.answers[idx];
    if (!q) return false;
    if (q.type === 'multi') return Array.isArray(a) && a.length > 0;
    if (q.type === 'order') return state.touched[idx] === true;
    return typeof a === 'string' && a.length > 0;
  }

  function answeredCount() {
    var n = 0;
    for (var i = 0; i < Q.length; i++) if (isAnswered(i)) n++;
    return n;
  }

  function markSaving() {
    var bar = byId('save-status'), txt = byId('save-text');
    if (!bar) return;
    bar.classList.add('is-saving');
    if (txt) txt.textContent = 'Saving to server…';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      bar.classList.remove('is-saving');
      if (txt) txt.textContent = 'All answers saved on server';
    }, 900);
  }

  function changed() {
    markSaving();
    paintPalette();
    var c = byId('saved-count');
    if (c) c.textContent = answeredCount() + ' / ' + Q.length + ' saved';
  }

  /* -------------------------------------------------------------- render */

  function renderSingle(q) {
    var picked = state.answers[state.i];
    return '<ul class="options" role="radiogroup" aria-label="Answer options">' +
      q.options.map(function (o) {
        return '<li><label class="option"><input type="radio" name="opt" value="' + o.k + '"' +
          (picked === o.k ? ' checked' : '') + '>' +
          '<span class="option__key">' + o.k + '</span><span>' + o.t + '</span></label></li>';
      }).join('') + '</ul>';
  }

  function renderMulti(q) {
    var picked = state.answers[state.i] || [];
    return '<p class="qhint">More than one answer may be correct.</p>' +
      '<ul class="options">' +
      q.options.map(function (o) {
        return '<li><label class="option"><input type="checkbox" name="optm" value="' + o.k + '"' +
          (picked.indexOf(o.k) > -1 ? ' checked' : '') + '>' +
          '<span class="option__key">' + o.k + '</span><span>' + o.t + '</span></label></li>';
      }).join('') + '</ul>';
  }

  function renderOrder(q) {
    var cur = state.answers[state.i] || q.items.map(function (it) { return it.id; });
    var map = {};
    q.items.forEach(function (it) { map[it.id] = it.t; });
    return '<p class="qhint">Use the arrows to move each step into place. Your order is saved as you go.</p>' +
      '<ol class="order-list" id="order-list">' +
      cur.map(function (id, i) {
        return '<li class="order-item" data-id="' + id + '">' +
          '<span class="order-item__pos" aria-hidden="true">' + (i + 1) + '</span>' +
          '<span class="order-item__text">' + map[id] + '</span>' +
          '<span class="order-item__btns">' +
          '<button type="button" data-move="up" data-idx="' + i + '" aria-label="Move ' + map[id] + ' up"' +
          (i === 0 ? ' disabled' : '') + '>' + icon('chevUp') + '</button>' +
          '<button type="button" data-move="down" data-idx="' + i + '" aria-label="Move ' + map[id] + ' down"' +
          (i === cur.length - 1 ? ' disabled' : '') + '>' + icon('chevDown') + '</button>' +
          '</span></li>';
      }).join('') + '</ol>';
  }

  function renderImage(q) {
    var fig = window.EXAM_FIGURES && window.EXAM_FIGURES[q.figure];
    var svg = fig ? fig() : '<p class="text-muted">Figure unavailable.</p>';
    return '<p class="qhint">Tap the structure that answers the question.</p>' +
      '<div class="figure">' + svg + '</div>' +
      '<p class="figure__caption" id="fig-caption">Nothing selected yet.</p>';
  }

  function renderFigure(q) {
    var fig = window.EXAM_FIGURES && window.EXAM_FIGURES[q.figure];
    var svg = fig ? fig() : '<p class="text-muted">Figure unavailable.</p>';
    return '<p class="qhint">Study the image, then choose the best answer.</p>' +
      '<div class="figure figure--static">' + svg +
      (q.caption ? '<p class="figure__label">' + q.caption + '</p>' : '') + '</div>' +
      renderSingle(q);
  }

  function renderVideo(q) {
    return '<p class="qhint">Watch the clip, then choose the best answer.</p>' +
      '<figure class="qvideo">' +
      '<video controls playsinline preload="metadata" poster="' + q.poster + '" ' +
      'width="640" height="360" aria-label="Probing depth demonstration clip">' +
      '<source src="' + q.video + '" type="video/mp4">' +
      'Your browser cannot play this clip.' +
      '</video>' +
      '<button class="qplayer__play" type="button" data-play>' + icon('play') + ' Play the clip</button>' +
      (q.caption ? '<figcaption class="figure__label">' + q.caption + '</figcaption>' : '') +
      '</figure>' + renderSingle(q);
  }

  function syncFigure() {
    var q = Q[state.i];
    if (!q || q.type !== 'image') return;
    var sel = state.answers[state.i];
    var stage = byId('q-stage');
    Array.prototype.forEach.call(stage.querySelectorAll('[data-region]'), function (g) {
      g.classList.toggle('is-selected', g.getAttribute('data-region') === sel);
      g.setAttribute('aria-pressed', String(g.getAttribute('data-region') === sel));
    });
    var cap = byId('fig-caption');
    if (cap) cap.textContent = sel ? 'Selected: ' + regionLabel(sel) : 'Nothing selected yet.';
  }

  function render() {
    var q = Q[state.i];
    var stage = byId('q-stage');
    if (!q || !stage) return;
    var n = state.i + 1;
    var body = q.type === 'single' ? renderSingle(q)
      : q.type === 'multi' ? renderMulti(q)
          : q.type === 'order' ? renderOrder(q)
            : q.type === 'figure' ? renderFigure(q)
              : q.type === 'video' ? renderVideo(q)
                : renderImage(q);

    stage.innerHTML =
      '<div class="qcard">' +
      '<div class="qcard__meta">' +
      '<span class="chip"><strong>Question ' + n + ' of ' + Q.length + '</strong> · ' +
      q.marks + ' mark' + (q.marks > 1 ? 's' : '') + ' · ' + q.topic + '</span>' +
      '<span class="row" style="gap:8px">' +
      (q.type === 'image' ? '<span class="qtype qtype--advanced">Advanced · Phase 2</span>' : '') +
      '<span class="qtype">' + TYPE_LABEL[q.type] + '</span>' +
      '<button class="btn btn--ghost btn--sm" id="flag-btn" type="button" aria-pressed="' +
      (!!state.flags[state.i]) + '">' + icon('flag') + ' ' +
      (state.flags[state.i] ? 'Flagged' : 'Flag') + '</button>' +
      '</span></div>' +
      '<p class="qcard__prompt">' + q.prompt + '</p>' + body +
      '<div class="savebar" id="save-status" aria-live="polite">' + icon('checkCircle') +
      '<span id="save-text">All answers saved on server</span></div>' +
      '</div>';

    syncFigure();
    paintPalette();
    paintFoot();
  }

  /* Previous is meaningless on question 1 and Next on the last one, so both
     reflect their own state instead of silently doing nothing. */
  function paintFoot() {
    var prev = byId('prev-btn'), next = byId('next-btn');
    var first = state.i === 0, last = state.i === Q.length - 1;
    if (prev) {
      prev.disabled = first;
      prev.title = first ? 'This is the first question' : 'Previous question';
    }
    if (next) {
      next.disabled = last;
      next.title = last ? 'This is the last question — submit the quiz' : 'Next question';
    }
  }

  /* ------------------------------------------------------------- palette */

  function buildPalette() {
    var grid = byId('palette-grid');
    if (!grid || grid.children.length) return;
    var html = '';
    for (var i = 0; i < Q.length; i++) {
      html += '<button class="palette__btn" type="button" data-q="' + i + '" aria-label="Question ' +
        (i + 1) + '">' + (i + 1) + '</button>';
    }
    grid.innerHTML = html;
  }

  function paintPalette() {
    var grid = byId('palette-grid');
    if (!grid) return;
    Array.prototype.forEach.call(grid.children, function (b) {
      var i = parseInt(b.getAttribute('data-q'), 10);
      b.classList.toggle('is-answered', isAnswered(i));
      b.classList.toggle('is-flagged', !!state.flags[i]);
      b.classList.toggle('is-current', i === state.i);
      b.setAttribute('aria-label', 'Question ' + (i + 1) +
        (isAnswered(i) ? ', answered' : ', not answered') + (state.flags[i] ? ', flagged' : ''));
    });
    var c = byId('saved-count');
    if (c) c.textContent = answeredCount() + ' / ' + Q.length + ' saved';
  }

  /* -------------------------------------------------------------- events */

  function pickRegion(g) {
    state.answers[state.i] = g.getAttribute('data-region');
    var stage = byId('q-stage');
    Array.prototype.forEach.call(stage.querySelectorAll('[data-region]'), function (x) {
      x.classList.remove('is-selected');
      x.setAttribute('aria-pressed', 'false');
    });
    g.classList.add('is-selected');
    g.setAttribute('aria-pressed', 'true');
    var cap = byId('fig-caption');
    if (cap) cap.textContent = 'Selected: ' + regionLabel(g.getAttribute('data-region'));
    changed();
  }

  function bindStage(stage) {
    stage.addEventListener('change', function (e) {
      var t = e.target;
      if (t.name === 'opt') {
        state.answers[state.i] = t.value;
        changed();
      } else if (t.name === 'optm') {
        var arr = state.answers[state.i] || [];
        var idx = arr.indexOf(t.value);
        if (t.checked && idx === -1) arr.push(t.value);
        if (!t.checked && idx > -1) arr.splice(idx, 1);
        arr.sort();
        state.answers[state.i] = arr;
        changed();
      }
    });

    stage.addEventListener('click', function (e) {
      var playBtn = e.target.closest('[data-play]');
      if (playBtn) {
        var vid = playBtn.parentNode.querySelector('video');
        if (vid) { vid.play(); playBtn.hidden = true; }
        return;
      }
      var reg = e.target.closest('[data-region]');
      if (reg) { pickRegion(reg); return; }

      var mv = e.target.closest('[data-move]');
      if (mv) {
        var dir = mv.getAttribute('data-move');
        var from = parseInt(mv.getAttribute('data-idx'), 10);
        var cur = state.answers[state.i] || Q[state.i].items.map(function (it) { return it.id; });
        var to = dir === 'up' ? from - 1 : from + 1;
        if (to < 0 || to >= cur.length) return;
        var tmp = cur[from]; cur[from] = cur[to]; cur[to] = tmp;
        state.answers[state.i] = cur;
        state.touched[state.i] = true;
        render();
        changed();
        var btns = stage.querySelectorAll('[data-move]');
        if (btns[0]) btns[0].focus();
        return;
      }

      if (e.target.closest('#flag-btn')) {
        state.flags[state.i] = !state.flags[state.i];
        render();
        window.DL.toast(state.flags[state.i]
          ? 'Question ' + (state.i + 1) + ' flagged for review'
          : 'Flag removed from question ' + (state.i + 1));
      }
    });

    // keyboard activation for SVG regions
    stage.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
      var reg = e.target.closest && e.target.closest('[data-region]');
      if (!reg) return;
      e.preventDefault();
      pickRegion(reg);
    });
  }

  function go(delta) {
    var next = state.i + delta;
    if (next < 0 || next >= Q.length) return;
    state.i = next;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------------------------------------------------------- timer */

  function paintTimer() {
    var el = byId('exam-timer');
    if (!el) return;
    var m = Math.floor(remaining / 60), s = remaining % 60;
    el.textContent = (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
    el.classList.toggle('is-low', remaining <= 300);
    if (remaining <= 0) {
      el.textContent = 'Time up';
      clearInterval(tickTimer);
    }
  }

  /* --------------------------------------------------------------- submit */

  function showSubmitted() {
    state.submitted = true;
    clearInterval(tickTimer);
    var stage = byId('q-stage');
    var foot = document.querySelector('.exam-foot');
    var pal = byId('palette');
    if (foot) foot.hidden = true;
    if (pal) pal.hidden = true;
    stage.innerHTML =
      '<div class="card" style="text-align:center;padding:40px 22px">' +
      '<span class="rail-brand__mark" style="margin:0 auto 16px;width:52px;height:52px">' + icon('checkCircle') + '</span>' +
      '<h2 style="margin-bottom:6px">Answers submitted</h2>' +
      '<p class="text-muted" style="margin-bottom:4px">You answered <strong>' + answeredCount() +
      ' of ' + Q.length + '</strong> questions. This attempt is now closed.</p>' +
      '<p class="text-muted text-sm">In the live system your answers are graded on the server the moment you submit, ' +
      'and the score is not released to you until the Ministry signs off the semester.</p>' +
      '<div class="btn-row" style="justify-content:center;margin-top:18px">' +
      '<a class="btn" href="student-results.html">Back to results</a>' +
      '<a class="btn btn--ghost" href="student-dashboard.html">Student dashboard</a>' +
      '</div></div>';
    window.DL.toast('Exam submitted (prototype — nothing was graded)');
  }

  /* ----------------------------------------------------------------- init */

  function init() {
    if (!Q.length) { window.DL.toast('Question bank not loaded', 'bad'); return; }

    buildPalette();
    bindStage(byId('q-stage'));
    render();

    var prev = byId('prev-btn'), next = byId('next-btn');
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });

    var grid = byId('palette-grid');
    if (grid) grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-q]');
      if (!b) return;
      state.i = parseInt(b.getAttribute('data-q'), 10);
      render();
      var pal = byId('palette');
      if (pal) pal.classList.remove('is-open');
    });

    var sheetBtn = byId('palette-toggle');
    var pal = byId('palette');
    if (sheetBtn && pal) sheetBtn.addEventListener('click', function () {
      // below 600px the palette is a bottom sheet; above that it sits in the rail
      // and the button just brings it into view
      if (window.matchMedia('(min-width: 601px)').matches) {
        pal.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      var open = pal.classList.toggle('is-open');
      sheetBtn.setAttribute('aria-expanded', String(open));
    });

    paintTimer();
    tickTimer = setInterval(function () { remaining = Math.max(0, remaining - 1); paintTimer(); }, 1000);

    var sim = byId('sim-tab');
    if (sim) sim.addEventListener('click', function () {
      tabSwitches++;
      var badge = byId('tab-count');
      if (badge) badge.innerHTML = icon('alert') + '<span>Tab switches: ' + tabSwitches + '/' + tabLimit + '</span>';
      if (tabSwitches >= tabLimit) {
        window.DL.openModal('#submit-modal');
        window.DL.toast('Tab-switch limit reached — submission required', 'warn');
      } else {
        window.DL.toast('Tab switch recorded (' + tabSwitches + '/' + tabLimit + ')', 'warn');
      }
    });

    var submit = byId('submit-btn');
    if (submit) submit.addEventListener('click', function () {
      var n = byId('submit-answered');
      var un = byId('submit-unanswered');
      if (n) n.textContent = answeredCount();
      if (un) un.textContent = Q.length - answeredCount();
      window.DL.openModal('#submit-modal');
    });
    var confirm = byId('confirm-submit');
    if (confirm) confirm.addEventListener('click', function () {
      window.DL.closeModal('#submit-modal');
      showSubmitted();
    });
  }

  window.DLExam = { init: init };
})();
