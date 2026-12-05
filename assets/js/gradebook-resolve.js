/* DentaLearn — resolving a blocking record on the semester gradebook (S17).
   A student can be blocked by a missing final score, by attendance, or by both.
   The score is entered here; attendance can only be fixed in the register, so
   this dialog links there and asks the tutor to confirm they looked. Prototype
   only: the row updates on screen and nothing is stored. */
(function () {
  'use strict';

  var CONTINUOUS = 18.4;
  var MAX_CONTINUOUS = 40, MAX_FINAL = 60;

  function el(sel) { return document.querySelector(sel); }
  function els(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function round1(n) { return Math.round(n * 10) / 10; }

  /* 50% overall, and no component under 40% of its own maximum */
  function gradeFor(total, continuous, final) {
    if (continuous < MAX_CONTINUOUS * 0.4 || final < MAX_FINAL * 0.4) return { letter: 'F', tone: 'bad' };
    if (total >= 80) return { letter: 'A', tone: 'ok' };
    if (total >= 70) return { letter: 'B', tone: 'ok' };
    if (total >= 60) return { letter: 'C', tone: 'info' };
    if (total >= 50) return { letter: 'D', tone: 'warn' };
    return { letter: 'F', tone: 'bad' };
  }

  function badge(letter, tone) {
    var text = '<span>' + letter + '</span>';
    var iconName = tone === 'warn' ? 'alert' : tone === 'bad' ? 'xCircle' : '';
    var mark = iconName ? '<svg class="icon" aria-hidden="true"><use href="#i-' + iconName + '"></use></svg>' : '';
    return '<span class="badge badge--' + tone + '">' + mark + text + '</span>';
  }

  function mode() {
    var picked = el('input[name="rs-mode"]:checked');
    return picked ? picked.value : 'score';
  }

  function readScore() {
    var raw = el('#rs-final').value.trim();
    if (raw === '') return null;
    var n = Number(raw);
    if (!isFinite(n) || n < 0 || n > MAX_FINAL) return NaN;
    return round1(n);
  }

  function preview() {
    var out = el('#rs-preview');
    if (!out) return;
    if (mode() === 'defer') {
      out.textContent = 'No score is recorded; the student is held as deferred until the next sitting.';
      return;
    }
    var score = readScore();
    if (score === null) { out.textContent = 'Enter a score to see the new total.'; return; }
    if (isNaN(score)) { out.textContent = 'Scores must be between 0 and 60.'; return; }
    var total = round1(CONTINUOUS + score);
    var g = gradeFor(total, CONTINUOUS, score);
    out.textContent = 'New total ' + total.toFixed(1) + ' · grade ' + g.letter +
      (g.letter === 'F' ? ' (below the pass mark or under 40% in a component)' : '');
  }

  function syncFields() {
    var field = el('#rs-score-field');
    if (field) field.hidden = mode() === 'defer';
    preview();
  }

  function reset() {
    els('input[name="rs-mode"]').forEach(function (r) { r.checked = r.value === 'score'; });
    el('#rs-final').value = '';
    el('#rs-ack').checked = false;
    el('#rs-reason').value = '';
    showError('');
    syncFields();
  }

  function toast(msg) {
    if (window.DL && window.DL.toast) window.DL.toast(msg);
  }

  function showError(msg, field) {
    var box = el('#rs-err');
    if (box) { box.textContent = msg; box.hidden = !msg; }
    if (field) field.focus();
    if (msg) toast(msg);
  }

  function save() {
    var defer = mode() === 'defer';
    var score = defer ? null : readScore();
    var reason = el('#rs-reason').value.trim();

    if (!defer && score === null) { showError('Enter the final score, or choose "Defer to the next sitting"', el('#rs-final')); return; }
    if (!defer && isNaN(score)) { showError('The final score must be between 0 and 60', el('#rs-final')); return; }
    if (!el('#rs-ack').checked) { showError('Tick that you have reviewed the attendance record', el('#rs-ack')); return; }
    if (!reason) { showError('Add a reason before saving — it is stored with your name', el('#rs-reason')); return; }
    showError('');
    if (!defer && score < MAX_FINAL * 0.4) {
      // allowed, but say it out loud rather than leaving the tutor guessing
      toast('Final score is under 40% of the final exam — the student fails this component');
    }

    var total = defer ? null : round1(CONTINUOUS + score);
    var g = defer ? null : gradeFor(total, CONTINUOUS, score);

    el('#gb-final').textContent = defer ? '—' : score.toFixed(1);
    el('#gb-total').innerHTML = defer ? '—' : '<strong>' + total.toFixed(1) + '</strong>';
    // keep the cell and its fixed slot (so the column never moves): hide the button in place
    var action = el('#gb-action');
    if (action) {
      action.classList.add('is-resolved');
      var slot = action.querySelector('.col-action__inner');
      if (slot) slot.classList.add('is-resolved');
    }
    var gradeCell = el('#gb-grade .col-grade') || el('#gb-grade');
    gradeCell.innerHTML = defer
      ? '<span class="badge badge--warn"><svg class="icon" aria-hidden="true"><use href="#i-alert"></use></svg><span>Deferred</span></span>'
      : badge(g.letter, g.tone);

    var summary = defer
      ? 'Samuel Adeyemi is <strong>deferred</strong> to the next sitting — no final score is recorded.'
      : 'Samuel Adeyemi is resolved — final <strong>' + score.toFixed(1) + '</strong> of 60, total <strong>' +
        total.toFixed(1) + '</strong>, grade <strong>' + g.letter + '</strong>.';

    el('#gb-blocker').hidden = true;
    var ok = el('#gb-resolved');
    ok.hidden = false;
    el('#gb-resolved-text').innerHTML = summary + ' Reason: ' + esc(reason) +
      ' <span class="text-muted">· recorded just now by you</span>';

    var checkRow = el('#gb-check-row');
    if (checkRow) {
      var ic = checkRow.querySelector('use');
      if (ic) ic.setAttribute('href', '#i-checkCircle');
      checkRow.querySelector('svg').style.color = 'var(--ok)';
      el('#gb-check-text').textContent = defer ? '1 record resolved as deferred' : '1 record resolved';
    }

    var warn = el('#sr-warn');
    if (warn) {
      warn.className = 'note note--ok';
      var wu = warn.querySelector('use');
      if (wu) wu.setAttribute('href', '#i-checkCircle');
      el('#sr-warn-text').innerHTML = defer
        ? 'No blocking issues. Samuel Adeyemi is submitted as <strong>deferred</strong>, with your reason attached.'
        : 'No blocking issues. Every student has a total and a grade.';
    }

    if (window.DL && window.DL.closeModal) window.DL.closeModal('#resolve-modal');
    toast(defer ? 'Record deferred — prototype, nothing stored' : 'Score entered — prototype, nothing stored');
    reset();
  }

  function boot() {
    if (!el('#resolve-modal')) return;
    els('input[name="rs-mode"]').forEach(function (r) { r.addEventListener('change', syncFields); });
    var score = el('#rs-final');
    if (score) score.addEventListener('input', function () { showError(''); preview(); });
    var reasonField = el('#rs-reason');
    if (reasonField) reasonField.addEventListener('input', function () { showError(''); });
    var saveBtn = el('#rs-save');
    if (saveBtn) saveBtn.addEventListener('click', save);
    els('[data-resolve-open]').forEach(function (b) { b.addEventListener('click', reset); });
    syncFields();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
