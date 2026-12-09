# ============================================================
# RIDDLER SCAN :: clarity over riddle, sentence by sentence
# ============================================================
# The Riddler Wizard writes sentences that sound deep and point
# at nothing a reader can see, do or check:
#   "A creative field that answers authentic curiosity."
# Its cure is a referent: a body, a number, a room, an action.
#
# The scan reads the visible prose of each page, scores every
# sentence for etheric signals, subtracts for concrete anchors,
# and lists the sentences most likely to leave a new scholar
# guessing. A flag is an invitation to look, and the page's
# author decides. Canon terms (Creative Resonance, the Resonance
# Map, UNION...) are named meaning and stay unscored.
#
# Usage:
#   python scripts/riddler_scan.py                 # whole site, ranked
#   python scripts/riddler_scan.py path/to/page.html [more...]
#   python scripts/riddler_scan.py --min 4         # stricter threshold
#   python scripts/riddler_scan.py --all           # include the archive folders
#   python scripts/riddler_scan.py canon/*.md      # markdown too
#   echo "draft text" | python scripts/riddler_scan.py -   # a draft, before it ships
# ============================================================
import html, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARCHIVE_DIRS = {'HDM', 'Dodeca_insight', 'Phi to Explore', 'Crumble', 'scar_wash'}  # older copies; --all includes them
SKIP_DIRS = {'node_modules', '.git', 'scratch', 'testing', 'patches', 'large_assets', 'research', 'planning', 'studio'}

CANON = [
    'Creative Resonance', 'Resonance Map', 'Resonance Library', 'Visceral Resonance Field', 'Surface Tension',
    'Trust Velocity', 'Center Point Awareness', 'Crystal Silo', 'Conscious Pause', 'Creative Oceanographer',
    'UNION', 'Phase-State', 'Atmospheric Records', 'Sonic Observation', 'Thinking with Your Hands',
    'Frequency Resonance Mandala', 'Frequency Mandala', 'Visceral Resonance', 'Harmonic Contact', 'Thought Momentum',
]

# Words that point at something no reader can locate, unless a sentence anchors them.
ETHERIC = {
    3: ['the unseen', 'etheric', 'cosmic', 'the infinite', 'tapestry', 'symphony of', 'alchemy', 'awakening',
        'beckons', 'awaits', 'whispers', 'the deeper current', 'ocean of', 'convergence', 'liminal', 'essence',
        'sacred geometry of', 'portal of', 'transcend', 'quantum'],
    2: ['field', 'frequency', 'frequencies', 'resonance', 'resonate', 'vibration', 'vibrational', 'emergence',
        'emergent', 'remembers', 'harmonic', 'mystery', 'sacred', 'vessel', 'threshold', 'transmission', 'hum',
        'energy', 'aligned', 'alignment', 'unfold', 'unfolds', 'realm', 'dimension', 'dimensional'],
    1: ['authentic', 'genuine', 'deeper', 'profound', 'sophisticated', 'living system', 'creative potential',
        'intelligence', 'becoming', 'invites', 'invitation', 'journey', 'presence', 'flow', 'pattern'],
}
# Shapes the Wizard uses even with concrete nouns in the sentence:
# a paradox pair, a vague referent, an abstraction given a will.
#   "Recall a room held in place by something everyone knew and nobody said."
SHAPES = [
    (3, 'paradox pair', re.compile(r"\b(everyone|everybody|everything|all)\b.{0,60}\b(nobody|no one|nothing|none)\b"
                                   r"|\b(nobody|no one|nothing|none)\b.{0,60}\b(everyone|everybody|everything|all)\b", re.I)),
    (2, 'vague referent', re.compile(r"\b(something|somehow|somewhere)\b", re.I)),
    (2, 'abstraction with a will', re.compile(
        r"\b(room|space|silence|field|water|moment|body|land|truth|work|current|ocean|sphere|universe|meeting|story)\s+"
        r"(held|holds|knows|remembers|answers|speaks|listens|waits|awaits|calls|asks|wants|breathes|runs itself|responds|carries|chooses)\b", re.I)),
    (2, 'held by an unnamed force', re.compile(r"\bheld (in place|together|open|still) by\b", re.I)),
    (2, 'equation of abstractions', re.compile(r"\bare the same thing\b|\bis the same as\b", re.I)),
]
# Anchors a reader can hold: numbers, units, bodies, verbs of doing, named places on the page.
ANCHOR = re.compile(
    r"\d|\bHz\b|%|\bminutes?\b|\bseconds?\b|\bdays?\b|\bweeks?\b|\bhours?\b|"
    r"\b(tap|click|press|type|write|choose|drag|breathe|read|hold|move|press|copy|download|draw|count|say|"
    r"hand|hands|chest|breath|ribs|feet|shoulders|jaw|eyes|room|table|whiteboard|meeting|phone|card|page|button|slider|chart)\b",
    re.I)


