# The HIA Tuning Lattice

*One tuning for the whole Academy.*

Every tone in the Academy comes from a single lattice. Move from page to page and the instruments stay in one harmonic room.

---

## :: The lattice

**ROOT 144 Hz × the just pentatonic ratios 1 · 9/8 · 5/4 · 3/2 · 5/3, in any octave (× 2^k).**

… 72 · 81 · 90 · 108 · 120 · **144** · 162 · 180 · 216 · 240 · 288 · 324 · 360 · 432 · 480 · 576 · 648 · 720 · 864 · 960 · 1152 …

Five tones per octave, all whole-number ratios to 144. Any two tones sound together in peace.

## :: The four movement roots

| Movement | Root | Ratio to 144 |
|---|---|---|
| Notice | 144 Hz | 1 |
| Name | 180 Hz | 5/4 |
| Measure | 216 Hz | 3/2 |
| Live | 288 Hz | 2 |

`js/sonic-field.js` uses these roots for drones, chimes and pings. An instrument that belongs to a movement may rest on its root.

## :: The φ exception

φ (1.6180339887) is welcome where an instrument is explicitly *about* φ: the φ chambers, the `phi-*` files, the Phi Explorer, the Bloom songlines (which mirror the φ-chamber series), and the one legend tile in the PING™ course titled "golden ratio interval." There the φ relationships stay, rooted on the lattice: 144, 144·φ, 144·φ², …

Everywhere else, φ steps aside for 5/3, its nearest just neighbour.

## :: Tuning a new instrument

1. **Fixed tones** :: snap to the nearest lattice tone (log distance).
2. **Note names** ("C4", "E3") :: convert to Hz, then snap each note, so the contour holds.
3. **Scales and arrays** :: map degree by degree onto the pentatonic, so each step stays a distinct step.
4. **Chords** :: keep the chord's quality by moving it to a lattice root where it lives (a just major triad lives on 144 and 288: 288 · 360 · 432 · 576).
5. **Sweeps and glides** :: stay continuous; begin and end on lattice tones.
6. **Pitch from data** (a slider, an index, a score) :: snap the result, unless continuous pitch *is* the instrument. Then root it on a lattice tone and let it glide.
7. **Quiet** :: skip the sound when `window.HDMComfort && window.HDMComfort.quiet` is true.
8. **Header** :: add `Tuned to the HIA lattice (144 Hz × just pentatonic) :: see canon/The HIA Tuning Lattice.md`.

**Solfeggio translation**, used across the Academy so the same name lands on the same tone: 396 → 360 · 432 → 432 · 528 → 576 · 639 → 648 · 852 → 864 · 963 → 960.

Partials inside one voice (a ×1.5 or ×φ overtone, a chorus detune) are timbre and stay as written.

```js
// HIA lattice helper :: nearest 144 Hz × just pentatonic tone, any octave
function latticeHz(hz) {
  const R = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3];
  let best = 144, bd = Infinity;
  const k0 = Math.floor(Math.log2(hz / 144));
  for (let k = k0 - 1; k <= k0 + 1; k++) {
    for (const r of R) {
      const f = 144 * r * 2 ** k;
      const d = Math.abs(Math.log2(hz / f));
      if (d < bd) { bd = d; best = f; }
    }
  }
  return best;
}
// latticeHz(440) → 432 · latticeHz(261.63) → 240 · latticeHz(528) → 576
```

Several engines define it as `window.latticeHz` (guarded, so loading two is harmless). Reach for it first.

## :: Engines on the lattice

| Engine | Before → After |
|---|---|
| `js/capstones-audio-engine-tone.js` | 12 harmonic + φ ratios → 12 pentatonic steps 288 → 1296 |
| `js/sonnet-engine-tone.js` | bells as Capstones; triad 1 · 3/2 · φ → 1 · 3/2 · 5/3; elements → 180 · 216 · 240 · 324 |
| `js/hia-ping-engine-tone.js` | already 432 + 648; quiet guard added |
| `js/phase-state-audio-engine-tone.js` | any data-freq → snapped |
| `js/platonic-solids-audio-engine-tone.js` | 440 base, ÷1.25 → 432 base, ×5/6; result snapped |
| `js/stoneware-audio-engine-tone.js` | Solfeggio pieces → 360 · 576/864 · 648/864; bloom chord 360 · 432 · 576 · 648 |
| `js/dodecahedron-audio-engine-tone.js` | snap sweeps on lattice endpoints; +7 semitones → 3/2 |
| `js/lab-utility-tone.js` | tool roots C4–G4 → 240 · 288 · 324 · 360 · 432; chords and slider snapped; error rub 432 + 480 |
| `js/groove-reference-layer.js` | tonal center 261.63 → 288; passing tone and energy pitch snapped |
| both sonification engines | base 110 → 108; aligned voices on the lattice, dissonant voice free by design |
| `explorers/js/theater-engine.js` | chime 880 → 864; clarity chime snapped; resolution 220–660 → 216 · 324 · 432 · 648 |
| `explorers/js/bloom-session-engine.js` | typing pluck 144–328 sweep → lattice steps |
| `hdm_gravity_engine.js` | planet ratios → 12 pentatonic steps from 144; spark fifth snapped |
| Dodecahedron Explorer | faces C4–F5 → 216 … 960; snaps on the lattice |
| BLOOM | card chords, type chime, ping → lattice |
| MåGNET Theater | planets, swoosh, graph nodes → lattice |
| Atmospheric Records, Sovereign Modes | C-pentatonic note names → 288-rooted lattice |
| Fractal Insights | 528 pentatonic → 576 pentatonic; drone 132 → 144 |
| Conscious Pause, Mandala, PING™ course, Resonance Map | Solfeggio and 432-major sets → lattice sets |
| De Jong | preset chimes snapped; drag + flow drones glide freely from 54 / 108 / 120 |
| Crystal Silo | 180-pentatonic seals → lattice steps from 180 |
| Stillness drones | E2 → 81 |

Resting in their own tuning, by choice: the Marstastic algorave score, the "1995 Synthesis" homage, recorded audio, and the φ realm above.

---

*Listen across two pages back to back. The room holds.*
