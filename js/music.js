/* ==========================================================================
   music.js — an original music-box lullaby, generated live with the Web Audio
   API. No audio files, no licences, no downloads.
   It only starts after a tap/click (browsers require that), fades in and out
   smoothly, and loops forever.
   ========================================================================== */
(function () {
  "use strict";

  var AC = window.AudioContext || window.webkitAudioContext;
  var BPM = 76, BEAT = 60 / BPM;

  // Chords (MIDI) used for the soft rolling bass.
  var CH = { C: [48, 52, 55], Am: [45, 48, 52], F: [41, 45, 48], G: [43, 47, 50] };
  var PROG = ["C", "C", "Am", "Am", "F", "F", "G", "C", "C", "C", "Am", "Am", "F", "F", "G", "C"];

  // Melody: one array per 3-beat bar of [midi note (0 = rest), beats].
  var BARS = [
    [[76, 1], [79, 1], [76, 1]], [[74, 1.5], [72, 1.5]],
    [[72, 1], [76, 1], [81, 1]], [[79, 2], [76, 1]],
    [[81, 1], [77, 1], [81, 1]], [[79, 1.5], [76, 1.5]],
    [[74, 1], [79, 1], [74, 1]], [[72, 3]],
    [[79, 1], [84, 1], [79, 1]], [[76, 1.5], [72, 1.5]],
    [[81, 1], [79, 1], [76, 1]], [[74, 2], [72, 1]],
    [[77, 1], [81, 1], [84, 1]], [[81, 1.5], [77, 1.5]],
    [[79, 1], [74, 1], [71, 1]], [[72, 2.5], [0, 0.5]]
  ];
  var LOOP_BEATS = BARS.length * 3;

  var EVENTS = [];
  BARS.forEach(function (bar, b) {
    var t = b * 3;
    bar.forEach(function (n) {
      if (n[0]) EVENTS.push({ t: t, m: n[0], d: Math.max(1.4, n[1] * BEAT * 1.3), k: "mel" });
      t += n[1];
    });
    var c = CH[PROG[b]];
    for (var k = 0; k < 3; k++) EVENTS.push({ t: b * 3 + k, m: c[k], d: 1.5, k: "bass" });
  });
  EVENTS.sort(function (a, b) { return a.t - b.t; });

  var ctx, master, bus, timer, closeTimer;
  var playing = false, cursor = 0, loopStart = 0, vol = 0.55;
  var listeners = [];

  function emit() { listeners.forEach(function (fn) { try { fn(playing); } catch (e) {} }); }

  function build() {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    bus = ctx.createGain();

    var delay = ctx.createDelay(1.0); delay.delayTime.value = BEAT * 0.75;
    var fb = ctx.createGain(); fb.gain.value = 0.34;
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400;
    var wet = ctx.createGain(); wet.gain.value = 0.38;

    bus.connect(master);
    bus.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(wet); wet.connect(master);
    master.connect(ctx.destination);
  }

  function note(midi, when, dur, kind) {
    var f = 440 * Math.pow(2, (midi - 69) / 12);
    var g = ctx.createGain();
    var o = ctx.createOscillator();
    o.type = "sine"; o.frequency.value = f;

    var peak = kind === "mel" ? 0.2 : 0.11;
    var attack = kind === "mel" ? 0.006 : 0.04;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(peak, when + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g); g.connect(bus);
    o.start(when); o.stop(when + dur + 0.05);

    if (kind === "mel") { // bell-like overtone gives the music-box sparkle
      var o2 = ctx.createOscillator(), g2 = ctx.createGain();
      o2.type = "triangle"; o2.frequency.value = f * 3;
      g2.gain.setValueAtTime(0.0001, when);
      g2.gain.linearRampToValueAtTime(0.045, when + 0.004);
      g2.gain.exponentialRampToValueAtTime(0.0001, when + dur * 0.35);
      o2.connect(g2); g2.connect(bus);
      o2.start(when); o2.stop(when + dur * 0.4);
    }
  }

  function tick() {
    if (!ctx) return;
    var horizon = ctx.currentTime + 0.7;
    for (;;) {
      var ev = EVENTS[cursor];
      var when = loopStart + ev.t * BEAT;
      if (when > horizon) break;
      if (when >= ctx.currentTime - 0.05) note(ev.m, when, ev.d, ev.k);
      cursor++;
      if (cursor >= EVENTS.length) { cursor = 0; loopStart += LOOP_BEATS * BEAT; }
    }
  }

  var Music = {
    supported: !!AC,
    get playing() { return playing; },

    start: function () {
      if (!AC) return;
      try {
        if (!ctx) { build(); cursor = 0; loopStart = ctx.currentTime + 0.2; }
        clearTimeout(closeTimer);
        if (ctx.state === "suspended") ctx.resume();
        playing = true;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(vol, ctx.currentTime, 0.45);
        if (!timer) timer = setInterval(tick, 120);
        tick();
      } catch (e) { playing = false; }
      emit();
    },

    pause: function () {
      if (!ctx) return;
      playing = false;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () { if (!playing && ctx) ctx.suspend(); }, 900);
      emit();
    },

    toggle: function () { playing ? Music.pause() : Music.start(); },

    setVolume: function (v) {
      vol = Math.max(0, Math.min(1, +v || 0));
      if (ctx && playing) master.gain.setTargetAtTime(vol, ctx.currentTime, 0.12);
    },

    onChange: function (fn) { listeners.push(fn); }
  };

  // Be polite: silence when the tab is hidden, continue when it returns.
  document.addEventListener("visibilitychange", function () {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (playing) ctx.resume();
  });

  window.Music = Music;
})();