def visible_text(raw):
    raw = re.sub(r'(?is)<(script|style|svg|noscript|template)\b.*?</\1>', ' ', raw)
    raw = re.sub(r'(?is)<!--.*?-->', ' ', raw)
    raw = re.sub(r'(?is)<head\b.*?</head>', ' ', raw)
    raw = re.sub(r'(?i)<br\s*/?>', ' ', raw)
    raw = re.sub(r'(?i)</(p|li|h[1-6]|div|section|td|th|blockquote|figcaption|button|label|span)>', '\n', raw)
    raw = re.sub(r'<[^>]+>', ' ', raw)
    return html.unescape(raw)


def sentences(text):
    for block in text.split('\n'):
        block = re.sub(r'\s+', ' ', block).strip()
        if len(block) < 25:
            continue
        for s in re.split(r'(?<=[.!?])\s+(?=[A-ZÅ“"])', block):
            if len(s) >= 25:
                yield s


# Sentences reviewed and kept on purpose live in riddler_kept.txt:
#   fragment of the sentence | why it stays
def load_kept():
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'riddler_kept.txt')
    kept = []
    if os.path.exists(path):
        for line in open(path, encoding='utf-8'):
            line = line.strip()
            if line and not line.startswith('#'):
                kept.append(line.split('|')[0].strip())
    return kept


KEPT = load_kept()


def score(s):
    t = s
    for c in CANON:
        t = t.replace(c, '')
    low = t.lower()
    pts, hits = 0, []
    for w, words in ETHERIC.items():
        for word in words:
            if re.search(r'(?<![a-z])' + re.escape(word) + r'(?![a-z])', low):
                pts += w
                hits.append(word)
    for w, label, rx in SHAPES:
        if rx.search(t):
            pts += w
            hits.append(label)
    anchors = len(ANCHOR.findall(t))
    return pts - min(anchors, 3), hits


def markdown_text(raw):
    raw = re.sub(r'(?s)```.*?```', ' ', raw)
    raw = re.sub(r'`[^`]*`', ' ', raw)
    raw = re.sub(r'(?m)^\s*([#>*|-]+|\d+\.)\s*', '', raw)
    return raw.replace('**', '').replace('*', '')


def read_text(path):
    raw = sys.stdin.read() if path == '-' else open(path, encoding='utf-8', errors='ignore').read()
    if path.endswith(('.html', '.htm')) or '<p' in raw[:4000]:
        return visible_text(raw)
    return markdown_text(raw)


def scan(path, threshold):
    text = read_text(path)
    out = []
    for s in sentences(text):
        if any(k and k in s for k in KEPT):
            continue
        p, hits = score(s)
        if p >= threshold:
            out.append((p, s, hits))
    return sorted(out, key=lambda x: -x[0])


def pages(args, include_archive=False):
    if args:
        return args
    found = []
    for d, dirs, files in os.walk(ROOT):
        top = os.path.relpath(d, ROOT) == '.'
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS and not x.startswith('.')
                   and (include_archive or not (top and x in ARCHIVE_DIRS))]
        for f in files:
            if f.endswith('.html'):
                found.append(os.path.join(d, f))
    return found


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    argv = sys.argv[1:]
    threshold = 3
    if '--min' in argv:
        i = argv.index('--min')
        threshold = int(argv[i + 1])
        del argv[i:i + 2]
    include_archive = '--all' in argv
    argv = [a for a in argv if a != '--all']
    results = []
    for p in pages(argv, include_archive):
        r = scan(p, threshold)
        if r:
            results.append((sum(x[0] for x in r), (p if p == '-' else os.path.relpath(p, ROOT)), r))
    results.sort(key=lambda x: -x[0])
    total = sum(len(r[2]) for r in results)
    print(f":: RIDDLER SCAN :: {total} sentences across {len(results)} pages (threshold {threshold})\n")
    for weight, rel, rows in results:
        print(f"== {rel}  ({len(rows)} flagged, weight {weight})")
        for p, s, hits in rows[:12]:
            print(f"   [{p}] {s[:170]}")
            print(f"        signals: {', '.join(hits)}")
        if len(rows) > 12:
            print(f"   ... {len(rows) - 12} more")
        print()


if __name__ == '__main__':
    main()
