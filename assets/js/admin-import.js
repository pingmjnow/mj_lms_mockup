/* DentaLearn — bulk import of students on S19.
   Browse (or drop) an Excel/CSV file, parse it, preview every row with its
   verdict, then import the valid ones. Playable end to end with a real CSV:
   the template in assets/data is a working example. Prototype only — nothing
   is uploaded and no account is created. */
(function () {
  'use strict';

  var INTAKES = ['2026/2027', '2027/2028'];
  var ID_RE = /^DEN\/\d{2}\/\d{2,3}$/i;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var COLUMNS = {
    name: ['full name', 'fullname', 'name', 'student name'],
    id: ['student id', 'studentid', 'id', 'matric', 'matric no', 'matric no.', 'matriculation number'],
    email: ['email', 'email address', 'e-mail'],
    batch: ['batch', 'cohort', 'intake']
  };

  /* what an .xlsx shows in this prototype: we cannot read Excel in the browser,
     so the first worksheet is represented by a fixed sample */
  var SAMPLE = [
    { name: 'Amina Okafor', id: 'DEN/26/14', email: 'amina.okafor@student.example.edu', batch: '2026/2027' },
    { name: 'Chinedu Eze', id: 'DEN/26/08', email: 'chinedu.eze@student.example.edu', batch: '2026/2027' },
    { name: 'Fatima Bello', id: '', email: 'fatima.bello@student.example.edu', batch: '2026/2027' },
    { name: 'Samuel Adeyemi', id: 'DEN/26/03', email: 'samuel.adeyemi@student.example.edu', batch: '2026/2027' },
    { name: 'Ngozi Eze', id: 'DEN/26/17', email: 'ngozi.eze@student.example.edu', batch: '2025/2026' },
    { name: 'Tunde Bakare', id: 'DEN/26/22', email: 'tunde.bakare@student.example.edu', batch: '2026/2027' }
  ];

  function el(sel) { return document.querySelector(sel); }
  function els(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* header cells arrive as 'Full Name', 'full_name', 'student-id' or with a BOM */
  function key(s) {
    return String(s || '').replace(/^\uFEFF/, '').trim().toLowerCase()
      .replace(/[_-]+/g, ' ').replace(/\s+/g, ' ');
  }

  var rows = [];          // validated rows for the current file
  var fileName = '';

  function parseCsv(text) {
    var out = [], row = [], cell = '', quoted = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (quoted) {
        if (ch === '"') {
          if (text[i + 1] === '"') { cell += '"'; i++; } else { quoted = false; }
        } else { cell += ch; }
      } else if (ch === '"') {
        quoted = true;
      } else if (ch === ',') {
        row.push(cell); cell = '';
      } else if (ch === '\n') {
        row.push(cell); out.push(row); row = []; cell = '';
      } else if (ch !== '\r') {
        cell += ch;
      }
    }
    if (cell !== '' || row.length) { row.push(cell); out.push(row); }
    return out.filter(function (r) { return r.some(function (c) { return String(c).trim() !== ''; }); });
  }

  function columnsFrom(header) {
    var map = {};
    header.forEach(function (h, i) {
      var k = key(h);
      Object.keys(COLUMNS).forEach(function (field) {
        if (COLUMNS[field].indexOf(k) !== -1 && map[field] === undefined) map[field] = i;
      });
    });
    return map;
  }

  function validate(list, map) {
    var seen = {};
    return list.map(function (cells, i) {
      var get = function (field) { return map[field] === undefined ? '' : String(cells[map[field]] || '').trim(); };
      var row = { line: i + 2, name: get('name'), id: get('id'), email: get('email'), batch: get('batch'), ok: true, why: '' };
      if (!row.name) { row.ok = false; row.why = 'name is required'; }
      else if (!row.id) { row.ok = false; row.why = 'student ID is required'; }
      else if (!ID_RE.test(row.id)) { row.ok = false; row.why = 'student ID should look like DEN/26/14'; }
      else if (!row.email) { row.ok = false; row.why = 'email is required'; }
      else if (!EMAIL_RE.test(row.email)) { row.ok = false; row.why = 'email is not valid'; }
      else if (INTAKES.indexOf(row.batch) === -1) {
        row.ok = false;
        row.why = row.batch ? 'unknown batch "' + row.batch + '"' : 'batch is required';
      } else if (seen[row.email.toLowerCase()]) {
        row.ok = false; row.why = 'same email as line ' + seen[row.email.toLowerCase()];
      }
      if (row.ok) seen[row.email.toLowerCase()] = row.line;
      return row;
    });
  }

  function render() {
    var body = el('#import-tbody');
    if (!body) return;
    body.innerHTML = rows.map(function (r) {
      var state = r.ok
        ? '<span class="badge badge--ok"><svg class="icon" aria-hidden="true"><use href="#i-checkCircle"></use></svg><span>Ready</span></span>'
        : '<span class="badge badge--bad"><svg class="icon" aria-hidden="true"><use href="#i-xCircle"></use></svg><span>Skip</span></span>';
      var why = r.ok ? '' : '<span class="import-why">' + esc(r.why) + '</span>';
      return '<tr>' +
        '<td data-label="Row" class="num">' + r.line + '</td>' +
        '<td data-label="Name">' + (r.name ? esc(r.name) : '<span class="text-muted">—</span>') + '</td>' +
        '<td data-label="Student ID" class="mono">' + (r.id ? esc(r.id) : '<span class="text-muted">missing</span>') + '</td>' +
        '<td data-label="Email">' + (r.email ? esc(r.email) : '<span class="text-muted">missing</span>') + '</td>' +
        '<td data-label="Batch">' + (r.batch ? esc(r.batch) : '<span class="text-muted">missing</span>') + '</td>' +
        '<td data-label="Status">' + state + why + '</td>' +
        '</tr>';
    }).join('');

    var ready = rows.filter(function (r) { return r.ok; }).length;
    var skipped = rows.length - ready;
    var sum = el('#import-summary');
    if (sum) {
      sum.innerHTML = rows.length + ' row' + (rows.length === 1 ? '' : 's') + ' read · ' +
        '<strong>' + ready + ' ready</strong>' +
        (skipped ? ' · <strong>' + skipped + ' will be skipped</strong>' : ' · nothing to fix');
    }
    var run = el('#import-run');
    if (run) {
      run.disabled = ready === 0;
      run.textContent = ready ? 'Import ' + ready + ' student' + (ready === 1 ? '' : 's') : 'Nothing to import';
    }
    var foot = el('#import-foot');
    if (foot) {
      foot.textContent = skipped
        ? 'Valid rows are imported even when a row fails, so one typo does not block the whole batch. Fix the skipped rows and import those separately.'
        : 'Every row passed validation. Importing creates the accounts and emails each student a temporary password.';
    }
    el('#import-file-name').textContent = fileName;
    el('#import-preview').hidden = false;
    el('#import-drop').hidden = true;
    el('#import-done').hidden = true;
  }

  function readCsv(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var table = parseCsv(String(reader.result || '').replace(/^\uFEFF/, ''));
      if (table.length < 2) { window.DL.toast('That file has no data rows'); return; }
      var map = columnsFrom(table[0]);
      var missing = ['name', 'id', 'email', 'batch'].filter(function (f) { return map[f] === undefined; });
      if (missing.length) { window.DL.toast('Missing column' + (missing.length > 1 ? 's' : '') + ': ' + missing.join(', ')); return; }
      rows = validate(table.slice(1), map);
      render();
    };
    reader.readAsText(file);
  }

  function readExcel(file) {
    // no client-side xlsx parser in this prototype: show the sample sheet
    rows = validate(SAMPLE.map(function (r) { return [r.name, r.id, r.email, r.batch]; }), { name: 0, id: 1, email: 2, batch: 3 });
    render();
    window.DL.toast('Excel is parsed server-side in the live system — this is a sample sheet');
  }

  function accept(file) {
    if (!file) return;
    fileName = file.name;
    if (/\.(xlsx|xls)$/i.test(file.name)) readExcel(file);
    else readCsv(file);
  }

  function reset() {
    rows = [];
    fileName = '';
    var input = el('#import-file');
    if (input) input.value = '';
    el('#import-preview').hidden = true;
    el('#import-drop').hidden = false;
    el('#import-done').hidden = true;
    el('#import-tbody').innerHTML = '';
  }

  function boot() {
    var input = el('#import-file');
    if (!input) return;

    input.addEventListener('change', function () { accept(input.files && input.files[0]); });

    var drop = el('#import-drop');
    if (drop) {
      drop.addEventListener('click', function (e) {
        if (e.target.closest('label, input')) return;
        input.click();
      });
      ['dragenter', 'dragover'].forEach(function (type) {
        drop.addEventListener(type, function (e) { e.preventDefault(); drop.classList.add('is-over'); });
      });
      ['dragleave', 'drop'].forEach(function (type) {
        drop.addEventListener(type, function (e) { e.preventDefault(); drop.classList.remove('is-over'); });
      });
      drop.addEventListener('drop', function (e) {
        var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        accept(file);
      });
    }

    var resetBtn = el('#import-reset');
    if (resetBtn) resetBtn.addEventListener('click', reset);

    var run = el('#import-run');
    if (run) run.addEventListener('click', function () {
      var ready = rows.filter(function (r) { return r.ok; }).length;
      var skipped = rows.length - ready;
      run.disabled = true;
      run.textContent = 'Importing…';
      setTimeout(function () {
        var done = el('#import-done');
        el('#import-done-text').innerHTML = '<strong>' + ready + ' student' + (ready === 1 ? '' : 's') + ' imported</strong>' +
          (skipped ? ' · ' + skipped + ' row' + (skipped === 1 ? '' : 's') + ' skipped' : '') +
          ' — welcome emails are queued (prototype: nothing is stored or sent).';
        done.hidden = false;
        el('#import-preview').hidden = true;
        el('#import-drop').hidden = false;
        var back = el('#import-file');
        if (back) back.value = '';
        window.DL.toast(ready + ' student' + (ready === 1 ? '' : 's') + ' imported (prototype)');
      }, 700);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
