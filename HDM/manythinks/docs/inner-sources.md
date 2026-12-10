# Implementation source notes

These notes support the conditionally loaded component and remain outside the ordinary learning bibliography and user-facing attachments.

## Verified cultural facts

Tze-Ki Hon, **Chinese Philosophy of Change**, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/chinese-change/ . The Yijing or I Ching is a layered Chinese classic with divinatory and philosophical histories. Its graphic symbols include eight trigrams and sixty-four hexagrams. Six-line figures can be divided into lower lines 1–3 and upper lines 4–6. Claims of mythical authorship are presented as traditional accounts, rather than established historical authorship. Our original computational and reflective exercises are distinct from traditional divination, textual interpretation, and historical metaphysical claims.

The accompanying **Appendices** explicitly describe trigrams and hexagrams from bottom line to top line, with line 1 lowest: https://plato.stanford.edu/entries/chinese-change/appendix.html . The familiar received sequence begins with all unbroken lines as figure 1 and all broken lines as figure 2. Our unsigned binary encoding instead assigns those patterns 63 and 0 respectively; therefore the binary label is a lesson encoding rather than a King Wen sequence number. Unicode code points follow the traditional ordered figures and require a separate verified mapping, so this implementation draws the actual rows directly in SVG.

New Mexico Museum of Art, **Woodstock, New York | Hexagram #4 – Meng/Youthful Folly**: https://sam.nmartmuseum.org/objects/20967/woodstock-new-york--hexagram-4--mengyouthful-folly . The museum record independently confirms sixty-four hexagrams composed of six broken or unbroken lines and two three-line trigrams. It discusses modern photographic interpretations as personal interpretations. We use only the verified structural statement and respect the distinction between cultural interpretation and computational claims.

## Implementation decisions

Six binary lines are stored bottom-to-top, with broken = 0 and solid = 1; line 1 carries the 2^0 weight. A bit flip has Hamming distance 1, a complement changes all six bits, reversal exchanges top and bottom, and rotation is a cyclic permutation of positions. These are explicitly defined operations on a six-position sequence. They are our computational bridge, rather than a complete account of I Ching transformations. Trigram and hexagram traditional names, readings, predictions, and oracle lookup tables are omitted.

The tea-cup row transformation is original interface art. The reflection prompts are original lesson copy. Geometry connections discuss stated invariants and ordering, retaining the exact conditions for the golden triangle and regular-polygon relationships.

## The house of sixty-four teas (December 2026)

`lib/innerShelf.ts` pairs each six-line pattern with its received King Wen place, a plain English name, an invented tea and an original question. All questions and tea names are new writing; nothing is quoted from a translation, from Human Design or from the Gene Keys. `innerShelf.test.ts` checks the mapping by the pairing rule (each odd–even pair is turned over, or complemented when it reads the same both ways), checks that repeated nuclear patterns narrow 64 → 16 → 4, and checks that the ring equals the Human Design gate wheel, where facing gates are complements.
