// Stage 0 :: the glossary's nervous system, generated.
// Reads the glossary, its echoes, the five variable seeds and the Map's atlas;
// writes active-insights/glossary-graph.json (nodes + edges) and
// active-insights/glossary-graph.mmd (a Mermaid view of the same spine).
// Run from the repo root:  node tools/glossary/build-graph.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const read = (p) => readFileSync(p, 'utf8');
const json = (p) => JSON.parse(read(p).replace(/^﻿/, ''));
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '') || 'x';
const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&rsquo;/g, '’').replace(/&amp;/g, '&').replace(/&Aring;/g, 'Å')
  .replace(/&phi;/g, 'φ').replace(/&psi;/g, 'ψ').replace(/&trade;/g, '™').replace(/&thinsp;/g, ' ').replace(/&middot;/g, '·').replace(/&[a-z]+;/g, '').trim();

const glossary = json('active-insights/active-insights-glossary.json').terms;
const echoes = json('active-insights/glossary-echoes.json').echoes;
const variables = json('active-insights/glossary-variables.json').variables;
const atlas = read('resonance-map.html');

const MOVES = [
  { id: 'notice', name: 'Notice', register: 'felt', hz: 144 },
  { id: 'name', name: 'Name', register: 'named', hz: 180 },
  { id: 'measure', name: 'Measure', register: 'measured', hz: 216 },
  { id: 'live', name: 'Live', register: 'lived', hz: 288 }
];

const nodes = new Map();
const edges = [];
const add = (n) => { if (!nodes.has(n.id)) nodes.set(n.id, n); return nodes.get(n.id); };
const link = (from, to, kind) => { if (nodes.has(from) && nodes.has(to)) edges.push({ from, to, kind }); };

MOVES.forEach((m) => add({ id: 'move:' + m.id, type: 'movement', label: m.name, register: m.register, hz: m.hz }));
['felt', 'named', 'measured', 'lived'].forEach((r, i) => add({ id: 'register:' + r, type: 'register', label: ['I · Felt', 'II · Named', 'III · Measured', 'IV · Lived'][i] }));
MOVES.forEach((m) => link('register:' + m.register, 'move:' + m.id, 'lives-in'));
link('register:felt', 'register:named', 'spiral'); link('register:named', 'register:measured', 'spiral');
link('register:measured', 'register:lived', 'spiral'); link('register:lived', 'register:felt', 'opens-next');

// Instruments, from the atlas (movement regions I–IV)
const byHref = new Map();
for (const m of MOVES) {
  const start = atlas.indexOf(`id="atlas-${m.id}"`);
  if (start < 0) continue;
  const end = atlas.indexOf('class="atlas-region"', start + 20);
  const region = atlas.slice(start, end < 0 ? undefined : end);
  for (const a of region.matchAll(/<a class="wisdom-card atlas-card" href="([^"]+)">[\s\S]*?<span class="atlas-kind">([^<]*)<\/span><h3 class="card-title">([\s\S]*?)<\/h3>/g)) {
    const href = a[1];
    const n = add({ id: 'inst:' + href, type: 'instrument', label: decode(a[3]), href, kind: decode(a[2]), movement: m.id });
    byHref.set(href.split('#')[0], n);
    link('move:' + m.id, n.id, 'holds');
  }
}

// Terms (the 63), plus the variable seeds
const termId = new Map();
glossary.forEach((t) => { const n = add({ id: 'term:' + (t.id || slug(t.term)), type: 'term', label: t.term, category: t.category }); termId.set(t.term, n.id); });
variables.forEach((v) => {
  const n = add({ id: 'term:' + v.id, type: 'variable', label: v.term, status: v.status, door: v.door, movement: v.movement, seed_order: v.seed_order });
  termId.set(v.term, n.id);
  link(n.id, 'move:' + v.movement, 'enters-through');
});
const findInst = (href) => byHref.get(href.split('#')[0]);
variables.forEach((v) => {
  v.instruments.forEach((href) => { const i = findInst(href); if (i) link('term:' + v.id, i.id, 'lives-as'); });
  v.echoes.forEach((t) => { if (termId.has(t)) link('term:' + v.id, termId.get(t), 'echoes'); });
});

// Instrument → term echoes (BLOOM's faces and cards so far)
const bloom = findInst('explorers/bloom-explorer.html');
const missing = new Set();
for (const [inst, anchors] of Object.entries(echoes)) {
  const i = inst === 'bloom' ? bloom : null;
  if (!i) continue;
  const terms = new Set(Object.values(anchors).flat());
  terms.forEach((t) => { if (termId.has(t)) link(i.id, termId.get(t), 'echoes'); else missing.add(t); });
}

const out = {
  meta: { generated: new Date().toISOString().slice(0, 10), by: 'tools/glossary/build-graph.mjs', counts: {} },
  nodes: [...nodes.values()],
  edges
};
for (const n of out.nodes) out.meta.counts[n.type] = (out.meta.counts[n.type] || 0) + 1;
out.meta.counts.edges = edges.length;
writeFileSync('active-insights/glossary-graph.json', JSON.stringify(out, null, 2) + '\n');

// Mermaid view: the spine (registers, movements, variables, instruments that carry them)
const mid = (id) => id.replace(/[^\w]/g, '_');
const q = (s) => '"' + String(s).replace(/"/g, "'") + '"';
const shown = new Set();
const lines = ['flowchart LR', '  accTitle: The HIA glossary nervous system',
  '  accDescr: The four registers live in the four movements; the five HDM variables enter through a movement, live as instruments, and echo one another.'];
const show = (n) => {
  if (shown.has(n.id)) return; shown.add(n.id);
  const shape = n.type === 'variable' ? `([${q(n.label)}])` : n.type === 'register' ? `{{${q(n.label)}}}` : `[${q(n.label + (n.hz ? ' · ' + n.hz + ' Hz' : ''))}]`;
  lines.push(`  ${mid(n.id)}${shape}`);
};
const spineKinds = new Set(['lives-in', 'spiral', 'opens-next', 'enters-through', 'lives-as', 'echoes']);
const spine = edges.filter((e) => spineKinds.has(e.kind) && !(e.kind === 'echoes' && nodes.get(e.from).type === 'instrument'));
spine.forEach((e) => { show(nodes.get(e.from)); show(nodes.get(e.to)); });
const arrow = { 'lives-in': '-.->', spiral: '-->', 'opens-next': '-- opens the next -->', 'enters-through': '-->', 'lives-as': '-- lives as -->', echoes: '-. echoes .->' };
spine.forEach((e) => lines.push(`  ${mid(e.from)} ${arrow[e.kind]} ${mid(e.to)}`));
[...nodes.values()].filter((n) => n.type === 'instrument' && shown.has(n.id))
  .forEach((n) => lines.push(`  click ${mid(n.id)} href ${q(n.href)}`));
writeFileSync('active-insights/glossary-graph.mmd', lines.join('\n') + '\n');

console.log(out.meta.counts);
if (missing.size) console.log('Echo terms absent from the glossary:', [...missing].join(', '));
