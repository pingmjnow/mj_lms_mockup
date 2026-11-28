/* ==========================================================================
   DentaLearn — interactive anatomical figures (prototype)
   Hand-drawn SVG. Each clickable structure carries data-region.
   Original vector drawings — no third-party images.
   ========================================================================== */
(function () {
  'use strict';

  var TOOTH_NAMES = {
    1: 'upper right third molar', 2: 'upper right second molar', 3: 'upper right first molar',
    4: 'upper right second premolar', 5: 'upper right first premolar', 6: 'upper right canine',
    7: 'upper right lateral incisor', 8: 'upper right central incisor',
    9: 'upper left central incisor', 10: 'upper left lateral incisor', 11: 'upper left canine',
    12: 'upper left first premolar', 13: 'upper left second premolar', 14: 'upper left first molar',
    15: 'upper left second molar', 16: 'upper left third molar',
    17: 'lower left third molar', 18: 'lower left second molar', 19: 'lower left first molar',
    20: 'lower left second premolar', 21: 'lower left first premolar', 22: 'lower left canine',
    23: 'lower left lateral incisor', 24: 'lower left central incisor',
    25: 'lower right central incisor', 26: 'lower right lateral incisor', 27: 'lower right canine',
    28: 'lower right first premolar', 29: 'lower right second premolar', 30: 'lower right first molar',
    31: 'lower right second molar', 32: 'lower right third molar'
  };

  var REGION_LABELS = {
    enamel: 'Enamel', dentine: 'Dentine', pulp: 'Pulp', cementum: 'Cementum',
    pdl: 'Periodontal ligament', bone: 'Alveolar bone', gingiva: 'Gingiva',
    maxilla: 'Maxilla', mandible: 'Mandible', ramus: 'Ramus', condyle: 'Condyle',
    tmj: 'Temporomandibular joint', angle: 'Angle of the mandible'
  };

  function region(key, body, extraClass) {
    return '<g class="region ' + (extraClass || '') + '" data-region="' + key + '" role="button" ' +
      'tabindex="0" aria-label="' + (REGION_LABELS[key] || key) + '">' + body + '</g>';
  }

  /* ============================================ 1. tooth in its socket (section) */

  function toothSection() {
    return '<svg viewBox="0 0 520 470" class="fig" role="group" ' +
      'aria-label="Longitudinal section of a tooth in its socket">' +
      '<defs>' +
      '<linearGradient id="ts-bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ecdd"/><stop offset="1" stop-color="#e2d5bd"/></linearGradient>' +
      '<linearGradient id="ts-enamel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6f1f7"/><stop offset="1" stop-color="#cfe2ec"/></linearGradient>' +
      '<linearGradient id="ts-dentine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8eacb"/><stop offset="1" stop-color="#e3c896"/></linearGradient>' +
      '<linearGradient id="ts-pulp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3a49e"/><stop offset="1" stop-color="#cf534c"/></linearGradient>' +
      '<linearGradient id="ts-gum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eda6ac"/><stop offset="1" stop-color="#d2767f"/></linearGradient>' +
      '</defs>' +

      // alveolar bone, with the socket cut out of it
      region('bone',
        '<path fill="url(#ts-bone)" fill-rule="evenodd" stroke="#cbbda3" stroke-width="1.3" d="' +
        'M70,236 H450 V456 H70 Z ' +
        'M190,236 C196,330 224,406 260,428 C296,406 324,330 330,236 Z"/>' +
        '<g fill="none" stroke="#d8cab1" stroke-width="1.1" opacity=".9">' +
        '<path d="M96,286 C120,278 128,296 150,290"/>' +
        '<path d="M356,300 C378,292 390,310 414,302"/>' +
        '<path d="M88,360 C112,352 122,372 146,364"/>' +
        '<path d="M368,378 C392,370 404,390 428,382"/>' +
        '</g>') +

      // periodontal ligament — thin, between root and bone
      region('pdl',
        '<path fill="none" stroke="#b9a685" stroke-width="6" stroke-linejoin="round" d="' +
        'M197,238 C203,332 228,408 260,430 C292,408 317,332 323,238"/>') +

      // gingiva — band hugging the neck of the tooth
      region('gingiva',
        '<path fill="url(#ts-gum)" fill-rule="evenodd" stroke="#c26a77" stroke-width="1.1" d="' +
        'M70,232 H450 V292 H70 Z ' +
        'M192,232 C198,272 226,286 260,286 C294,286 322,272 328,232 Z"/>') +

      // dentine — the body of the tooth
      region('dentine',
        '<path fill="url(#ts-dentine)" stroke="#cbae7c" stroke-width="1.2" d="' +
        'M205,250 C198,175 202,108 260,100 C318,108 322,175 315,250 ' +
        'C310,330 288,398 260,414 C232,398 210,330 205,250 Z"/>') +

      // cementum — thin layer on the root surface
      region('cementum',
        '<path fill="none" stroke="#e9d6ad" stroke-width="6" stroke-linecap="round" d="' +
        'M206,252 C210,330 232,398 260,413"/>' +
        '<path fill="none" stroke="#e9d6ad" stroke-width="6" stroke-linecap="round" d="' +
        'M314,252 C310,330 288,398 260,413"/>') +

      // enamel — thick shell over the crown, with two cusps
      region('enamel',
        '<path fill="url(#ts-enamel)" fill-rule="evenodd" stroke="#a9c6d4" stroke-width="1.4" d="' +
        'M205,250 C198,175 202,112 236,102 C248,98 252,114 260,114 C268,114 272,98 284,102 ' +
        'C318,112 322,175 315,250 Z ' +
        'M231,250 C227,184 230,132 246,124 C252,121 254,132 260,132 C266,132 268,121 274,124 ' +
        'C290,132 293,184 289,250 Z"/>') +

      // pulp — nerve and blood supply
      region('pulp',
        '<path fill="url(#ts-pulp)" stroke="#b8453f" stroke-width="1.2" d="' +
        'M241,236 C241,196 245,166 260,166 C275,166 279,196 279,236 L279,296 ' +
        'C279,336 270,362 260,382 C250,362 241,336 241,296 Z"/>') +
      '</svg>';
  }

  /* ================================================== 2. both dental arches */

  var MOLARS = [1, 2, 3, 14, 15, 16, 17, 18, 19, 30, 31, 32];
  var PREMOLARS = [4, 5, 12, 13, 20, 21, 28, 29];
  var CANINES = [6, 11, 22, 27];

  function toothSize(n) {
    if (MOLARS.indexOf(n) > -1) return [32, 28];
    if (PREMOLARS.indexOf(n) > -1) return [26, 25];
    if (CANINES.indexOf(n) > -1) return [22, 26];
    return [19, 25];
  }

  function archRow(cx, cy, rx, ry, from, to, firstTooth, step) {
    // place the 16 teeth at equal arc length so they never bunch up at the ends
    var N = 240, i, a, pts = [], acc = [0];
    for (i = 0; i <= N; i++) {
      a = (from + (to - from) * i / N) * Math.PI / 180;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
      if (i) {
        acc.push(acc[i - 1] + Math.sqrt(
          Math.pow(pts[i][0] - pts[i - 1][0], 2) + Math.pow(pts[i][1] - pts[i - 1][1], 2)));
      }
    }
    var total = acc[N], mid = (from + to) / 2, out = '', j = 0;
    for (i = 0; i < 16; i++) {
      var s = total * (i + 0.5) / 16;
      while (j < N - 1 && acc[j + 1] < s) j++;
      var seg = acc[j + 1] - acc[j] || 1;
      var f = (s - acc[j]) / seg;
      var x = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f;
      var y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f;
      var deg = from + (to - from) * (j + f) / N;
      var n = firstTooth + step * i;
      var sz = toothSize(n);
      var rot = (deg - mid) * 0.45;   // gentle fan, keeps the crowns readable
      var inner = '<rect x="' + (-sz[0] / 2).toFixed(1) + '" y="' + (-sz[1] / 2).toFixed(1) +
        '" width="' + sz[0] + '" height="' + sz[1] + '" rx="' + (Math.min(sz[0], sz[1]) / 2.7).toFixed(1) +
        '" fill="#ffffff" stroke="#aec6cc" stroke-width="1.5"/>';
      if (MOLARS.indexOf(n) > -1) {
        inner += '<ellipse cx="0" cy="0" rx="' + (sz[0] * 0.22).toFixed(1) + '" ry="' +
          (sz[1] * 0.26).toFixed(1) + '" fill="none" stroke="#d3e2e6" stroke-width="1.4"/>' +
          '<path d="M' + (-sz[0] * 0.3).toFixed(1) + ',0 H' + (sz[0] * 0.3).toFixed(1) +
          '" stroke="#e0ebee" stroke-width="1.3"/>';
      }
      out += '<g class="region tooth-g" data-region="t' + n + '" role="button" tabindex="0" ' +
        'aria-label="Tooth ' + n + ', ' + TOOTH_NAMES[n] + '">' +
        '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + rot.toFixed(1) + ')">' +
        inner + '</g></g>';
    }
    return out;
  }

  function arches() {
    return '<svg viewBox="145 36 430 330" class="fig" role="group" ' +
      'aria-label="Occlusal view of the upper and lower dental arches">' +
      '<defs>' +
      '<radialGradient id="ar-palate" cx="50%" cy="85%" r="85%">' +
      '<stop offset="0" stop-color="#fdeff0"/><stop offset="1" stop-color="#f3c9ce"/></radialGradient>' +
      '<radialGradient id="ar-floor" cx="50%" cy="15%" r="85%">' +
      '<stop offset="0" stop-color="#fce6e8"/><stop offset="1" stop-color="#efbcc2"/></radialGradient>' +
      '</defs>' +

      // upper arch: palate dome with the tooth ring along its rim
      '<path d="M218,126 C218,82 276,62 360,62 C444,62 502,82 502,126 Z" ' +
      'fill="url(#ar-palate)" stroke="#eab9be" stroke-width="1.5"/>' +
      '<text x="360" y="104" text-anchor="middle" font-size="11" letter-spacing="1.5" ' +
      'fill="#b07077" font-family="system-ui,sans-serif">UPPER ARCH</text>' +
      archRow(360, 150, 196, 88, 196, 344, 1, 1) +

      // lower arch: floor dome with the tooth ring under its rim
      '<path d="M218,274 C218,318 276,338 360,338 C444,338 502,318 502,274 Z" ' +
      'fill="url(#ar-floor)" stroke="#e8aeb4" stroke-width="1.5"/>' +
      '<text x="360" y="312" text-anchor="middle" font-size="11" letter-spacing="1.5" ' +
      'fill="#b07077" font-family="system-ui,sans-serif">LOWER ARCH</text>' +
      archRow(360, 250, 196, 88, 16, 164, 32, -1) +

      // midline markers between the central incisors
      '<path d="M360,42 V60 M360,340 V358" stroke="#c98b92" stroke-width="1.5" stroke-dasharray="5 5"/>' +
      '</svg>';
  }

  /* ================================================ 3. lateral jaws + TMJ */

  function jaws() {
    var W = [26, 24, 23, 22, 22, 23, 24, 26, 28];
    var upper = '', lower = '', x = 200, i, w;
    for (i = 0; i < W.length; i++) {
      w = W[i];
      upper += '<path d="M' + x + ',210 h' + w + ' v26 q0,14 -' + (w / 2) + ',14 q-' +
        (w / 2) + ',0 -' + (w / 2) + ',-14 z"/>';
      lower += '<path d="M' + x + ',284 h' + w + ' v-26 q0,-14 -' + (w / 2) + ',-14 q-' +
        (w / 2) + ',0 -' + (w / 2) + ',14 z"/>';
      x += w + 2;
    }
    return '<svg viewBox="0 0 700 380" class="fig" role="group" ' +
      'aria-label="Lateral view of the maxilla, mandible and temporomandibular joint">' +
      '<defs>' +
      '<linearGradient id="jw-bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f2e6"/><stop offset="1" stop-color="#e6dac4"/></linearGradient>' +
      '<linearGradient id="jw-mand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5eedd"/><stop offset="1" stop-color="#dfd1b6"/></linearGradient>' +
      '<linearGradient id="jw-temp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0f3f5"/><stop offset="1" stop-color="#dae2e7"/></linearGradient>' +
      '</defs>' +

      // temporal bone with the glenoid fossa the condyle sits in
      '<path d="M424,66 C452,30 542,22 588,44 C616,58 622,86 604,102 ' +
      'C590,114 566,110 550,104 C536,99 528,94 512,96 C494,99 486,108 468,108 ' +
      'C444,108 426,90 424,66 Z" fill="url(#jw-temp)" stroke="#c3ced4" stroke-width="1.4"/>' +
      '<text x="520" y="62" text-anchor="middle" font-size="9" letter-spacing="1.2" ' +
      'fill="#8fa3ab" font-family="system-ui,sans-serif">TEMPORAL BONE</text>' +

      // maxilla: body + sinus, with the alveolar crest along y=210
      region('maxilla',
        '<path fill="url(#jw-bone)" stroke="#cbbda3" stroke-width="1.6" d="' +
        'M158,210 C146,182 150,152 172,136 C214,106 300,94 372,96 ' +
        'C438,98 484,112 504,134 C518,150 518,174 504,190 L500,210 Z"/>' +
        '<path fill="#fdfaf3" stroke="#ddd0b9" stroke-width="1.2" stroke-dasharray="5 4" d="' +
        'M278,150 C278,134 302,126 332,126 C364,126 386,136 386,150 ' +
        'C386,164 364,172 332,172 C302,172 278,164 278,150 Z"/>') +

      // mandible: body with the crest along y=284
      region('mandible',
        '<path fill="url(#jw-mand)" stroke="#c8b697" stroke-width="1.6" d="' +
        'M164,284 L474,284 L474,318 C474,334 458,344 438,341 L196,328 ' +
        'C172,324 160,308 164,284 Z"/>' +
        '<path fill="none" stroke="#dccdae" stroke-width="1.2" d="M204,318 L452,332"/>') +

      // ramus rising to the condyle
      region('ramus',
        '<path fill="url(#jw-mand)" stroke="#c8b697" stroke-width="1.6" d="' +
        'M430,286 L432,200 C432,180 442,164 458,152 C472,142 490,140 500,150 ' +
        'L508,168 L512,240 L514,302 C514,312 504,318 494,316 L448,306 ' +
        'C438,304 430,296 430,286 Z"/>') +

      // condyle head resting under the disc
      region('condyle',
        '<ellipse cx="492" cy="144" rx="24" ry="16" fill="#fdf8ec" stroke="#bfae90" stroke-width="1.6"/>') +

      // the joint space and disc
      region('tmj',
        '<ellipse cx="492" cy="122" rx="31" ry="8" fill="#cfe4ea" stroke="#6f9caa" stroke-width="1.7"/>') +

      // angle of the mandible
      region('angle',
        '<circle cx="492" cy="311" r="17" fill="#fdf8ec" fill-opacity=".85" stroke="#bfae90" ' +
        'stroke-width="1.6" stroke-dasharray="4 3"/>') +

      // teeth: decoration only, the clickable structures are the bones
      '<g fill="#ffffff" stroke="#aec6cc" stroke-width="1.3">' + upper + '</g>' +
      '<g fill="#ffffff" stroke="#aec6cc" stroke-width="1.3">' + lower + '</g>' +
      '<path d="M200,209 H452" stroke="#e9c3c7" stroke-width="2.5"/>' +
      '<path d="M200,285 H452" stroke="#e9c3c7" stroke-width="2.5"/>' +

      // leader labels
      '<g font-family="system-ui,sans-serif" font-size="16" fill="#8a7a60">' +
      '<path d="M176,170 H110" stroke="#c2b49b" stroke-width="1.2"/><text x="14" y="175">Maxilla</text>' +
      '<path d="M196,320 H110" stroke="#c2b49b" stroke-width="1.2"/><text x="14" y="325">Mandible</text>' +
      '<path d="M516,126 L580,116" stroke="#c2b49b" stroke-width="1.2"/><text x="590" y="121">TMJ</text>' +
      '<path d="M508,150 L580,158" stroke="#c2b49b" stroke-width="1.2"/><text x="590" y="163">Condyle</text>' +
      '<path d="M516,250 L580,244" stroke="#c2b49b" stroke-width="1.2"/><text x="590" y="249">Ramus</text>' +
      '<path d="M506,312 L580,318" stroke="#c2b49b" stroke-width="1.2"/><text x="590" y="323">Angle</text>' +
      '</g>' +
      '</svg>';
  }

  /* ============================================ 4. periapical radiograph (static) */

  function radiograph() {
    /* three molars seen periapically: crown, two roots, pulp, and a bright
       enamel rim — drawn as separate shapes so the bifurcation stays legible */
    function molar(cx, dim) {
      var op = dim ? ' opacity=".55"' : '';
      var crownFill = 'M' + (cx - 38) + ',136 L' + (cx - 38) + ',76 Q' + (cx - 38) + ',54 ' + (cx - 18) + ',50 ' +
        'L' + cx + ',54 L' + (cx + 18) + ',50 Q' + (cx + 38) + ',54 ' + (cx + 38) + ',76 L' + (cx + 38) + ',136 Z';
      /* the rim stays open at the cervical edge, otherwise the closed path
         draws a bright line straight across the tooth */
      var crownRim = crownFill.replace(/ Z$/, '');
      var rootL = 'M' + (cx - 30) + ',126 C' + (cx - 37) + ',160 ' + (cx - 33) + ',198 ' + (cx - 27) + ',230 ' +
        'Q' + (cx - 22) + ',242 ' + (cx - 16) + ',230 C' + (cx - 13) + ',198 ' + (cx - 14) + ',160 ' + (cx - 14) + ',126 Z';
      var rootR = 'M' + (cx + 30) + ',126 C' + (cx + 37) + ',160 ' + (cx + 33) + ',198 ' + (cx + 27) + ',230 ' +
        'Q' + (cx + 22) + ',242 ' + (cx + 16) + ',230 C' + (cx + 13) + ',198 ' + (cx + 14) + ',160 ' + (cx + 14) + ',126 Z';
      return '<g' + op + '>' +
        '<path d="' + rootL + '" fill="#a6a6a1" stroke="#141414" stroke-width="1.6" stroke-opacity=".5"/>' +
        '<path d="' + rootR + '" fill="#a6a6a1" stroke="#141414" stroke-width="1.6" stroke-opacity=".5"/>' +
        '<path d="' + crownFill + '" fill="#b4b4ae"/>' +
        '<path d="' + crownRim + '" fill="none" stroke="#f0f0ea" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M' + (cx - 13) + ',64 L' + (cx + 13) + ',64 L' + (cx + 13) + ',104 Q' + cx + ',112 ' + (cx - 13) + ',104 Z" fill="#343433"/>' +
        '<path d="M' + (cx - 7) + ',100 C' + (cx - 9) + ',144 ' + (cx - 14) + ',188 ' + (cx - 21) + ',226" ' +
        'stroke="#343433" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<path d="M' + (cx + 7) + ',100 C' + (cx + 9) + ',144 ' + (cx + 14) + ',188 ' + (cx + 21) + ',226" ' +
        'stroke="#343433" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '</g>';
    }

    return '<svg viewBox="0 0 480 300" class="fig" role="img" ' +
      'aria-label="Simulated periapical radiograph of three lower molars: bright enamel rims, grey dentine, dark pulp canals, and a rounded dark area at the tip of a root">' +
      '<defs>' +
      '<linearGradient id="rg-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2c2b"/><stop offset=".6" stop-color="#1b1b1a"/><stop offset="1" stop-color="#111"/></linearGradient>' +
      '<radialGradient id="rg-bone" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#78786f" stop-opacity=".55"/><stop offset="1" stop-color="#78786f" stop-opacity="0"/></radialGradient>' +
      '<pattern id="rg-trab" width="13" height="13" patternUnits="userSpaceOnUse">' +
      '<circle cx="3" cy="4" r="1" fill="#8f8f88" opacity=".3"/>' +
      '<circle cx="9" cy="9" r="1.2" fill="#a3a39b" opacity=".2"/>' +
      '<circle cx="6" cy="11" r=".8" fill="#70706a" opacity=".35"/>' +
      '</pattern>' +
      '<filter id="rg-soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>' +
      '<filter id="rg-fine" x="-8%" y="-8%" width="116%" height="116%"><feGaussianBlur stdDeviation=".9"/></filter>' +
      '</defs>' +
      '<rect width="480" height="300" fill="url(#rg-bg)"/>' +
      '<ellipse cx="240" cy="250" rx="250" ry="130" fill="url(#rg-bone)"/>' +
      '<rect x="0" y="118" width="480" height="182" fill="url(#rg-trab)"/>' +
      '<path d="M0,140 C120,128 200,136 240,134 C280,136 360,128 480,140 L480,158 C360,148 280,154 240,153 C200,154 120,148 0,158 Z" fill="#9a9a92" opacity=".22" filter="url(#rg-soft)"/>' +
      '<g filter="url(#rg-fine)">' +
      molar(166, true) +
      molar(314, true) +
      molar(240, false) +
      '</g>' +
      '<ellipse cx="212" cy="248" rx="42" ry="30" fill="#000" opacity=".7" filter="url(#rg-soft)"/>' +
      '<ellipse cx="212" cy="248" rx="23" ry="16" fill="#000" opacity=".6"/>' +
      '<rect x="5" y="5" width="470" height="290" rx="5" fill="none" stroke="#6c6c66" stroke-width="5" opacity=".28"/>' +
      '<ellipse cx="240" cy="150" rx="310" ry="205" fill="none" stroke="#000" stroke-width="86" opacity=".16" filter="url(#rg-soft)"/>' +
      '</svg>';
  }

  /* ============================================ 5. sharps container (static) */

  function sharpsBin() {
    return '<svg viewBox="0 0 300 340" class="fig" role="img" ' +
      'aria-label="Single-use sharps container: a yellow plastic bin with a red locking lid, a drop slot on top and a white label reading SHARPS">' +
      '<defs>' +
      '<linearGradient id="sb-body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0ae2c"/><stop offset=".45" stop-color="#f6cf5c"/><stop offset="1" stop-color="#d8a52a"/></linearGradient>' +
      '<linearGradient id="sb-lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf4436"/><stop offset="1" stop-color="#a32e23"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="150" cy="322" rx="96" ry="12" fill="#2a2724" opacity=".12"/>' +
      /* body */
      '<path d="M62,116 H238 L226,304 Q225,314 214,314 H86 Q75,314 74,304 Z" fill="url(#sb-body)"/>' +
      '<path d="M62,116 H238 L236,140 H64 Z" fill="#000" opacity=".07"/>' +
      /* label */
      '<rect x="88" y="168" width="124" height="96" rx="6" fill="#fffdf8" stroke="#c9bda8" stroke-width="1.5"/>' +
      '<text x="150" y="204" text-anchor="middle" font-family="system-ui, sans-serif" font-size="21" font-weight="700" fill="#2a2724" letter-spacing="1.2">SHARPS</text>' +
      '<text x="150" y="224" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#6e675f">BIOHAZARD</text>' +
      '<circle cx="150" cy="243" r="9" fill="none" stroke="#b42318" stroke-width="1.6"/>' +
      '<path d="M150,236 L155,247 H145 Z" fill="#b42318"/>' +
      /* lid */
      '<rect x="50" y="80" width="200" height="40" rx="9" fill="url(#sb-lid)"/>' +
      '<rect x="50" y="80" width="200" height="13" rx="7" fill="#fff" opacity=".14"/>' +
      '<rect x="118" y="70" width="64" height="16" rx="6" fill="#8d251b"/>' +
      '<rect x="128" y="74" width="44" height="8" rx="4" fill="#2a1512"/>' +
      /* locking clips */
      '<rect x="58" y="118" width="18" height="16" rx="4" fill="#8d251b"/>' +
      '<rect x="224" y="118" width="18" height="16" rx="4" fill="#8d251b"/>' +
      /* fill level */
      '<path d="M76,268 H224" stroke="#8a6a12" stroke-width="2" stroke-dasharray="6 5" opacity=".8"/>' +
      '</svg>';
  }

  window.EXAM_FIGURES = {
    'tooth-section': toothSection,
    'arches': arches,
    'jaws': jaws,
    'radiograph': radiograph,
    'sharps': sharpsBin
  };
  window.EXAM_TOOTH_NAMES = TOOTH_NAMES;
  window.EXAM_REGION_LABELS = REGION_LABELS;
})();
