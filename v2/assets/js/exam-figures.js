/* ==========================================================================
   DentaLearn — exam figures (prototype)
   Hand-drawn SVG illustrations for the image-identification items.
   Original vector drawings — no third-party images.
   ========================================================================== */
(function () {
  'use strict';

  /* ============================================ 1. periapical radiograph (static) */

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

  /* ============================================ 2. sharps container (static) */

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
    'radiograph': radiograph,
    'sharps': sharpsBin
  };
})();
