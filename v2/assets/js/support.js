/* Support & operations — service health charts.
   Plain SVG, no libraries, no network requests. Data is illustrative. */
(function () {
  'use strict';

  var SERVICES = [
    {
      id: 'app', name: 'Application', title: 'Application response time', unit: 'ms',
      caption: 'Lower is better · alarm above 300 ms', decimals: 0,
      values: [210, 200, 195, 240, 230, 260, 245, 220, 205, 230, 240, 238],
      note: 'Response time stayed between 195 and 260 ms. The busiest hour was just after 14:00 GMT.'
    },
    {
      id: 'db', name: 'Database', title: 'Database query time', unit: 'ms',
      caption: 'Lower is better · alarm above 120 ms', decimals: 0,
      values: [16, 18, 17, 22, 20, 19, 24, 21, 18, 19, 20, 18],
      note: 'Queries stayed between 16 and 24 ms. No slow query was recorded.'
    },
    {
      id: 'storage', name: 'Storage', title: 'Storage used', unit: 'GB',
      caption: 'Out of 100 GB · alarm above 80 GB', decimals: 1,
      values: [17.2, 17.4, 17.5, 17.6, 17.8, 17.9, 18.0, 18.0, 18.1, 18.1, 18.2, 18.2],
      note: 'Storage grew from 17.2 to 18.2 GB. Most of the growth is class recordings and materials.'
    },
    {
      id: 'cdn', name: 'CDN / edge', title: 'Cache hit rate', unit: '%',
      caption: 'Higher is better · alarm below 80%', decimals: 0,
      values: [88, 90, 91, 93, 94, 92, 94, 95, 94, 93, 94, 94],
      note: 'Cache hit rate stayed above 88%, so most files never reach the application server.'
    },
    {
      id: 'email', name: 'Email', title: 'Email delivery rate', unit: '%',
      caption: 'Higher is better · alarm below 98%', decimals: 1,
      values: [99.9, 99.8, 99.7, 99.9, 99.6, 99.8, 99.9, 99.9, 99.5, 99.8, 99.9, 99.8],
      note: 'Two bounces this week; both were addresses that no longer exist and are listed below.'
    },
    {
      id: 'zoom', name: 'Zoom webhooks', title: 'Webhook delay', unit: 's',
      caption: 'Lower is better · alarm above 60 s', decimals: 0,
      values: [4, 5, 4, 6, 8, 5, 4, 7, 5, 4, 6, 5],
      note: 'Zoom events arrived within 4–8 seconds throughout the day.'
    }
  ];

  var W = 600, H = 200, PAD = 12;
  var SW = 120, SH = 36, SPAD = 3;

  function byId(id) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i];
    return null;
  }

  function fmt(s, v) {
    if (s.unit === '%') return v.toFixed(s.decimals || 0) + '%';
    return v.toFixed(s.decimals || 0) + ' ' + s.unit;
  }

  function scale(values, min, max, width, height, pad) {
    var pts = [];
    for (var i = 0; i < values.length; i++) {
      var x = pad + (i * (width - pad * 2)) / (values.length - 1);
      var y = pad + ((max - values[i]) / (max - min || 1)) * (height - pad * 2);
      pts.push([x, y]);
    }
    return pts;
  }

  function range(values, spread) {
    var lo = Math.min.apply(null, values), hi = Math.max.apply(null, values);
    var pad = spread == null ? (hi - lo || 1) * 0.25 : spread;
    return { min: lo - pad, max: hi + pad };
  }

  function sparkSVG(values) {
    var r = range(values, (Math.max.apply(null, values) - Math.min.apply(null, values) || 1) * 0.35);
    var pts = scale(values, r.min, r.max, SW, SH, SPAD);
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var last = pts[pts.length - 1];
    return '<svg class="spark__svg" viewBox="0 0 ' + SW + ' ' + SH + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="spark__line" d="' + d + '"/>' +
      '<circle class="chart__last" cx="' + last[0].toFixed(1) + '" cy="' + last[1].toFixed(1) + '" r="2.5"/>' +
      '</svg>';
  }

  function chartSVG(s) {
    var r = range(s.values);
    var pts = scale(s.values, r.min, r.max, W, H, PAD);
    var line = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var area = line + ' L' + pts[pts.length - 1][0].toFixed(1) + ' ' + (H - PAD) + ' L' + pts[0][0].toFixed(1) + ' ' + (H - PAD) + ' Z';

    var grid = '';
    [0.25, 0.5, 0.75].forEach(function (f) {
      var y = (PAD + f * (H - PAD * 2)).toFixed(1);
      grid += '<line class="chart__grid" x1="' + PAD + '" y1="' + y + '" x2="' + (W - PAD) + '" y2="' + y + '"/>';
    });

    var points = pts.map(function (p, i) {
      var hoursAgo = (pts.length - 1 - i) * 2;
      var label = hoursAgo === 0 ? 'now' : hoursAgo + ' h ago';
      return '<circle class="chart__pt" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="10">' +
        '<title>' + fmt(s, s.values[i]) + ' · ' + label + '</title></circle>';
    }).join('');

    var last = pts[pts.length - 1];
    return '<title id="svc-chart-title">' + s.title + ' over the last 24 hours</title>' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="transparent"/>' +
      grid +
      '<path class="chart__area" d="' + area + '"/>' +
      '<path class="chart__line" d="' + line + '"/>' +
      '<circle class="chart__last" cx="' + last[0].toFixed(1) + '" cy="' + last[1].toFixed(1) + '" r="4"/>' +
      points;
  }

  function syncPressed() {
    document.querySelectorAll('[data-svc]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-svc') === current));
    });
    document.querySelectorAll('[data-svc-tab]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-svc-tab') === current));
    });
  }

  var current = 'app';

  function render(id) {
    var s = byId(id);
    if (!s) return;
    current = id;
    var title = document.getElementById('svc-title');
    var caption = document.getElementById('svc-caption');
    var note = document.getElementById('svc-note');
    var chart = document.getElementById('svc-chart');
    var state = document.getElementById('svc-state');
    if (title) title.textContent = s.title;
    if (caption) caption.textContent = s.caption;
    if (note) note.textContent = s.note;
    if (state) state.textContent = 'Normal';
    if (chart) chart.innerHTML = chartSVG(s);
    syncPressed();
  }

  function init() {
    var grid = document.querySelector('.svc-grid');
    if (!grid) return;

    document.querySelectorAll('[data-spark]').forEach(function (host) {
      var s = byId(host.getAttribute('data-spark'));
      if (s) host.innerHTML = sparkSVG(s.values);
    });

    document.querySelectorAll('[data-svc]').forEach(function (b) {
      b.addEventListener('click', function () { render(b.getAttribute('data-svc')); });
    });
    document.querySelectorAll('[data-svc-tab]').forEach(function (b) {
      b.addEventListener('click', function () { render(b.getAttribute('data-svc-tab')); });
    });

    render('app');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
