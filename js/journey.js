/* ═══════════════════════════════════════════════════════════════════
   THE RECORD OF THE JOURNEY :: js/journey.js
   The Crossover's Phase IV, made real at its smallest reliable size:
   one record gathered from everything the HIA keeps in this browser.

     · the path   which instruments were opened, in order (hub trace)
     · the Åction Card            (Becoming an Åction Figure)
     · PING™ reflections          (the PING™ course, by chapter)
     · BLOOM sessions             (archetype, reflections, stones drawn)
     · Magnetism Theater days     (completed days and their notes)
     · φ Ocean crossings          (the φ chambers)

   Reads only. Nothing leaves the device. The visitor can download the
   record as text or JSON and carry it anywhere. Renders into any
   element marked  data-hia-journey .  Exposes window.HIAJourney.
   Settings, sound switches and MåGNET state stay out of the record.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function json(k) { var v = get(k); if (v == null) return null; try { return JSON.parse(v); } catch (e) { return v; } }
  function keys() { var out = []; try { for (var i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) {} return out; }
  function when(ts) { try { return new Date(ts).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return ''; } }
  // One name per instrument, shared with the hub cards and the Atlas (the page's own title wins)
  var TITLES = {
    'becoming-an-action-figure': 'Becoming an Åction Figure',
    'visceral-resonance-field': 'The Visceral Resonance Field',
    'ping-tm-course': 'PING™: An Introductory Course',
    'pain-creates-stories': 'Pain Creates Stories',
    'HDM_Silent_Treatment': 'The Silent Treatment',
    'resonance-library': 'The Resonance Library',
    'atmospheric-records': 'The Atmospheric Records',
    'sovereign-modes': 'The Sovereign Modes',
    'exploratorium': 'The HDM Exploratorium',
    'phase-state-laboratory': 'The Phase-State Observatory',
    'dodecahedron-explorer': 'The Dodecahedron Explorer',
    'phi-explorer': 'The φ Ocean',
    'many-thinks': 'Many Things Can Be Triangle At Once',
    'disengendered-mathematics': 'Disengendered Mathematics',
    'bloom-explorer': 'BLOOM: An Inner Game',
    'dodecahedral-capstones': 'Dodecahedral Capstones',
    'time-is-a-bloom': 'Time is a Bloom',
    'the-crossover': 'Two Portals, One Field',
    'architecture-of-resonance': 'The Martian Stone Fruit Crumble',
    'dejong-attractor-explorer': 'The De Jong Attractor',
    'phi-mirror': 'The φ Mirror',
    'magnet-theater': 'Magnetism Theater',
    'conscious-pause-timeline': 'Conscious Pause Timeline',
    'twelve-faces': 'The 12 Faces',
    'euclidiating-in-finity': 'How to Euclidiate in Finity',
    'platonic-solids-lab': 'The Transformation Lyre',
    'laboratory': 'The Resonance Laboratory',
    'frequency-resonance-mandala': 'The Frequency Resonance Mandala',
    'fractal-insights-explorer': 'The Fractal Insights Explorer',
    'stoneware-builder': 'The Stoneware Builder',
    'resonance-map': 'The Resonance Map'
  };
  function pretty(path) {
    var segs = String(path).split('/'), last = segs.pop().replace(/\.html$/, '').replace(/-v\d+$/, '');
    if (!last || last === 'index') last = segs.pop() || 'index';
    if (TITLES[last]) return TITLES[last];
    if (last === 'index' || last === 'explorers') return last === 'explorers' ? 'The Lab' : 'The Hub';
    var small = { a: 1, an: 1, the: 1, of: 1, in: 1, is: 1, with: 1, and: 1, to: 1 };
    return last.replace(/[-_]+/g, ' ').split(' ').map(function (w, i) {
      return (i && small[w.toLowerCase()]) ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1);
    }).join(' ').replace(/\bHdm\b/g, 'HDM').replace(/\bPhi\b/g, 'φ');
  }
  function text(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v.trim();
    if (typeof v === 'number' || typeof v === 'boolean') return String(v);
    return '';
  }

  // ── Gather ───────────────────────────────────────────────────────────
  function collect() {
    var rec = { gathered: new Date().toISOString(), path: [], sections: [] };

    var trace = json('hia_visited_v1');
    if (trace && typeof trace === 'object') {
      rec.path = Object.keys(trace).map(function (k) { return { page: k, name: pretty(k), at: trace[k] }; })
        .filter(function (p) { return typeof p.at === 'number'; })
        .sort(function (a, b) { return a.at - b.at; });
    }

    var af = json('hia_action_figure_v1');
    if (af && typeof af === 'object') {
      var lines = [];
      if (af.first) lines.push('First move :: ' + af.first);
      if (af.verb) lines.push('Signature move :: to ' + af.verb);
      if (af.mins) lines.push('Daily micro-Åction :: ' + af.mins + ' minutes (about ' + Math.round(af.mins * 365 / 60) + ' hours a year)');
      if (af.friction) lines.push('Friction named :: ' + af.friction);
      if (af.witness) lines.push('Witness :: ' + af.witness);
      if (af.mind) lines.push('Fully present in my knowing :: ' + af.mind);
      if (af.carried) lines.push('Carried into the day :: yes');
      if (lines.length) rec.sections.push({ title: 'Åction Card', from: 'Becoming an Åction Figure', lines: lines });
    }

    var ping = keys().filter(function (k) { return /^hia_ping_journal_/.test(k); }).sort();
    var pl = ping.map(function (k) { var t = text(get(k)); return t ? 'Chapter ' + k.replace('hia_ping_journal_', '') + ' :: ' + t : ''; }).filter(Boolean);
    if (pl.length) rec.sections.push({ title: 'PING™ reflections', from: 'PING™: An Introductory Course', lines: pl });

    var bl = [];
    var cur = json('bloom_current_session_v1');
    if (cur && typeof cur === 'object') {
      if (cur.archetype) bl.push('Archetype :: ' + (text(cur.archetype) || text(cur.archetype.name) || ''));
      if (cur.bloom_achieved) bl.push('BLOOM reached');
      if (cur.reflections && typeof cur.reflections === 'object') {
        Object.keys(cur.reflections).forEach(function (k) { var t = text(cur.reflections[k]); if (t) bl.push('Reflection (' + k + ') :: ' + t); });
      }
    }
    var stones = json('bloom_session_stones_v1'), draws = json('bloom_session_draws_v1');
    if (Array.isArray(stones) && stones.length) bl.push('Stones placed :: ' + stones.length);
    if (Array.isArray(draws) && draws.length) bl.push('Cards drawn :: ' + draws.length);
    if (bl.length) rec.sections.push({ title: 'BLOOM', from: 'BLOOM', lines: bl });

    var th = [];
    var done = json('tas_theater_completed_days');
    if (Array.isArray(done) && done.length) th.push('Days completed :: ' + done.join(', '));
    keys().filter(function (k) { return /^tas_theater_day_/.test(k); }).sort().forEach(function (k) {
      var d = json(k), t = typeof d === 'string' ? d : (d && (text(d.reflection) || text(d.note) || text(d.text)));
      if (t) th.push('Day ' + k.replace('tas_theater_day_', '') + ' :: ' + t);
    });
    if (th.length) rec.sections.push({ title: 'Magnetism Theater', from: 'Magnetism Theater', lines: th });

    var silo = json('hia_silo_lab_v1');
    if (silo && typeof silo === 'object' && silo.day) {
      var sl = ['Days walked :: ' + silo.day, 'Pain ' + silo.pain + ' · Story ' + silo.story + ' · Unoccupied container ' + Math.max(0, silo.story - silo.pain), 'Crystal walls standing :: ' + silo.walls + ' of 7'];
      if (silo.said) sl.push('Today it feels like :: ' + silo.said);
      rec.sections.push({ title: 'The Silo Lab', from: 'The Silent Treatment :: the Crystal Silo Effect', lines: sl });
    }

    var ph = [];
    var cross = json('phi_chamber_06_crossings');
    if (cross != null) ph.push('Chamber 06 crossings :: ' + (Array.isArray(cross) ? cross.length : text(cross)));
    var sch = json('phi_scholar_v1');
    if (sch && typeof sch === 'object') {
      Object.keys(sch).forEach(function (k) { var t = text(sch[k]); if (t) ph.push(k.replace(/_/g, ' ') + ' :: ' + t); });
    }
    if (ph.length) rec.sections.push({ title: 'φ Ocean', from: 'The φ chambers', lines: ph });

    return rec;
  }

  function asText(rec) {
    var out = ['THE RECORD OF THE JOURNEY :: HDM Insights Academy', 'Gathered ' + when(rec.gathered) + ' from this browser.', ''];
    if (rec.path.length) {
      out.push('INSTRUMENTS OPENED, IN ORDER');
      rec.path.forEach(function (p, i) { out.push((i + 1) + '. ' + p.name + '  (' + when(p.at) + ')'); });
      out.push('');
    }
    rec.sections.forEach(function (s) {
      out.push(s.title.toUpperCase() + '  :: from ' + s.from);
      s.lines.forEach(function (l) { out.push('  ' + l); });
      out.push('');
    });
    out.push('You are not alone.');
    return out.join('\n');
  }

  function download(name, body, type) {
    var blob = new Blob([body], { type: type });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // ── Render ───────────────────────────────────────────────────────────
  function style() {
    if (document.getElementById('hia-journey-css')) return;
    var s = document.createElement('style');
    s.id = 'hia-journey-css';
    s.textContent = [
      '.hia-journey{margin:28px 0 8px;padding:24px;border:1px solid rgba(196,140,80,0.3);border-radius:6px;background:rgba(196,140,80,0.04);font-family:Inter,system-ui,sans-serif;color:rgba(240,234,216,0.86);}',
      '.hia-journey h3{font-family:"Playfair Display",Georgia,serif;font-weight:400;font-size:1.5em;margin:0 0 6px;color:#F0EAD8;}',
      '.hia-journey .hj-lead{margin:0 0 16px;font-size:0.95em;line-height:1.6;color:rgba(240,234,216,0.7);}',
      '.hia-journey ol{margin:0 0 18px;padding-left:1.4em;line-height:1.7;}',
      '.hia-journey ol time{color:rgba(240,234,216,0.5);font-size:0.85em;margin-left:8px;}',
      '.hia-journey .hj-sec{margin:0 0 16px;}',
      '.hia-journey .hj-sec h4{margin:0 0 6px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#C4622D;}',
      '.hia-journey .hj-sec ul{margin:0;padding-left:1.1em;line-height:1.65;}',
      '.hia-journey .hj-empty{font-style:italic;color:rgba(240,234,216,0.6);}',
      '.hia-journey .hj-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;}',
      '.hia-journey button{font:600 11px/1 Inter,system-ui,sans-serif;letter-spacing:0.14em;text-transform:uppercase;padding:12px 16px;border-radius:3px;cursor:pointer;',
      'border:1px solid rgba(196,140,80,0.55);background:rgba(196,140,80,0.1);color:#F0EAD8;}',
      '.hia-journey button:hover,.hia-journey button:focus-visible{background:rgba(196,140,80,0.22);}',
      '.hia-journey .hj-note{margin:12px 0 0;font-size:0.8em;color:rgba(240,234,216,0.5);}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }
  function el(tag, cls, t) { var n = document.createElement(tag); if (cls) n.className = cls; if (t != null) n.textContent = t; return n; }

  function render(host) {
    style();
    var rec = collect();
    while (host.firstChild) host.removeChild(host.firstChild);
    host.classList.add('hia-journey');
    host.setAttribute('aria-live', 'polite');
    host.appendChild(el('h3', null, 'Your record, gathered'));
    host.appendChild(el('p', 'hj-lead', 'Everything the Academy has kept for you in this browser, in one place, in the order you opened it.'));

    if (!rec.path.length && !rec.sections.length) {
      host.appendChild(el('p', 'hj-empty', 'The record is still blank in this browser. Open an instrument from the hub, light a joint of your Åction Figure, or write a PING™ reflection, and the record begins here.'));
    } else {
      if (rec.path.length) {
        var sec = el('div', 'hj-sec'); sec.appendChild(el('h4', null, 'Instruments opened, in order'));
        var ol = el('ol');
        rec.path.forEach(function (p) {
          var li = el('li', null, p.name);
          var t = el('time', null, when(p.at)); t.setAttribute('datetime', new Date(p.at).toISOString());
          li.appendChild(t); ol.appendChild(li);
        });
        sec.appendChild(ol); host.appendChild(sec);
      }
      rec.sections.forEach(function (s) {
        var d = el('div', 'hj-sec'); d.appendChild(el('h4', null, s.title));
        var ul = el('ul'); s.lines.forEach(function (l) { ul.appendChild(el('li', null, l)); });
        d.appendChild(ul); host.appendChild(d);
      });
    }

    var act = el('div', 'hj-actions');
    var bt = el('button', null, 'Download as text'); bt.type = 'button';
    bt.addEventListener('click', function () { download('hia-journey-record.txt', asText(collect()), 'text/plain'); });
    var bj = el('button', null, 'Download as data (JSON)'); bj.type = 'button';
    bj.addEventListener('click', function () { download('hia-journey-record.json', JSON.stringify(collect(), null, 2), 'application/json'); });
    var br = el('button', null, 'Gather again'); br.type = 'button';
    br.addEventListener('click', function () { render(host); });
    act.appendChild(bt); act.appendChild(bj); act.appendChild(br);
    host.appendChild(act);
    host.appendChild(el('p', 'hj-note', 'Read from this browser only. Nothing leaves your device unless you download it.'));
  }

  function mountAll() { document.querySelectorAll('[data-hia-journey]').forEach(render); }
  window.HIAJourney = { collect: collect, asText: asText, render: render, mount: mountAll };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAll); else mountAll();
  if (!window.__hiaJourneyBound) {
    window.__hiaJourneyBound = true;
    (window._originalAddEventListener || EventTarget.prototype.addEventListener).call(document, 'hdm:page-loaded', function () { window.HIAJourney.mount(); });
  }
})();
