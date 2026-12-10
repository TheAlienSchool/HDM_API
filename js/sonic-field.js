/* ═══════════════════════════════════════════════════════════════════
   HIA SONIC FIELD :: js/sonic-field.js
   One tuning for the whole Academy. Every tone the shared engine plays
   comes from a single just-intonation lattice on 144 Hz, and every
   tone carries data about where the visitor is and where they move.

   THE LATTICE      144 Hz × the just pentatonic 1 · 9/8 · 5/4 · 3/2 · 5/3
   THE FOUR MOVEMENTS spell one ascending chord, one turn of the spiral:
                    Notice 1 (144) · Name 5/4 (180) · Measure 3/2 (216)
                    Live 2 (288), the octave of Notice: home, one turn up.
   WHAT EACH SOUND MEANS
     drone     the movement you stand in (on the hub, the one in view)
     hover     position: left-to-right across the screen climbs the scale
     press     destination: a link pings the root of the movement it opens
     arrival   a two-note cadence from the last movement to this one
     sliders   step through the lattice; 61.8% sounds the golden tone
     breath    the drone's filter opens and closes at 0.1 Hz, six breaths
               a minute, the rhythm of the Metronome of Safety
   Loaded by js/app.js. Respects the Comfort panel (quiet, gentle).
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.HIASonic) return;

  var ROOT = 144;
  var PHI = 1.6180339887;
  var PENTA = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3];
  var MOVES = {
    notice:  { ratio: 1,     name: 'Notice' },
    name:    { ratio: 5 / 4, name: 'Name' },
    measure: { ratio: 3 / 2, name: 'Measure' },
    live:    { ratio: 2,     name: 'Live' }
  };

  // Where each page sits in the four movements (mirrors the Map's atlas)
  var PAGE_MOVES = [
    [/becoming-an-action-figure|visceral-resonance|ping-tm-course|magnet-theater|conscious-pause/, 'notice'],
    [/pain-creates-stories|silent_treatment|resonance-library|atmospheric-records|sovereign-modes|twelve-faces|euclidiating/, 'name'],
    [/exploratorium|phase-state|dodecahedron-explorer|many-thinks|phi-|platonic|dejong|de-jong|laboratory|frequency-resonance|fractal-insights|disengendered|explorers\/(index\.html)?$/, 'measure'],
    [/bloom|capstones|stoneware|time-is-a-bloom|crossover|architecture-of-resonance/, 'live']
  ];

  function movementOfPath(path) {
    path = (path || '').toLowerCase();
    for (var i = 0; i < PAGE_MOVES.length; i++) if (PAGE_MOVES[i][0].test(path)) return PAGE_MOVES[i][1];
    return 'notice';   // the hub and the Map rest on the root
  }
  function rootHz(move) { return ROOT * (MOVES[move] || MOVES.notice).ratio; }

  // Two octaves of the lattice, for sliders: 144 … 576
  var LADDER = [];
  [1, 2, 4].forEach(function (oct) { PENTA.forEach(function (r) { var f = ROOT * r * oct; if (f <= ROOT * 4 + 0.01) LADDER.push(f); }); });

  var app = null, T = null, arrival = null, breathOsc = null, breathGain = null, octaveOsc = null;
  var current = movementOfPath(location.pathname);
  var hubObserver = null;
  var lastHover = 0;

  function comfort(id) { return !!(window.HDMComfort && window.HDMComfort.get && window.HDMComfort.get(id)); }
  function quiet() { return comfort('quiet'); }
  function gentle() { return comfort('gentle'); }
  function ready() { return !!(app && app.toneReady && T && app.hoverChime); }

  // ── Mapping functions used by app.js ─────────────────────────────────
  function chimeBase(move) { return rootHz(move || current) * 2; }   // 288 · 360 · 432 · 576

  function hoverHz(el) {
    var r = el.getBoundingClientRect();
    var x = (r.left + r.width / 2) / Math.max(1, window.innerWidth);
    var deg = Math.max(0, Math.min(4, Math.floor(x * 5)));
    return chimeBase() * PENTA[deg];
  }

  function destinationOf(el) {
    var a = el.closest && el.closest('a[href]');
    if (!a) return null;
    var href = a.getAttribute('href') || '';
    if (/^(#|mailto:|tel:|javascript:)/i.test(href)) return null;
    try { return new URL(href, location.href).pathname; } catch (e) { return null; }
  }

  function pingHz(el) {
    var dest = destinationOf(el);
    return rootHz(dest ? movementOfPath(dest) : current) / 2;     // 72 · 90 · 108 · 144
  }

  function sliderHz(percent) {
    var i = Math.round(Math.max(0, Math.min(1, percent)) * (LADDER.length - 1));
    return LADDER[i];
  }
  function goldenHz() { return rootHz(current) * PHI; }

  // ── Voices ───────────────────────────────────────────────────────────
  function build() {
    if (arrival || !ready()) return;
    var out = app.globalReverb || T.Destination;
    arrival = new T.PolySynth(T.Synth, {
      oscillator: { type: 'sine' },
      envelope: { attack: 0.08, decay: 0.9, sustain: 0.15, release: 2.4 },
      volume: -26
    }).connect(out);

    // The Live movement adds the octave partial: home, one turn up the spiral
    octaveOsc = new T.Oscillator({ frequency: ROOT * 2, type: 'sine', volume: -Infinity }).start();
    if (app.globalFilter) octaveOsc.connect(app.globalFilter); else octaveOsc.connect(out);

    // The Metronome of Safety: a breath tone that swells with the 10-second cycle
    breathGain = new T.Gain(0).connect(out);
    breathOsc = new T.Oscillator({ frequency: ROOT, type: 'sine', volume: -14 }).connect(breathGain).start();

    // A gentle ceiling on the whole mix
    try {
      if (!T.Destination.__hiaLimited) {
        T.Destination.chain(new T.Limiter(-1.5));
        T.Destination.__hiaLimited = true;
      }
    } catch (e) {}
    applyLevel();
  }

  function applyLevel() {
    if (!T) return;
    try {
      // app.js sets a +4.5 dB preamp; Gentle sets the whole field 12 dB softer
      T.Destination.volume.rampTo(gentle() ? -7.5 : 4.5, 0.6);
    } catch (e) {}
  }

  // ── The field moves with the visitor ─────────────────────────────────
  function setMovement(move, opts) {
    opts = opts || {};
    var prev = current;
    current = move;
    if (!ready()) return;
    var hz = rootHz(move);
    try {
      if (app.globalDrone) app.globalDrone.frequency.rampTo(move === 'live' ? ROOT : hz, 3);
      if (octaveOsc) octaveOsc.volume.rampTo(move === 'live' ? -38 : -Infinity, 3);
      if (app.hoverChime) app.hoverChime.frequency.rampTo(chimeBase(move), 1.618);
      if (breathOsc) breathOsc.frequency.rampTo(move === 'live' ? ROOT : hz, 1);
    } catch (e) {}
    if (opts.cadence && prev !== move) cadence(prev, move);
  }

  function cadence(from, to) {
    if (!arrival || quiet()) return;
    try {
      var now = T.now();
      arrival.triggerAttackRelease(chimeBase(from), '8n', now, 0.35);
      arrival.triggerAttackRelease(chimeBase(to), '4n', now + 0.32, 0.45);
    } catch (e) {}
  }

  // On the hub, the movement in view sets the drone: scrolling is a chord progression
  function watchHub() {
    if (hubObserver) { hubObserver.disconnect(); hubObserver = null; }
    var sections = document.querySelectorAll('.hia-movement[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;
    hubObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && MOVES[en.target.id] && en.target.id !== current) setMovement(en.target.id, { cadence: true });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach(function (s) { hubObserver.observe(s); });
  }

  // ── Breath tone for the Metronome of Safety (hub) ────────────────────
  var breathTimer = null;
  function breathStart() {
    if (!ready() || quiet() || !breathGain) return;
    clearInterval(breathTimer);
    breathTimer = setInterval(function () {
      var phase = (Date.now() / 10000) % 1;                      // same clock the canvas draws
      var pulse = 0.5 + 0.5 * Math.sin(phase * 2 * Math.PI - Math.PI / 2);
      try { breathGain.gain.rampTo(0.04 + pulse * 0.22, 0.12); } catch (e) {}
    }, 100);
  }
  function breathEnd() {
    clearInterval(breathTimer); breathTimer = null;
    try { if (breathGain) breathGain.gain.rampTo(0, 1.2); } catch (e) {}
  }

  // Bound once for the whole visit (app.js purges ordinary page listeners)
  var on = function (t, type, fn, o) { (window._originalAddEventListener || EventTarget.prototype.addEventListener).call(t, type, fn, o); };
  on(document, 'pointerdown', function (e) { if (e.target && e.target.id === 'metronome-canvas') breathStart(); }, true);
  ['pointerup', 'pointercancel'].forEach(function (t) { on(document, t, function () { if (breathTimer) breathEnd(); }, true); });
  on(document, 'pointerout', function (e) { if (breathTimer && e.target && e.target.id === 'metronome-canvas') breathEnd(); }, true);

  on(document, 'hdm:page-loaded', function () {
    setMovement(movementOfPath(location.pathname), { cadence: true });
    watchHub();
  });
  on(document, 'hdm:comfort', applyLevel);

  window.HIASonic = {
    ROOT: ROOT, PENTA: PENTA, LADDER: LADDER,
    movementOfPath: movementOfPath, rootHz: rootHz,
    get movement() { return current; },
    hoverHz: hoverHz, pingHz: pingHz, sliderHz: sliderHz, goldenHz: goldenHz,
    allowHover: function () {
      if (gentle() || quiet()) return false;
      var now = performance.now();
      if (now - lastHover < 90) return false;                    // a scale, never a smear
      lastHover = now; return true;
    },
    attach: function (ecosystem) {
      app = ecosystem; T = window.Tone;
      build();
      setMovement(movementOfPath(location.pathname));
      watchHub();
    },
    retune: function () { setMovement(movementOfPath(location.pathname)); }
  };

  if (window.hdmApp && window.hdmApp.toneReady) window.HIASonic.attach(window.hdmApp);
  if (document.readyState === 'loading') on(document, 'DOMContentLoaded', watchHub); else watchHub();
})();
