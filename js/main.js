/* ==========================================================================
   main.js — wires up every screen. Content comes from js/config.js.
   ========================================================================== */
(function () {
  "use strict";

  var C = window.SHREYAA_CONFIG || {};
  var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var PALETTE = ["#C88F8E", "#F1E4BD", "#DCE5D8", "#B99A70", "#FFFCF7", "#A96F6E", "#9DB394"];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function later(fn, ms) { return setTimeout(fn, reduce ? Math.min(ms, 60) : ms); }

  var HEART_SVG = '<svg viewBox="-36 -30 72 70" aria-hidden="true"><path d="M0 -10 C0 -28 -34 -28 -34 -6 C-34 14 -8 26 0 36 C8 26 34 14 34 -6 C34 -28 0 -28 0 -10Z" fill="COLOR"/></svg>';
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4Z" fill="COLOR"/></svg>';

  /* ------------------------------------------------------------ Confetti */
  var Confetti = (function () {
    var cv = $("#confetti"), ctx = cv.getContext("2d");
    var parts = [], raf = 0, W = 0, H = 0, dpr = 1;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    window.addEventListener("resize", size);

    function make(x, y, vx, vy) {
      return {
        x: x, y: y, vx: vx, vy: vy, w: rand(6, 12), h: rand(4, 9), r: rand(0, 6.28), vr: rand(-.3, .3),
        c: PALETTE[(Math.random() * PALETTE.length) | 0], dot: Math.random() < .25,
        life: 0, sway: rand(0, 6.28)
      };
    }
    function add(p) { parts.push(p); if (!raf) raf = requestAnimationFrame(tick); }

    function tick() {
      ctx.clearRect(0, 0, W, H);
      parts = parts.filter(function (p) {
        p.life++;
        p.vy += .2; p.vx *= .985; p.vy *= .985;
        p.x += p.vx + Math.sin(p.life * .06 + p.sway) * .6;
        p.y += p.vy; p.r += p.vr;
        var alpha = p.y > H * .85 ? Math.max(0, (H + 20 - p.y) / (H * .15 + 20)) : 1;
        if (p.y > H + 20 || alpha <= 0) return false;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        if (p.dot) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2.4, 0, 6.28); ctx.fill(); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        return true;
      });
      raf = parts.length ? requestAnimationFrame(tick) : 0;
      if (!parts.length) ctx.clearRect(0, 0, W, H);
    }

    return {
      burst: function (x, y, n) {
        n = reduce ? Math.round(n / 4) : n;
        for (var i = 0; i < n; i++) {
          var a = -Math.PI / 2 + rand(-.9, .9) * Math.PI / 1.4, s = rand(5, 13);
          add(make(x, y, Math.cos(a) * s, Math.sin(a) * s));
        }
      },
      rain: function (ms) {
        if (reduce) return;
        var end = performance.now() + ms;
        (function drop() {
          if (performance.now() > end) return;
          for (var i = 0; i < 2; i++) add(make(rand(0, W), -14, rand(-1, 1), rand(1, 3)));
          setTimeout(drop, 110);
        })();
      },
      centerOf: function (node) {
        var r = node.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height * .4 };
      }
    };
  })();

  /* -------------------------------------------------------------- Teddies */
  $$("[data-teddy]").forEach(function (n) { Teddy.mount(n, n.dataset.teddy); });

  var lineIdx = -1;
  function react(t) {
    var lines = C.teddyLines && C.teddyLines.length ? C.teddyLines : ["Hehe! 🧸"];
    lineIdx = (lineIdx + 1 + ((Math.random() * 2) | 0)) % lines.length;

    var old = $(".bubble", t); if (old) old.remove();
    var b = el("span", "bubble", lines[lineIdx]);
    b.setAttribute("aria-hidden", "true");
    t.appendChild(b);
    setTimeout(function () { b.remove(); }, 2000);

    for (var i = 0; i < 5; i++) {
      var h = el("span", "pop-heart");
      h.innerHTML = HEART_SVG.replace("COLOR", PALETTE[i % 2 ? 5 : 0]);
      h.style.setProperty("--dx", rand(-70, 70).toFixed(0) + "px");
      h.style.setProperty("--dy", rand(-120, -60).toFixed(0) + "px");
      h.style.setProperty("--r", rand(-30, 30).toFixed(0) + "deg");
      h.style.animationDelay = (i * .06) + "s";
      t.appendChild(h);
      (function (x) { setTimeout(function () { x.remove(); }, 1300); })(h);
    }

    t.classList.remove("react"); void t.offsetWidth; t.classList.add("react", "happy");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("react", "happy"); }, 1500);
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".teddy");
    if (t) react(t);
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("teddy")) {
      e.preventDefault(); react(e.target);
    }
  });

  // Welcome teddy alternates between waving and holding a heart.
  (function () {
    var t = $("#welcomeTeddy"), heart = false;
    setInterval(function () {
      heart = !heart;
      Teddy.setPose(t, heart ? "heart" : "wave");
    }, 4600);
  })();

  /* ------------------------------------------------- Welcome decoration */
  (function () {
    var box = $(".floaters"), n = reduce ? 8 : 20;
    for (var i = 0; i < n; i++) {
      var f = el("span", "floater"), kind = i % 3, col = PALETTE[(i * 2 + 1) % PALETTE.length];
      var s = kind === 2 ? rand(7, 12) : rand(12, 24);
      f.innerHTML = (kind === 0 ? HEART_SVG : STAR_SVG).replace("COLOR", kind === 0 ? PALETTE[i % 2 ? 0 : 5] : (kind === 2 ? "#B99A70" : col));
      f.style.width = f.style.height = s + "px";
      f.style.left = rand(2, 96).toFixed(1) + "%";
      f.style.setProperty("--dur", rand(11, 20).toFixed(1) + "s");
      f.style.setProperty("--delay", "-" + rand(0, 18).toFixed(1) + "s");
      f.style.setProperty("--drift", rand(-60, 60).toFixed(0) + "px");
      f.style.setProperty("--rot", rand(-60, 60).toFixed(0) + "deg");
      box.appendChild(f);
    }
  })();

  /* ------------------------------------------------------ Music controls */
  (function () {
    var btn = $("#musicBtn"), vol = $("#volume");
    vol.value = (C.music && C.music.volume != null) ? C.music.volume : .55;
    Music.setVolume(vol.value);
    if (!Music.supported) { btn.disabled = true; btn.setAttribute("aria-label", "Music isn't supported in this browser"); return; }
    Music.onChange(function (on) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? "Pause music" : "Play music");
    });
    btn.addEventListener("click", function () { Music.toggle(); });
    vol.addEventListener("input", function () { Music.setVolume(vol.value); });
  })();

  /* ------------------------------------------------------- Open surprise */
  var openBtn = $("#openBtn"), main = $("#experience"), veil = $("#veil"), opened = false;
  openBtn.addEventListener("click", function () {
    if (opened) { $("#birthday").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); return; }
    opened = true;
    Music.start(); // inside the tap, so browsers allow sound

    var r = openBtn.getBoundingClientRect();
    veil.style.setProperty("--x", (r.left + r.width / 2) + "px");
    veil.style.setProperty("--y", (r.top + r.height / 2) + "px");
    veil.classList.add("on");
    Confetti.burst(r.left + r.width / 2, r.top, 60);

    later(function () {
      main.hidden = false;
      var root = document.documentElement;
      root.style.scrollBehavior = "auto";
      $("#birthday").scrollIntoView();
      root.style.scrollBehavior = "";
      veil.classList.remove("on"); veil.classList.add("off");
      watch();
      setTimeout(function () { veil.className = "veil"; }, 900);
    }, 650);
  });

  /* ------------------------------------------------- Scroll-in per screen */
  var hooks = {
    birthday: function () { later(function () { Confetti.rain(4500); }, 500); },
    letter: function () {
      var mail = $("#mail"), env = $("#envelope"), t = $("#postTeddy");
      later(function () {
        Teddy.setPose(t, "wave");
        mail.classList.add("delivered");
        env.disabled = false;
      }, 2300);
    }
  };
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting || en.target._seen) return;
      en.target._seen = true;
      en.target.classList.add("in-view");
      if (hooks[en.target.id]) hooks[en.target.id]();
    });
  }, { threshold: .25 }) : null;

  function watch() {
    $$(".screen").forEach(function (s) {
      if (io) io.observe(s);
      else { s.classList.add("in-view"); if (hooks[s.id]) hooks[s.id](); }
    });
  }
  $("#welcome").classList.add("in-view");

  /* ---------------------------------------------------------- Screen 2 */
  $("#birthdayText").textContent = C.birthdayText || "";
  $("#bunting").innerHTML = Art.bunting();
  (function () {
    var box = $("#balloons");
    [["#C88F8E", "4%", "-1s"], ["#DCE5D8", "13%", "-3s"], ["#F1E4BD", "86%", "-2s"], ["#C88F8E", "95%", "-4.5s"]].forEach(function (b, i) {
      var d = el("div", "balloon"); d.innerHTML = Art.balloon(b[0]);
      d.style.left = b[1]; d.style.animationDelay = b[2];
      if (i % 2) d.style.bottom = "14%";
      box.appendChild(d);
    });
  })();
  $("#confettiBtn").addEventListener("click", function (e) {
    var r = e.currentTarget.getBoundingClientRect();
    Confetti.burst(r.left + r.width / 2, r.top, 90);
    Confetti.rain(2500);
  });

  /* ---------------------------------------------------------- Screen 3 */
  var gallery = $("#gallery");
  (function () {
    var rots = [-2.4, 1.6, -1.1, 2.4, -1.8, 1.2, -2.8, 2, -.8, 1.8, -1.5, 2.6, -.6, 1.4, -2.2];
    (C.photos || []).forEach(function (p, i) {
      var fig = el("figure", "polaroid shape-" + (p.shape || "portrait"));
      fig.style.setProperty("--rot", rots[i % rots.length] + "deg");
      var btn = el("button", "polaroid-btn");
      btn.type = "button";
      btn.dataset.src = p.src; btn.dataset.caption = p.caption || "";
      btn.setAttribute("aria-label", "Open photo: " + (p.caption || "memory " + (i + 1)));
      var ph = el("span", "ph");
      var img = new Image();
      img.alt = p.caption || "A memory of us";
      img.loading = "lazy"; img.decoding = "async";
      img.addEventListener("error", function () {
        if (C.hideMissingPhotos) { fig.remove(); return; }
        fig.classList.add("missing"); btn.disabled = true;
      });
      img.src = p.src;
      ph.appendChild(img);
      btn.appendChild(ph);
      btn.appendChild(el("span", "cap", p.caption || ""));
      fig.appendChild(btn);
      var tape = el("span", "tape t" + (i % 3));
      tape.style.setProperty("--tape", (i % 2 ? 4 : -4) + "deg");
      fig.appendChild(tape);
      gallery.appendChild(fig);
    });

    // The timeline shares the same photographs and captions, in supplied filename order.
    var timeline = $("#timeline");
    (C.photos || []).forEach(function (p, i) {
      var item = el("article", "timeline-item" + (i % 2 ? " is-right" : ""));
      var marker = el("span", "timeline-marker", "♥");
      marker.setAttribute("aria-hidden", "true");
      var card = el("button", "timeline-card");
      card.type = "button";
      card.dataset.src = p.src; card.dataset.caption = p.caption || "";
      card.setAttribute("aria-label", "Open timeline photo: " + (p.caption || ("moment " + (i + 1))));
      var thumb = el("span", "timeline-thumb");
      var timg = new Image();
      timg.src = p.src; timg.alt = p.caption || "A shared memory";
      timg.loading = "lazy"; timg.decoding = "async";
      timg.addEventListener("error", function () { item.remove(); });
      thumb.appendChild(timg);
      card.appendChild(thumb);
      var copy = el("span", "timeline-copy");
      copy.appendChild(el("span", "timeline-kicker", "A LITTLE MEMORY · " + String(i + 1).padStart(2, "0")));
      copy.appendChild(el("span", "timeline-caption", p.caption || "A moment to keep"));
      copy.appendChild(el("span", "timeline-note", "Kept close, always."));
      card.appendChild(copy);
      item.appendChild(marker); item.appendChild(card); timeline.appendChild(item);
    });
  })();

  /* Lightbox */
  (function () {
    var lb = $("#lightbox"), img = $("#lbImg"), cap = $("#lbCap");
    var items = [], idx = 0, opener = null;

    function collect() {
      items = $$(".polaroid:not(.missing) .polaroid-btn", gallery);
    }
    function show(i) {
      idx = (i + items.length) % items.length;
      img.src = items[idx].dataset.src;
      img.alt = items[idx].dataset.caption;
      cap.textContent = items[idx].dataset.caption;
      img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    }
    function open(btn) {
      collect(); if (!items.length) return;
      opener = btn;
      var source = btn.dataset.src;
      var match = items.findIndex(function (item) { return item.dataset.src === source; });
      show(match >= 0 ? match : 0);
      lb.hidden = false; document.body.classList.add("lb-open");
      $(".lb-close", lb).focus();
    }
    function close() {
      lb.hidden = true; document.body.classList.remove("lb-open");
      if (opener) opener.focus();
    }
    gallery.addEventListener("click", function (e) {
      var b = e.target.closest(".polaroid-btn");
      if (b && !b.disabled) open(b);
    });
    $("#timeline").addEventListener("click", function (e) {
      var b = e.target.closest(".timeline-card");
      if (b) open(b);
    });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", function () { show(idx - 1); });
    $(".lb-next", lb).addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "Tab") { // keep focus inside the viewer
        var f = $$("button", lb), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    });
  })();

  /* ---------------------------------------------------------- Screen 4 */
  var paper = $("#paper");
  (function () {
    var L = C.letter || {}, i = 0;
    function line(cls, txt) {
      var p = el("p", "line " + cls, txt);
      p.style.setProperty("--i", i++);
      paper.appendChild(p);
    }
    line("greeting", L.greeting || "");
    (L.paragraphs || []).forEach(function (t) { line("", t); });
    (L.closing || []).forEach(function (t, k, a) { line("closing" + (k === a.length - 1 ? " signed" : ""), t); });
  })();

  $("#envelope").addEventListener("click", function () {
    var env = this, mail = $("#mail");
    if (env.classList.contains("open")) return;
    env.classList.add("open");
    env.setAttribute("aria-expanded", "true");
    $("#envHint").hidden = true;
    Teddy.setPose($("#postTeddy"), "cheer");
    later(function () {
      mail.classList.add("done");
      paper.hidden = false;
      requestAnimationFrame(function () {
        paper.classList.add("show");
        paper.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      });
      later(function () { mail.classList.add("gone"); }, 650);
    }, 1900);
  });

  /* ---------------------------------------------------------- Screen 5 */
  (function () {
    $("#secretTitle").textContent = C.secretTitle || "A secret wish";
    $("#secretText").textContent = C.secretMessage || "";
    var btn = $("#secretBtn"), box = $("#secret"), t = $("#giftTeddy");

    // little twinkling stars in the background
    var sky = $(".stars"), n = reduce ? 10 : 36;
    for (var i = 0; i < n; i++) {
      var s = el("span", "star");
      s.style.left = rand(2, 98).toFixed(1) + "%"; s.style.top = rand(2, 98).toFixed(1) + "%";
      s.style.setProperty("--s", rand(2, 5).toFixed(1) + "px");
      s.style.setProperty("--dl", "-" + rand(0, 3).toFixed(1) + "s");
      sky.appendChild(s);
    }

    btn.addEventListener("click", function () {
      if (!box.hidden) return;
      btn.setAttribute("aria-expanded", "true");
      t.classList.add("opened", "happy");
      var c = Confetti.centerOf(t);
      Confetti.burst(c.x, c.y, 80);
      later(function () {
        box.hidden = false; box.classList.add("reveal");
        btn.hidden = true;
        box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      }, 800);
    });
  })();

  /* ---------------------------------------------------------- Screen 6 */
  (function () {
    var F = C.finale || {};
    var cake = $("#cake"), msg = $("#finalMsg"), blow = $("#blowBtn"), hint = $("#wishHint");
    var title = $("#finTitle"), teddy = $("#finaleTeddy");
    $("#finalTitle").textContent = F.message || "Happy Birthday!";
    $("#finalSig").textContent = F.signature || "";
    cake.innerHTML = Art.cake(F.candles || 5);

    function candles() { return $$(".candle", cake); }
    function allOut() { return candles().every(function (c) { return c.classList.contains("out"); }); }

    function celebrate() {
      title.textContent = "Wish made ✨";
      hint.hidden = true; blow.hidden = true;
      msg.hidden = false; msg.classList.remove("reveal"); void msg.offsetWidth; msg.classList.add("reveal");
      Teddy.setPose(teddy, "cheer");
      var w = window.innerWidth, h = window.innerHeight;
      Confetti.burst(w * .2, h * .7, 70);
      later(function () { Confetti.burst(w * .8, h * .7, 70); }, 250);
      later(function () { Confetti.burst(w * .5, h * .6, 90); }, 500);
      Confetti.rain(6000);
      later(function () { msg.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }, 700);
    }
    function out(c) {
      if (c.classList.contains("out")) return;
      c.classList.add("out");
      c.setAttribute("aria-label", c.getAttribute("aria-label").replace(/Tap.*$/, "Blown out"));
      if (allOut()) later(celebrate, 500);
    }

    cake.addEventListener("click", function (e) { var c = e.target.closest(".candle"); if (c) out(c); });
    cake.addEventListener("keydown", function (e) {
      var c = e.target.closest && e.target.closest(".candle");
      if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); out(c); }
    });
    blow.addEventListener("click", function () {
      candles().forEach(function (c, i) { setTimeout(function () { out(c); }, reduce ? 0 : i * 170); });
    });
    $("#relightBtn").addEventListener("click", function () {
      candles().forEach(function (c) {
        c.classList.remove("out");
        c.setAttribute("aria-label", c.getAttribute("aria-label").replace(/Blown out$/, "Tap to blow it out"));
      });
      msg.hidden = true; msg.classList.remove("reveal");
      hint.hidden = false; blow.hidden = false;
      title.textContent = "Make a wish…";
      Teddy.setPose(teddy, "banner");
    });
  })();

})();
