/* ═══════════════════════════════════════════════════════════════════
   HIA COMFORT LAYER :: js/comfort.js
   One shared panel that lets each visitor shape the Academy to their
   senses: calm motion, quiet sound, readable text, larger text, soft
   color and a reading line. Choices persist in this browser only.

   Designed with and for visitors with sensory processing differences,
   dyslexia, low vision, vestibular sensitivity, photosensitivity and
   attention differences. Loaded by js/app.js, or directly by pages
   that run without app.js. Safe to load twice.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.HDMComfort) { window.HDMComfort.mount(); return; }

  // Tea on the Moon + Moon Time travel with Comfort, so every page carries them
  (function () {
    if (window.HDMTea || document.getElementById('hdm-tea-js')) return;
    var me = document.currentScript && document.currentScript.src;
    var t = document.createElement('script');
    t.id = 'hdm-tea-js';
    t.src = me ? me.replace(/comfort\.js(\?.*)?$/, 'tea-on-the-moon.js') : '/js/tea-on-the-moon.js';
    (document.head || document.documentElement).appendChild(t);
  })();

  var KEY = 'hia_comfort_v1';
  // app.js purges window/document listeners on every page swap; the comfort
  // layer spans pages, so it binds through the untracked original.
  function on(target, type, fn, opts) {
    (window._originalAddEventListener || EventTarget.prototype.addEventListener).call(target, type, fn, opts);
  }
  var root = document.documentElement;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  var OPTIONS = [
    { id: 'calm',  cls: 'c-calm',  name: 'Calm motion',   hint: 'Stills glow, pulse and flicker, and slows every drawing to half speed.' },
    { id: 'quiet', cls: 'c-quiet', name: 'Quiet sound',   hint: 'Silences every tone, chime and drone.' },
    { id: 'gentle', cls: 'c-gentle', name: 'Gentle sound', hint: 'Every sound 12 dB softer, and the hover chimes rest. The low hum, the two-note arrival on each page, and every instrument you play keep sounding, softly.' },
    { id: 'read',  cls: 'c-read',  name: 'Readable text', hint: 'A clear letterform, upright text, wider spacing, left-aligned lines.' },
    { id: 'large', cls: 'c-large', name: 'Larger text',   hint: 'Raises reading text to a more comfortable size.' },
    { id: 'soft',  cls: 'c-soft',  name: 'Soft color',    hint: 'Lowers saturation and glare for sensitive eyes.' },
    { id: 'line',  cls: 'c-line',  name: 'Reading line',  hint: 'A soft band follows your pointer and holds your place.' }
  ];

  // ── State ──────────────────────────────────────────────────────────
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
  if (typeof state.calm !== 'boolean') state.calm = !!(reduceQuery && reduceQuery.matches);

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  // ── Sound: hold every audio context quiet while Quiet is on ─────────
  var contexts = new Set();
  (function wrapAudio() {
    var Native = window.AudioContext || window.webkitAudioContext;
    if (!Native || Native.__hdmWrapped) return;
    var origResume = Native.prototype.resume;
    Native.prototype.resume = function () {
      contexts.add(this);
      if (state.quiet) return Promise.resolve();
      return origResume.apply(this, arguments);
    };
    function Wrapped() {
      var ctx = new (Function.prototype.bind.apply(Native, [null].concat([].slice.call(arguments))))();
      contexts.add(ctx);
      if (state.quiet && ctx.suspend) ctx.suspend();
      return ctx;
    }
    Wrapped.prototype = Native.prototype;
    Wrapped.__hdmWrapped = true;
    if (window.AudioContext) window.AudioContext = Wrapped;
    if (window.webkitAudioContext) window.webkitAudioContext = Wrapped;
  })();

  function applySound() {
    var q = !!state.quiet;
    try {
      if (window.Tone) {
        var dest = window.Tone.Destination || window.Tone.Master;
        if (dest) dest.mute = q;
        var raw = window.Tone.getContext && window.Tone.getContext().rawContext;
        if (raw) { contexts.add(raw); }
      }
    } catch (e) {}
    contexts.forEach(function (ctx) {
      try {
        if (q && ctx.state === 'running') { ctx.__hdmQuieted = true; ctx.suspend(); }
        else if (!q && ctx.__hdmQuieted) { ctx.__hdmQuieted = false; ctx.resume(); }
      } catch (e) {}
    });
    document.querySelectorAll('audio, video').forEach(function (m) { m.muted = q; });
  }
  on(document, 'play', function (e) {
    if (state.quiet && e.target && 'muted' in e.target) e.target.muted = true;
  }, true);

  // ── Styles ──────────────────────────────────────────────────────────
  var CSS = [
    // Focus is always visible, whatever the page's own styles say
    ':focus-visible { outline: 2px solid #E5A93B !important; outline-offset: 3px !important; }',

    // Calm motion
    'html.c-calm *, html.c-calm *::before, html.c-calm *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; animation-delay: 0s !important; transition-duration: 0.01ms !important; transition-delay: 0s !important; scroll-behavior: auto !important; }',
    'html.c-calm .ambient-glow, html.c-calm .bg-circle, html.c-calm .ping-pulse, html.c-calm .rave-hit { animation: none !important; text-shadow: none !important; transform: none !important; }',
    'html.c-calm #bg-canvas, html.c-calm #dodecahedron-canvas, html.c-calm .bg-canvas { opacity: 0.28 !important; }',

    // Readable text
    'html.c-read body :where(p, li, dd, dt, blockquote, figcaption, label, td, th, a, em, strong, span, div, h1, h2, h3, h4, h5, h6, button, input, textarea, select, summary):not([class*="glyph"]):not(svg *) { font-family: "Atkinson Hyperlegible", Verdana, "Segoe UI", system-ui, sans-serif !important; font-style: normal !important; }',
    'html.c-read body :where(em, i, .hia-movement-verb) { font-weight: 700 !important; color: #E8B04B !important; }',
    'html.c-read body :where(p, li, dd, blockquote) { line-height: 1.75 !important; letter-spacing: 0.012em !important; word-spacing: 0.08em !important; text-align: left !important; hyphens: none !important; }',
    'html.c-read body :where(p, li, dd) { max-width: 68ch; }',

    // Larger text
    'html.c-large body :where(p, li, dd, blockquote, .card-desc, .touch-says, .hia-path-desc, label) { font-size: max(1.16rem, 17px) !important; }',

    // Soft color (on the root element, so fixed elements keep their place)
    'html.c-soft { filter: saturate(0.5) brightness(0.95); }',

    // Reading line
    '#hdm-reading-line { position: fixed; left: 0; right: 0; height: 2.8em; top: -10em; pointer-events: none; z-index: 99990; background: rgba(240, 230, 210, 0.065); border-top: 1px solid rgba(240, 230, 210, 0.14); border-bottom: 1px solid rgba(240, 230, 210, 0.14); display: none; }',
    'html.c-line #hdm-reading-line { display: block; }',

    // The comfort control
    '#hdm-comfort-btn { position: fixed; right: 18px; bottom: 20px; z-index: 100000; display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 16px 0 13px; border-radius: 20px; border: 1px solid rgba(196, 98, 45, 0.35); background: rgba(14, 12, 10, 0.82); color: #F0E6D2; font: 600 12px/1 Inter, system-ui, sans-serif; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; opacity: 0.85; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 4px 18px rgba(0,0,0,0.45); transition: opacity 0.25s ease, border-color 0.25s ease; }',
    '#hdm-comfort-btn:hover, #hdm-comfort-btn:focus-visible, #hdm-comfort-btn[aria-expanded="true"] { opacity: 1; border-color: rgba(196, 98, 45, 0.75); }',
    '#hdm-comfort-btn .hdm-c-mark { font-size: 15px; letter-spacing: 0; line-height: 1; color: #E5A93B; }',
    '#hdm-comfort-btn.is-shaped .hdm-c-mark::after { content: ""; display: inline-block; width: 5px; height: 5px; margin-left: 4px; vertical-align: 6px; border-radius: 50%; background: #C4622D; }',

    '#hdm-comfort-panel { position: fixed; right: 18px; bottom: 70px; z-index: 100001; width: min(360px, calc(100vw - 24px)); max-height: calc(100vh - 100px); overflow: auto; padding: 22px 22px 16px; border-radius: 10px; border: 1px solid rgba(196, 98, 45, 0.35); background: #15100C; color: #F0E6D2; font-family: Inter, system-ui, sans-serif; box-shadow: 0 18px 60px rgba(0,0,0,0.6); }',
    '#hdm-comfort-panel[hidden] { display: none; }',
    '#hdm-comfort-panel h2 { margin: 0 0 4px; font: 400 22px/1.2 "Playfair Display", Georgia, serif; color: #F0E6D2; letter-spacing: 0; text-transform: none; border: 0; padding: 0; }',
    '#hdm-comfort-panel .hdm-c-lead { margin: 0 0 14px; font-size: 13px; line-height: 1.55; color: #B8A890; }',
    '#hdm-comfort-panel ul { list-style: none; margin: 0; padding: 0; }',
    '#hdm-comfort-panel li { margin: 0; border-top: 1px solid rgba(240, 230, 210, 0.08); }',
    '#hdm-comfort-panel button.hdm-c-opt { all: unset; box-sizing: border-box; width: 100%; display: grid; grid-template-columns: 1fr 42px; gap: 4px 14px; align-items: center; padding: 12px 2px; cursor: pointer; }',
    '#hdm-comfort-panel .hdm-c-name { font-size: 14px; font-weight: 600; color: #F0E6D2; }',
    '#hdm-comfort-panel .hdm-c-hint { grid-column: 1; font-size: 12px; line-height: 1.45; color: #B8A890; }',
    '#hdm-comfort-panel .hdm-c-switch { grid-column: 2; grid-row: 1 / span 2; justify-self: end; position: relative; width: 38px; height: 22px; border-radius: 11px; background: rgba(240, 230, 210, 0.14); transition: background 0.2s ease; }',
    '#hdm-comfort-panel .hdm-c-switch::after { content: ""; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #F0E6D2; transition: transform 0.2s ease; }',
    '#hdm-comfort-panel button[aria-checked="true"] .hdm-c-switch { background: #C4622D; }',
    '#hdm-comfort-panel button[aria-checked="true"] .hdm-c-switch::after { transform: translateX(16px); }',
    '#hdm-comfort-panel .hdm-c-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 10px; padding-top: 12px; border-top: 1px solid rgba(240, 230, 210, 0.08); }',
    '#hdm-comfort-panel .hdm-c-note { font-size: 11px; color: #8E806C; line-height: 1.4; }',
    '#hdm-comfort-panel .hdm-c-reset { all: unset; cursor: pointer; font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #C4622D; white-space: nowrap; }',
    '#hdm-comfort-panel .hdm-c-reset:hover { color: #F0E6D2; }',
    '#hdm-comfort-panel .hdm-c-tea { all: unset; box-sizing: border-box; display: block; width: 100%; cursor: pointer; margin: 6px 0 2px; padding: 10px 12px; border: 1px solid rgba(240,230,210,0.16); border-radius: 8px; color: #F0E6D2; font-size: 13px; font-weight: 600; }',
    '#hdm-comfort-panel .hdm-c-tea:hover, #hdm-comfort-panel .hdm-c-tea:focus-visible { border-color: rgba(196,98,45,0.7); }',
    '#hdm-comfort-panel .hdm-c-tea .hdm-c-hint { display: block; font-weight: 400; margin-top: 3px; }',
    '@media (max-width: 640px) { #hdm-comfort-btn { bottom: 64px; right: 12px; padding: 0 12px; } #hdm-comfort-btn .hdm-c-word { display: none; } #hdm-comfort-panel { right: 12px; bottom: 112px; } }',
    '@media print { #hdm-comfort-btn, #hdm-comfort-panel, #hdm-reading-line { display: none !important; } }'
  ].join('\n');

  function ensureStyle() {
    if (document.getElementById('hdm-comfort-css')) return;
    var s = document.createElement('style');
    s.id = 'hdm-comfort-css';
    s.textContent = CSS;
    (document.head || root).appendChild(s);
  }

  function ensureFont() {
    if (!state.read || document.getElementById('hdm-comfort-font')) return;
    var l = document.createElement('link');
    l.id = 'hdm-comfort-font';
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap';
    (document.head || root).appendChild(l);
  }

  function applyClasses() {
    OPTIONS.forEach(function (o) { root.classList.toggle(o.cls, !!state[o.id]); });
    ensureFont();
    var btn = document.getElementById('hdm-comfort-btn');
    if (btn) btn.classList.toggle('is-shaped', OPTIONS.some(function (o) { return !!state[o.id]; }));
  }

  function applyAll() {
    ensureStyle();
    applyClasses();
    applySound();
    window.HDMComfort.calm = !!state.calm;
    window.HDMComfort.quiet = !!state.quiet;
    try { document.dispatchEvent(new CustomEvent('hdm:comfort', { detail: Object.assign({}, state) })); } catch (e) {}
  }

  // ── Keyboard bridge ─────────────────────────────────────────────────
  // Any non-native control marked role="button" answers Enter and Space the way a button does.
  on(document, 'keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (!t || !t.getAttribute || t.getAttribute('role') !== 'button') return;
    if (/^(BUTTON|A|INPUT|TEXTAREA|SELECT|SUMMARY)$/.test(t.tagName) || t.id === 'metronome-canvas') return;
    if (e.defaultPrevented) return;
    e.preventDefault();
    if (!e.repeat) t.click ? t.click() : t.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });

  // Controls built for a mouse alone gain a keyboard door: inline onclick
  // elements, and the instruments whose shapes are clickable (BLOOM's chambers).
  function dressControls() {
    var natives = /^(BUTTON|A|INPUT|TEXTAREA|SELECT|SUMMARY|LABEL|BODY|HTML)$/;
    document.querySelectorAll('[onclick]').forEach(function (n) {
      if (natives.test(n.tagName) || n.hasAttribute('tabindex')) return;
      n.setAttribute('tabindex', '0');
      if (!n.getAttribute('role')) n.setAttribute('role', 'button');
    });
    document.querySelectorAll('svg .chamber-node').forEach(function (g, i) {
      if (g.hasAttribute('tabindex')) return;
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      var t = g.querySelector('title');
      if (!g.getAttribute('aria-label')) g.setAttribute('aria-label', t ? t.textContent : 'Face ' + (g.id.replace(/\D+/g, '') || i + 1));
    });
  }

  // ── The trace :: each instrument opened, in the order first found ───
  function recordVisit() {
    try {
      var k = location.pathname.replace(/^\/+/, '').replace(/\.html$/, '');
      if (!k || k === 'index') return;                  // the hub itself is the starting place
      var v = JSON.parse(localStorage.getItem('hia_visited_v1') || '{}') || {};
      if (!v[k]) { v[k] = Date.now(); localStorage.setItem('hia_visited_v1', JSON.stringify(v)); }
    } catch (e) {}
  }
  recordVisit();
  on(document, 'hdm:page-loaded', recordVisit);

  // ── Reading line ────────────────────────────────────────────────────
  var lineY = -100, lineFrame = 0;
  function placeLine() {
    lineFrame = 0;
    var el = document.getElementById('hdm-reading-line');
    if (el) el.style.top = (lineY - el.offsetHeight / 2) + 'px';
  }
  function trackLine(y) {
    if (!state.line) return;
    lineY = y;
    if (!lineFrame) lineFrame = requestAnimationFrame(placeLine);
  }
  on(window, 'pointermove', function (e) { trackLine(e.clientY); }, { passive: true });
  on(window, 'touchstart', function (e) { if (e.touches[0]) trackLine(e.touches[0].clientY); }, { passive: true });

  // ── Panel ───────────────────────────────────────────────────────────
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text) n.textContent = text;
    return n;
  }

  function build() {
    if (!document.body) return;
    ensureStyle();
    dressControls();
    // instruments that draw their controls later are dressed as they appear
    if (window.MutationObserver && !document.body.__hdmDressing) {
      document.body.__hdmDressing = true;
      var pending = 0;
      new MutationObserver(function () {
        if (pending) return;
        pending = setTimeout(function () { pending = 0; dressControls(); }, 400);
      }).observe(document.body, { childList: true, subtree: true });
    }

    if (!document.getElementById('hdm-reading-line')) {
      document.body.appendChild(el('div', { id: 'hdm-reading-line', 'aria-hidden': 'true' }));
    }
    if (document.getElementById('hdm-comfort-btn')) { applyClasses(); return; }

    var btn = el('button', { id: 'hdm-comfort-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'hdm-comfort-panel', title: 'Comfort settings' });
    btn.appendChild(el('span', { class: 'hdm-c-mark', 'aria-hidden': 'true' }, '◐'));
    btn.appendChild(el('span', { class: 'hdm-c-word' }, 'Comfort'));

    var panel = el('div', { id: 'hdm-comfort-panel', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'hdm-comfort-title' });
    panel.hidden = true;
    panel.appendChild(el('h2', { id: 'hdm-comfort-title' }, 'Comfort'));
    panel.appendChild(el('p', { class: 'hdm-c-lead' }, 'Shape the Academy to your senses. Every instrument stays open to you in any setting.'));

    var list = el('ul');
    OPTIONS.forEach(function (o) {
      var li = el('li');
      var b = el('button', { type: 'button', class: 'hdm-c-opt', role: 'switch', 'aria-checked': String(!!state[o.id]), 'data-opt': o.id });
      b.appendChild(el('span', { class: 'hdm-c-name' }, o.name));
      b.appendChild(el('span', { class: 'hdm-c-switch', 'aria-hidden': 'true' }));
      b.appendChild(el('span', { class: 'hdm-c-hint' }, o.hint));
      b.addEventListener('click', function () {
        state[o.id] = !state[o.id];
        b.setAttribute('aria-checked', String(state[o.id]));
        save(); applyAll();
      });
      li.appendChild(b);
      list.appendChild(li);
    });
    panel.appendChild(list);

    var tea = el('button', { type: 'button', class: 'hdm-c-tea' });
    tea.appendChild(el('span', { 'aria-hidden': 'true' }, '⊙ '));
    tea.appendChild(document.createTextNode('Tea on the Moon'));
    tea.appendChild(el('span', { class: 'hdm-c-hint' }, 'Sixty seconds of stillness. Return or Escape brings you back at any moment.'));
    tea.addEventListener('click', function () { close(false); if (window.HDMTea) window.HDMTea.begin(); });
    panel.appendChild(tea);

    var foot = el('div', { class: 'hdm-c-foot' });
    foot.appendChild(el('span', { class: 'hdm-c-note' }, 'Saved in this browser only.'));
    var reset = el('button', { type: 'button', class: 'hdm-c-reset' }, 'Return to defaults');
    reset.addEventListener('click', function () {
      state = { calm: !!(reduceQuery && reduceQuery.matches) };
      panel.querySelectorAll('[data-opt]').forEach(function (b) { b.setAttribute('aria-checked', String(!!state[b.getAttribute('data-opt')])); });
      save(); applyAll();
    });
    foot.appendChild(reset);
    panel.appendChild(foot);

    function open() {
      panel.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      var first = panel.querySelector('[data-opt]');
      if (first) first.focus();
    }
    function close(returnFocus) {
      if (panel.hidden) return;
      panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (returnFocus) btn.focus();
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); panel.hidden ? open() : close(true); });
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); close(true); } });
    document.addEventListener('click', function () { close(false); });  // per page: purged with the page

    document.body.appendChild(btn);
    document.body.appendChild(panel);
    applyClasses();
  }

  window.HDMComfort = {
    get: function (id) { return !!state[id]; },
    calm: !!state.calm,
    quiet: !!state.quiet,
    mount: build
  };

  // Apply before first paint where possible, then build the control.
  ensureStyle();
  applyClasses();
  if (document.readyState === 'loading') on(document, 'DOMContentLoaded', function () { build(); applyAll(); });
  else { build(); applyAll(); }

  // PJAX swaps the body: rebuild the control on every arrival.
  on(document, 'hdm:page-loaded', function () { ensureStyle(); build(); applyAll(); });
  // A late-loading Tone.js still hears the Quiet setting.
  on(window, 'load', applySound);
  on(document, 'pointerdown', function () { if (state.quiet) setTimeout(applySound, 50); }, true);
})();
