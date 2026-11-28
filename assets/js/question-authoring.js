/* DentaLearn — question authoring form for the exam builder (S15).
   Switches the fields to match the chosen question type and appends the new
   question to the builder list. Prototype only: nothing is persisted. */
(function () {
  'use strict';

  /* which field groups each type needs */
  var PANELS = {
    single: ['options'],
    multi: ['multi'],
    order: ['order'],
    figure: ['figure', 'options'],
    video: ['video', 'options']
  };
  var KEYS = 'ABCDEF';

  var LABEL = {
    single: 'Single choice',
    multi: 'Select all that apply',
    order: 'Put in order',
    figure: 'Identify the image',
    video: 'Watch the clip'
  };

  function el(sel, root) { return (root || document).querySelector(sel); }
  function els(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function currentType() {
    var picked = el('input[name="q-type"]:checked');
    return picked ? picked.value : 'single';
  }

  function showPanels(type) {
    var on = PANELS[type] || [];
    els('[data-qpanel]').forEach(function (p) {
      p.hidden = on.indexOf(p.getAttribute('data-qpanel')) === -1;
    });
    var hint = el('[data-opts-hint]');
    if (hint && type !== 'multi') hint.textContent = 'Mark the single correct answer.';
    els('.qpick').forEach(function (card) {
      var input = el('input[name="q-type"]', card);
      card.classList.toggle('is-on', !!(input && input.checked));
    });
  }

  function addRow(kind) {
    var wrap = el('[data-opts="' + kind + '"]');
    if (!wrap || wrap.children.length >= 6) return;
    var n = wrap.children.length;
    var row = document.createElement('div');
    row.className = 'qopt';
    if (kind === 'order') {
      row.innerHTML = '<span class="qopt__key">' + (n + 1) + '</span>' +
        '<input class="input" placeholder="Step ' + (n + 1) + '">';
    } else {
      var box = kind === 'multi'
        ? '<input type="checkbox" name="q-correct-multi" value="' + n + '"'
        : '<input type="radio" name="q-correct" value="' + n + '"';
      row.innerHTML = box + ' aria-label="Option ' + KEYS[n] + ' is correct">' +
        '<span class="qopt__key">' + KEYS[n] + '</span>' +
        '<input class="input" placeholder="Option ' + KEYS[n] + '">';
    }
    wrap.appendChild(row);
  }

  /* returns only the rows the teacher actually filled in */
  function readRows(kind) {
    var wrap = el('[data-opts="' + kind + '"]');
    var out = [];
    els('.qopt', wrap).forEach(function (row, i) {
      var text = el('input.input', row).value.trim();
      if (!text) return;
      var correct = false;
      if (kind === 'order') correct = true;
      else {
        var box = el(kind === 'multi' ? 'input[type="checkbox"]' : 'input[type="radio"]', row);
        correct = !!(box && box.checked);
      }
      out.push({ key: kind === 'order' ? String(i + 1) : KEYS[i], text: text, correct: correct });
    });
    return out;
  }

  function marks(n) { return n + ' mark' + (n === 1 ? '' : 's'); }

  function resetForm() {
    el('#q-prompt').value = '';
    el('#q-figure-caption').value = '';
    el('#q-video-caption').value = '';
    els('[data-opts="single"] input.input, [data-opts="multi"] input.input').forEach(function (i) { i.value = ''; });
    els('[data-opts="order"] input.input').forEach(function (i, n) { i.value = ''; i.placeholder = 'Step ' + (n + 1); });
    var first = el('input[name="q-type"][value="single"]');
    if (first) first.checked = true;
    var radio = el('input[name="q-correct"]');
    if (radio) radio.checked = true;
    els('input[name="q-correct-multi"]').forEach(function (b) { b.checked = false; });
    el('#q-marks').value = '1';
    showPanels('single');
  }

  function save() {
    var type = currentType();
    var prompt = el('#q-prompt').value.trim();
    var markCount = Number(el('#q-marks').value);
    var list = el('#q-list');
    var summary;

    if (!prompt) { el('#q-prompt').focus(); window.DL.toast('Add the question text first'); return; }

    if (type === 'order') {
      var steps = readRows('order');
      if (steps.length < 2) { window.DL.toast('A reorder question needs at least two steps'); return; }
      summary = LABEL.order + ' · ' + marks(markCount) + ' · ' + steps.length + ' steps · ' +
        steps.map(function (s) { return esc(s.text); }).join(' → ');
    } else {
      var rows = readRows(type === 'multi' ? 'multi' : 'single');
      var correct = rows.filter(function (r) { return r.correct; });
      if (rows.length < 2) { window.DL.toast('Add at least two options'); return; }
      if (!correct.length) { window.DL.toast(type === 'multi' ? 'Tick at least one correct option' : 'Mark the correct option'); return; }

      var head = LABEL[type] + ' · ' + marks(markCount) + ' · ';
      if (type === 'figure') head += esc(el('#q-figure').value) + ' · ';
      if (type === 'video') head += esc(el('#q-video').value) + ' · ';
      summary = head + rows.length + ' options · correct answer' +
        (correct.length > 1 ? 's ' : ' ') + correct.map(function (r) { return r.key; }).join(', ');
    }

    var n = list.children.length + 1;
    var row = document.createElement('div');
    row.className = 'q-row card card--tight';
    row.innerHTML =
      '<div class="row row--between"><strong>Question ' + n + '</strong>' +
      '<span class="badge badge--ok">' + window.DL.icon('checkCircle') + '<span>Saved</span></span></div>' +
      '<p class="text-sm text-muted mb-0" style="margin-top:6px">' + summary + '</p>' +
      '<p class="text-sm mb-0" style="margin-top:4px">' + esc(prompt) + '</p>';
    list.appendChild(row);

    var sum = el('#q-summary');
    if (sum) {
      var m = /(\d+) questions · (\d+) marks/.exec(sum.textContent);
      if (m) sum.textContent = (Number(m[1]) + 1) + ' questions · ' + (Number(m[2]) + markCount) + ' marks';
    }

    window.DL.closeModal('#q-modal');
    window.DL.toast('Question ' + n + ' added (prototype — nothing is stored)');
    resetForm();
  }

  function boot() {
    var modal = el('#q-modal');
    if (!modal) return;

    els('input[name="q-type"]').forEach(function (r) {
      r.addEventListener('change', function () { showPanels(currentType()); });
    });
    els('[data-add-opt]').forEach(function (b) {
      b.addEventListener('click', function () { addRow(b.getAttribute('data-add-opt')); });
    });
    var addBtn = el('#add-question');
    if (addBtn) addBtn.addEventListener('click', resetForm);
    var saveBtn = el('#q-save');
    if (saveBtn) saveBtn.addEventListener('click', save);

    showPanels(currentType());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
