/* ==========================================================================
   art.js — the plush teddy (animated SVG) and the other illustrations.
   Everything is drawn in code, so there are no image files to load.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------- Teddy */

  // Arm angles in degrees. Left arm: + swings outward, - swings inward.
  // Right arm: - swings outward/up, + swings inward.
  var POSES = {
    idle:     { l: 10,   r: -10,  prop: "" },
    wave:     { l: 10,   r: -140, prop: "" },
    cheer:    { l: 150,  r: -150, prop: "" },
    heart:    { l: -52,  r: 52,   prop: "heart" },
    hug:      { l: -70,  r: 70,   prop: "hugHeart" },
    gift:     { l: -52,  r: 52,   prop: "gift" },
    mystery:  { l: -52,  r: 52,   prop: "mystery" },
    envelope: { l: -52,  r: 52,   prop: "envelope" },
    banner:   { l: 20,   r: -20,  prop: "banner" }
  };

  var HEART = "M0 -10 C0 -28 -34 -28 -34 -6 C-34 14 -8 26 0 36 C8 26 34 14 34 -6 C34 -28 0 -28 0 -10Z";

  function giftBox(mystery) {
    return '' +
      '<g class="p-bob">' +
        '<ellipse cx="150" cy="280" rx="46" ry="6" fill="#493B39" opacity=".12"/>' +
        '<rect x="112" y="220" width="76" height="58" rx="7" fill="#DCE5D8" stroke="#B99A70" stroke-width="2"/>' +
        '<rect x="112" y="220" width="76" height="58" rx="7" fill="url(#shine)"/>' +
        '<rect x="142" y="220" width="16" height="58" fill="#C88F8E"/>' +
        (mystery ? '<text x="150" y="262" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="30" font-weight="700" fill="#8A6D45" class="p-q">?</text>' : '') +
        '<g class="gift-lid">' +
          '<rect x="106" y="204" width="88" height="20" rx="6" fill="#C9D6C4" stroke="#B99A70" stroke-width="2"/>' +
          '<rect x="142" y="204" width="16" height="20" fill="#C88F8E"/>' +
          '<ellipse cx="135" cy="198" rx="17" ry="9" fill="#C88F8E" transform="rotate(-24 135 198)"/>' +
          '<ellipse cx="165" cy="198" rx="17" ry="9" fill="#C88F8E" transform="rotate(24 165 198)"/>' +
          '<circle cx="150" cy="202" r="7" fill="#A96F6E"/>' +
        '</g>' +
      '</g>' +
      '<g class="gift-glow" fill="#F1E4BD">' +
        '<path class="p-spark s1" d="M120 190 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/>' +
        '<path class="p-spark s2" d="M184 176 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/>' +
        '<path class="p-spark s3" d="M150 160 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z"/>' +
      '</g>';
  }

  var PROPS = {
    "": "",
    heart:
      '<g class="p-pulse"><g transform="translate(150 242)">' +
      '<path d="' + HEART + '" fill="url(#heartG)"/>' +
      '<ellipse cx="-14" cy="-6" rx="9" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 -14 -6)"/></g></g>',
    hugHeart:
      '<g class="p-pulse"><g transform="translate(150 244) scale(1.4)">' +
      '<path d="' + HEART + '" fill="url(#heartG)"/>' +
      '<ellipse cx="-14" cy="-6" rx="9" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 -14 -6)"/></g></g>',
    gift: giftBox(false),
    mystery: giftBox(true),
    envelope:
      '<g transform="rotate(-6 150 250)">' +
      '<rect x="104" y="220" width="92" height="60" rx="5" fill="#FFFCF7" stroke="#B99A70" stroke-width="2"/>' +
      '<path d="M104 222 L150 254 L196 222" fill="#F4EAD8" stroke="#B99A70" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="150" cy="254" r="9" fill="#C88F8E" stroke="#A96F6E" stroke-width="1.5"/>' +
      '<path d="M150 259 l-4.2 -4.2 a2.6 2.6 0 0 1 4.2 -3.2 a2.6 2.6 0 0 1 4.2 3.2z" fill="#FFFCF7"/></g>',
    banner:
      '<g><defs><path id="bannerCurve" d="M66 268 Q150 298 234 268"/></defs>' +
      '<path d="M50 240 Q150 272 250 240 L250 284 Q150 316 50 284 Z" fill="#F1E4BD" stroke="#B99A70" stroke-width="2" stroke-linejoin="round"/>' +
      '<text font-family="Playfair Display,Georgia,serif" font-size="19" font-weight="600" fill="#493B39"><textPath href="#bannerCurve" startOffset="50%" text-anchor="middle">Happy Birthday</textPath></text></g>'
  };

  function arm(side, angle) {
    var x = side === "l" ? 88 : 212;
    return '<g class="t-arm t-arm--' + side + '" style="--a:' + angle + 'deg">' +
      '<ellipse cx="' + x + '" cy="234" rx="21" ry="46" fill="url(#fur)"/>' +
      '<ellipse cx="' + (x - 5) + '" cy="222" rx="9" ry="22" fill="url(#shine)"/>' +
      '<ellipse cx="' + x + '" cy="271" rx="12" ry="9" fill="url(#furLight)"/>' +
    '</g>';
  }

  function svg(pose) {
    var p = POSES[pose] || POSES.idle;
    return '' +
    '<svg viewBox="0 0 300 330" aria-hidden="true" focusable="false">' +
      '<ellipse class="t-shadow" cx="150" cy="320" rx="88" ry="9" fill="#493B39"/>' +
      '<g class="t-all"><g class="t-body">' +
        // legs
        '<ellipse cx="102" cy="296" rx="35" ry="28" fill="url(#fur)"/>' +
        '<ellipse cx="198" cy="296" rx="35" ry="28" fill="url(#fur)"/>' +
        '<ellipse cx="104" cy="302" rx="19" ry="13" fill="url(#furLight)"/>' +
        '<ellipse cx="196" cy="302" rx="19" ry="13" fill="url(#furLight)"/>' +
        // body
        '<ellipse cx="150" cy="238" rx="75" ry="79" fill="url(#fur)"/>' +
        '<ellipse cx="150" cy="248" rx="47" ry="53" fill="url(#furLight)"/>' +
        '<ellipse cx="124" cy="205" rx="34" ry="24" fill="url(#shine)"/>' +
        // prop (held)
        '<g class="t-prop">' + (PROPS[p.prop] || "") + '</g>' +
        // arms
        arm("l", p.l) + arm("r", p.r) +
        // head
        '<g class="t-head">' +
          '<circle cx="84" cy="58" r="31" fill="url(#fur)"/><circle cx="86" cy="63" r="18" fill="url(#earIn)"/>' +
          '<circle cx="216" cy="58" r="31" fill="url(#fur)"/><circle cx="214" cy="63" r="18" fill="url(#earIn)"/>' +
          '<ellipse cx="150" cy="118" rx="85" ry="75" fill="url(#fur)"/>' +
          '<ellipse cx="118" cy="80" rx="38" ry="22" fill="url(#shine)"/>' +
          '<ellipse cx="150" cy="143" rx="37" ry="29" fill="url(#furLight)"/>' +
          '<ellipse cx="99" cy="136" rx="13" ry="8" fill="#E7A09A" opacity=".55"/>' +
          '<ellipse cx="201" cy="136" rx="13" ry="8" fill="#E7A09A" opacity=".55"/>' +
          '<g class="t-eyes">' +
            '<ellipse cx="118" cy="108" rx="8.5" ry="10.5" fill="#2E2321"/><circle cx="121" cy="104" r="3.2" fill="#fff"/><circle cx="115" cy="113" r="1.6" fill="#fff" opacity=".8"/>' +
            '<ellipse cx="182" cy="108" rx="8.5" ry="10.5" fill="#2E2321"/><circle cx="185" cy="104" r="3.2" fill="#fff"/><circle cx="179" cy="113" r="1.6" fill="#fff" opacity=".8"/>' +
          '</g>' +
          '<g class="t-eyes-happy" fill="none" stroke="#2E2321" stroke-width="4.5" stroke-linecap="round">' +
            '<path d="M107 112 Q118 98 129 112"/><path d="M171 112 Q182 98 193 112"/>' +
          '</g>' +
          '<path d="M138 129 Q150 120 162 129 Q160 141 150 143 Q140 141 138 129Z" fill="#3A2C29"/>' +
          '<ellipse cx="145" cy="127" rx="5" ry="2.5" fill="#fff" opacity=".45"/>' +
          '<path d="M150 143 V151 M150 151 Q142 160 134 153 M150 151 Q158 160 166 153" stroke="#3A2C29" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
        // bow
        '<g class="t-bow"><polygon points="150,198 118,184 118,212" fill="#C88F8E"/><polygon points="150,198 182,184 182,212" fill="#C88F8E"/>' +
        '<polygon points="150,198 118,184 118,212" fill="url(#shine)" opacity=".6"/><circle cx="150" cy="198" r="8.5" fill="#A96F6E"/></g>' +
      '</g></g>' +
    '</svg>';
  }

  function applyPose(el, pose) {
    var p = POSES[pose] || POSES.idle;
    el.className = el.className.replace(/\bpose-\S+/g, "").trim() + " pose-" + pose;
    el.dataset.pose = pose;
    var l = el.querySelector(".t-arm--l"), r = el.querySelector(".t-arm--r");
    if (l) l.style.setProperty("--a", p.l + "deg");
    if (r) r.style.setProperty("--a", p.r + "deg");
    var prop = el.querySelector(".t-prop");
    if (prop) prop.innerHTML = PROPS[p.prop] || "";
  }

  var Teddy = {
    mount: function (el, pose) {
      pose = POSES[pose] ? pose : "idle";
      el.classList.add("teddy");
      el.innerHTML = svg(pose);
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", "A fluffy teddy bear. Tap me!");
      el.style.setProperty("--d", "-" + (Math.random() * 5).toFixed(2) + "s");
      applyPose(el, pose);
    },
    setPose: applyPose
  };

  /* ------------------------------------------------------------------ Art */

  var FLAGS = ["#C88F8E", "#F1E4BD", "#DCE5D8", "#FFFCF7", "#B99A70"];

  var Art = {
    balloon: function (color) {
      return '<svg viewBox="0 0 70 170" aria-hidden="true" focusable="false">' +
        '<path d="M35 88 q-9 22 0 40 t0 40" fill="none" stroke="#B99A70" stroke-width="1.5" stroke-linecap="round"/>' +
        '<ellipse cx="35" cy="46" rx="30" ry="39" fill="' + color + '" stroke="#B99A70" stroke-width="1.5"/>' +
        '<ellipse cx="24" cy="30" rx="8" ry="13" fill="#fff" opacity=".4" transform="rotate(20 24 30)"/>' +
        '<path d="M35 85 l-5 7 h10z" fill="' + color + '" stroke="#B99A70" stroke-width="1.2" stroke-linejoin="round"/></svg>';
    },

    bunting: function () {
      var n = 13, out = '<svg viewBox="0 0 1000 130" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
        '<path d="M-10 12 Q500 100 1010 12" fill="none" stroke="#B99A70" stroke-width="2.2"/>';
      for (var i = 0; i < n; i++) {
        var t = (i + 0.5) / n, x = -10 + 1020 * t;
        var y = (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * 100 + t * t * 12;
        out += '<polygon class="flag" style="animation-delay:-' + (i * 0.35).toFixed(2) + 's" points="' +
          (x - 24) + ',' + y.toFixed(1) + ' ' + (x + 24) + ',' + y.toFixed(1) + ' ' + x + ',' + (y + 54).toFixed(1) +
          '" fill="' + FLAGS[i % FLAGS.length] + '" stroke="#B99A70" stroke-width="1.2" stroke-linejoin="round"/>';
      }
      return out + '</svg>';
    },

    // Birthday cake with tappable candles.
    cake: function (count) {
      count = Math.max(1, Math.min(7, count || 5));
      var i, x, candles = "";
      var stripe = ["#C88F8E", "#FFFCF7"];
      for (i = 0; i < count; i++) {
        x = count === 1 ? 160 : 112 + (96 * i) / (count - 1);
        candles +=
          '<g class="candle" data-i="' + i + '" role="button" tabindex="0" aria-label="Candle ' + (i + 1) + ' of ' + count + '. Tap to blow it out" transform="translate(' + x.toFixed(1) + ' 0)">' +
            '<rect x="-16" y="30" width="32" height="90" fill="transparent"/>' +
            '<rect x="-5" y="62" width="10" height="46" rx="3" fill="' + stripe[i % 2] + '" stroke="#B99A70" stroke-width="1.4"/>' +
            '<path d="M-5 74 l10 -6 M-5 86 l10 -6 M-5 98 l10 -6" stroke="' + stripe[(i + 1) % 2] + '" stroke-width="3.2" opacity=".9"/>' +
            '<path d="M0 62 v-5" stroke="#3A2C29" stroke-width="2" stroke-linecap="round"/>' +
            '<g class="flame-wrap">' +
              '<circle class="flame-glow" cx="0" cy="44" r="26" fill="url(#glow)"/>' +
              '<g class="flame"><path d="M0 56 C-9 50 -8 38 0 28 C8 38 9 50 0 56Z" fill="#F1B24A"/>' +
              '<path d="M0 55 C-5 51 -4 44 0 38 C4 44 5 51 0 55Z" fill="#FFF3C9"/></g>' +
            '</g>' +
            '<g class="smoke" fill="none" stroke="#FFFCF7" stroke-width="2" stroke-linecap="round" opacity="0">' +
              '<path d="M0 54 q-6 -10 0 -18 t0 -18"/></g>' +
          '</g>';
      }
      return '<svg viewBox="0 0 320 300" aria-label="A birthday cake with ' + count + ' candles" role="group">' +
        '<defs><radialGradient id="glow"><stop offset="0" stop-color="#F1E4BD" stop-opacity=".75"/><stop offset="1" stop-color="#F1E4BD" stop-opacity="0"/></radialGradient></defs>' +
        '<ellipse cx="160" cy="276" rx="148" ry="17" fill="#B99A70"/><ellipse cx="160" cy="271" rx="148" ry="17" fill="#E8D9BB"/>' +
        // bottom tier
        '<rect x="38" y="190" width="244" height="80" rx="16" fill="#F1E4BD" stroke="#B99A70" stroke-width="2"/>' +
        '<path d="M38 206 q0 -16 16 -16 h212 q16 0 16 16 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0z" fill="#FFFCF7" stroke="#B99A70" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<g fill="#C88F8E"><circle cx="70" cy="240" r="5"/><circle cx="110" cy="248" r="5"/><circle cx="150" cy="240" r="5"/><circle cx="190" cy="248" r="5"/><circle cx="230" cy="240" r="5"/></g>' +
        '<g fill="#B99A70"><circle cx="90" cy="236" r="2.5"/><circle cx="130" cy="244" r="2.5"/><circle cx="170" cy="236" r="2.5"/><circle cx="210" cy="244" r="2.5"/><circle cx="250" cy="236" r="2.5"/></g>' +
        // top tier
        '<rect x="78" y="126" width="164" height="68" rx="14" fill="#C88F8E" stroke="#A96F6E" stroke-width="2"/>' +
        '<path d="M78 140 q0 -14 14 -14 h136 q14 0 14 14 q-10 16 -20 0 q-10 16 -20 0 q-10 16 -20 0 q-10 16 -20 0 q-10 16 -20 0 q-10 16 -20 0 q-10 16 -20 0z" fill="#FFFCF7" stroke="#B99A70" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<g fill="#FFFCF7" opacity=".85"><circle cx="112" cy="170" r="3.5"/><circle cx="160" cy="176" r="3.5"/><circle cx="208" cy="170" r="3.5"/></g>' +
        '<ellipse cx="108" cy="150" rx="30" ry="9" fill="url(#shine)"/>' +
        // berries
        '<g><circle cx="94" cy="124" r="9" fill="#A96F6E"/><circle cx="91" cy="121" r="2.6" fill="#fff" opacity=".6"/><path d="M94 115 q4 -8 9 -9" stroke="#7D9A78" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="226" cy="124" r="9" fill="#A96F6E"/><circle cx="223" cy="121" r="2.6" fill="#fff" opacity=".6"/><path d="M226 115 q-4 -8 -9 -9" stroke="#7D9A78" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>' +
        '<g class="candles" transform="translate(0 20)">' + candles + '</g>' +
      '</svg>';
    }
  };

  window.Teddy = Teddy;
  window.Art = Art;
})();
