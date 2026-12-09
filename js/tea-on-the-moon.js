/* ═══════════════════════════════════════════════════════════════════
   TEA ON THE MOON + MOON TIME :: js/tea-on-the-moon.js
   Loaded by js/comfort.js on every page of the HIA.

   TEA ON THE MOON   One shared stillness for the whole Academy: sixty
                     seconds, one low tone (72 Hz, the lattice root an
                     octave down), and always a clean way home:
                       · the Return button (focused from the first moment)
                       · Escape
                       · the page changing, or the sixty seconds ending
                     Every ⊙ node on every page opens this same room, and
                     the Comfort panel carries a door to it everywhere.

   MOON TIME         With Calm motion on, the Academy's clock runs at half
                     speed: every canvas animation receives a slower
                     time and half the frames, so drawings drift instead
                     of race. Turning Calm off returns to Earth time
                     gradually, so nothing lurches.
                     One clock inside every frame: while a frame draws,
                     performance.now() and Date.now() read the same Moon
                     Time the frame receives, so an animation that keeps
                     its own clock slows in step. Outside frames (clicks,
                     timers, input) both clocks keep Earth time, so
                     durations, debounces and gestures stay exact.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.HDMTea) return;

  var on = function (t, type, fn, o) { (window._originalAddEventListener || EventTarget.prototype.addEventListener).call(t, type, fn, o); };
  var nativeRAF = window.requestAnimationFrame.bind(window);
  var nativeCAF = window.cancelAnimationFrame.bind(window);
  var nativeNow = performance.now.bind(performance);
  var nativeDateNow = Date.now;

  // ── MOON TIME ────────────────────────────────────────────────────────
  var rate = 1, base = 0, anchor = 0, offset = false;
  function dilated(t) {
    if (!offset) return t;
    var d = base + (t - anchor) * rate;
    if (rate > 1 && d >= t) { offset = false; rate = 1; return t; }   // caught up with Earth time
    return d;
  }
  function setRate(r) {
    var now = nativeNow();
    var d = dilated(now);
    base = d; anchor = now; offset = true;
    rate = (r === 1 && d < now) ? 1.5 : r;   // return to Earth time at 1.5×, then step aside
    if (rate === 1) offset = false;
  }
  function calm() { return !!(window.HDMComfort && window.HDMComfort.calm); }
  function skip(t) { return rate < 1 && Math.round(t / (1000 / 60)) % 2 === 1; }

  // Inside a frame, the page's clocks agree with the frame's Moon Time
  var inFrame = 0;
  try {
    performance.now = function () { var n = nativeNow(); return (inFrame && offset) ? dilated(n) : n; };
    Date.now = function () { var n = nativeDateNow(); if (!inFrame || !offset) return n; var p = nativeNow(); return Math.round(n - (p - dilated(p))); };
  } catch (e) {}

  var ids = new Map(), seq = 0;
  window.requestAnimationFrame = function (cb) {
    if (!offset && rate === 1) return nativeRAF(cb);
    var id = 'm' + (++seq);
    var run = function (t) {
      if (skip(t)) { ids.set(id, nativeRAF(run)); return; }
      ids.delete(id);
      var d = dilated(t);
      inFrame++;
      try { cb(d); } finally { inFrame--; }
    };
    ids.set(id, nativeRAF(run));
    return id;
  };
  window.cancelAnimationFrame = function (id) {
    if (typeof id === 'string' && ids.has(id)) { nativeCAF(ids.get(id)); ids.delete(id); return; }
    nativeCAF(id);
  };
  function syncMoonTime() {
    var want = calm() ? 0.5 : 1;
    if (want === 0.5 && rate !== 0.5) setRate(0.5);
    else if (want === 1 && rate === 0.5) setRate(1);
  }
  on(document, 'hdm:comfort', syncMoonTime);
  syncMoonTime();

  // ── TEA ON THE MOON ──────────────────────────────────────────────────
  var SECONDS = 60;
  var room = null, timer = null, left = 0, voice = null, returnTo = null;

  function quiet() { return !!(window.HDMComfort && window.HDMComfort.quiet); }

  function style() {
    if (document.getElementById('hdm-tea-css')) return;
    var s = document.createElement('style');
    s.id = 'hdm-tea-css';
    s.textContent = [
      '#hdm-tea{position:fixed;inset:0;z-index:2147483600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;',
      'background:rgba(5,4,3,0.985);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:rgba(240,234,216,0.78);font-family:Inter,system-ui,sans-serif;opacity:0;transition:opacity 1.6s ease;}',
      '#hdm-tea.is-open{opacity:1;}',
      '#hdm-tea .tea-moon{width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 38% 36%,rgba(240,234,216,0.9),rgba(196,170,130,0.55) 55%,rgba(120,100,80,0.25) 75%,transparent 76%);',
      'box-shadow:0 0 60px rgba(240,234,216,0.12);animation:hdmTeaBreath 10s ease-in-out infinite;}',
      '@keyframes hdmTeaBreath{0%,100%{transform:scale(0.92);opacity:0.75}50%{transform:scale(1.04);opacity:1}}',
      'html.c-calm #hdm-tea .tea-moon{animation:none;}',
      '#hdm-tea .tea-count{font-size:12px;letter-spacing:0.42em;text-transform:uppercase;font-variant-numeric:tabular-nums;}',
      '#hdm-tea .tea-line{max-width:30ch;text-align:center;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:18px;line-height:1.6;color:rgba(240,234,216,0.62);margin:0;}',
      '#hdm-tea .tea-return{margin-top:6px;font:600 12px/1 Inter,system-ui,sans-serif;letter-spacing:0.18em;text-transform:uppercase;color:rgba(240,234,216,0.9);',
      'background:transparent;border:1px solid rgba(240,234,216,0.35);border-radius:999px;padding:14px 26px;cursor:pointer;transition:border-color .3s,background .3s;}',
      '#hdm-tea .tea-return:hover,#hdm-tea .tea-return:focus-visible{border-color:rgba(232,165,92,0.9);background:rgba(232,165,92,0.1);outline:none;}',
      '#hdm-tea .tea-hint{font-size:11px;letter-spacing:0.08em;color:rgba(240,234,216,0.4);margin:0;}',
      '#hdm-tea .tea-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }

  function sound(start) {
    if (start) {
      if (quiet() || !window.Tone) return;
      try {
        if (window.Tone.context && window.Tone.context.state !== 'running') window.Tone.start();
        voice = new window.Tone.FMSynth({
          harmonicity: 0.5, modulationIndex: 1.2,
          oscillator: { type: 'sine' }, modulation: { type: 'sine' },
          envelope: { attack: 4, decay: 0, sustain: 1, release: 6 }, volume: -16
        }).toDestination();
        voice.triggerAttack(72);
      } catch (e) { voice = null; }
    } else if (voice) {
      var v = voice; voice = null;
      try { v.triggerRelease(); } catch (e) {}
      setTimeout(function () { try { v.dispose(); } catch (e) {} }, 6500);
    }
  }

  function begin() {
    if (room) { var b = room.querySelector('.tea-return'); if (b) b.focus(); return; }
    style();
    returnTo = document.activeElement;
    left = SECONDS;

    room = document.createElement('div');
    room.id = 'hdm-tea';
    room.setAttribute('role', 'dialog');
    room.setAttribute('aria-modal', 'true');
    room.setAttribute('aria-labelledby', 'hdm-tea-title');
    room.innerHTML =
      '<h2 id="hdm-tea-title" class="tea-sr">Tea on the Moon, sixty seconds of stillness</h2>' +
      '<div class="tea-moon" aria-hidden="true"></div>' +
      '<div class="tea-count" aria-hidden="true">Tea on the Moon :: ' + SECONDS + '</div>' +
      '<p class="tea-line">Sixty seconds of stillness. Breathe with the moon. You may return whenever you choose.</p>' +
      '<button type="button" class="tea-return">Return</button>' +
      '<p class="tea-hint">Escape also returns you.</p>' +
      '<p class="tea-sr" aria-live="polite"></p>';
    document.body.appendChild(room);

    var btn = room.querySelector('.tea-return');
    btn.addEventListener('click', function () { end(); });
    room.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); end(); }
      if (e.key === 'Tab') { e.preventDefault(); btn.focus(); }   // focus stays with the way home
    });
    nativeRAF(function () { room && room.classList.add('is-open'); });
    btn.focus();
    sound(true);

    var count = room.querySelector('.tea-count'), sr = room.querySelector('.tea-sr[aria-live]');
    timer = setInterval(function () {
      left--;
      if (count) count.textContent = 'Tea on the Moon :: ' + left;
      if (sr && left > 0 && left % 15 === 0) sr.textContent = left + ' seconds of stillness remain.';
      if (left <= 0) end(true);
    }, 1000);
  }

  function end(completed) {
    if (!room) return;
    clearInterval(timer); timer = null;
    sound(false);
    var r = room; room = null;
    var line = r.querySelector('.tea-line');
    if (completed && line) line.textContent = 'Welcome back.';
    r.classList.remove('is-open');
    setTimeout(function () { if (r.parentNode) r.parentNode.removeChild(r); }, completed ? 1400 : 500);
    try { if (returnTo && returnTo.focus && document.contains(returnTo)) returnTo.focus(); } catch (e) {}
    returnTo = null;
  }

  // Every ⊙ node, on every page, opens this one room (its own page script is
  // set aside, so every Tea on the Moon carries the same ways home).
  on(document, 'click', function (e) {
    var node = e.target && e.target.closest && e.target.closest('.stillness-node');
    if (!node) return;
    e.preventDefault(); e.stopPropagation();
    begin();
  }, true);
  on(document, 'keydown', function (e) {
    if (room && e.key === 'Escape') { e.preventDefault(); end(); return; }
    var node = e.target && e.target.classList && e.target.classList.contains('stillness-node');
    if (node && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); begin(); }
  }, true);
  // A ⊙ node is a control: reachable by keyboard and named for screen readers.
  function dress() {
    document.querySelectorAll('.stillness-node').forEach(function (n) {
      if (!n.hasAttribute('tabindex')) n.setAttribute('tabindex', '0');
      n.setAttribute('role', 'button');
      n.setAttribute('aria-label', 'Tea on the Moon: sixty seconds of stillness');
    });
  }
  on(document, 'hdm:page-loaded', function () { end(); dress(); });
  on(window, 'pagehide', function () { end(); });
  if (document.readyState === 'loading') on(document, 'DOMContentLoaded', dress); else dress();

  window.HDMTea = { begin: begin, end: end, get open() { return !!room; } };
  try { window.initiateStillness = begin; } catch (e) {}   // some pages lock their own; the ⊙ click route covers them
})();
