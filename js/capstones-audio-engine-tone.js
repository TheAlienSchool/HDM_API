/**
 * Tuned to the HIA lattice (144 Hz × just pentatonic) :: see canon/The HIA Tuning Lattice.md
 *
 * CAPSTONES AUDIO ENGINE (Tone.js)
 * 
 * Mathematical Harmony: Face Card Sonification
 * 
 * Each of the 12 dodecahedral faces is a bell tone calculated precisely
 * on the HIA lattice, one pentatonic step per face. When a visitor's
 * cursor hovers over a face card, the mathematical frequency sings—making
 * the invisible architecture audible.
 * 
 * Base frequency: 288 Hz (Aether/Unity frequency)
 * Ratios: twelve ascending steps of the just pentatonic (1 · 9/8 · 5/4 · 3/2 · 5/3)
 *         across three octaves :: 288 → 1296 Hz
 */

class CapstoneAudioEngineTone {
  constructor() {
    this.baseFreq = 288.0; // Aether frequency
    this.synths = [];
    this.isInitialized = false;

    // Twelve faces climb the HIA lattice degree by degree (288 Hz root)
    this.mathematicalRatios = [
      1.0,           // Face 1: Root            288
      9 / 8,         // Face 2: 9/8             324
      5 / 4,         // Face 3: 5/4             360
      3 / 2,         // Face 4: 3/2             432
      5 / 3,         // Face 5: 5/3             480
      2.0,           // Face 6: Octave          576
      9 / 4,         // Face 7: Octave + 9/8    648
      5 / 2,         // Face 8: Octave + 5/4    720
      3.0,           // Face 9: Octave + 3/2    864
      10 / 3,        // Face 10: Octave + 5/3   960
      4.0,           // Face 11: Two octaves    1152
      4.5            // Face 12: Two oct + 9/8  1296
    ];
  }

  async initialize() {
    if (this.isInitialized) return;
    await Tone.start();
    Tone.Destination.volume.value = 4.5;
    this.isInitialized = true;
  }

  /**
   * Play a hover bell tone for the given face index
   * @param {number} faceIndex - 0-11 (maps to Face 1-12)
   */
  async playHoverBell(faceIndex) {
    if (window.HDMComfort && window.HDMComfort.quiet) return;
    await this.initialize();

    // Calculate frequency using mathematical ratios
    const ratio = this.mathematicalRatios[faceIndex % 12];
    const freq = this.baseFreq * ratio;

    // Create synth with bell-like character (sine + soft envelope)
    const synth = new Tone.Synth({
      oscillator: {
        type: 'sine',
        partials: [1, 2, 3, 4, 5] // Slight harmonic richness for bell quality
      },
      envelope: {
        attack: 0.02,      // Very quick attack for bell character
        decay: 0.3,        // Sharp decay
        sustain: 0.02,     // Minimal sustain
        release: 0.45      // Gentle release
      }
    });

    // Add lowpass filter for muted, subtle bell timbre
    const filter = new Tone.Filter({
      frequency: 1500,
      type: 'lowpass',
      rolloff: -12
    });

    synth.connect(filter);
    filter.toDestination();

    // Play the tone with very subtle gain (brushing dust off glass)
    synth.triggerAttackRelease(freq, '0.5s', Tone.now());

    // Track synth for cleanup
    this.synths.push(synth);

    // Clean up synth after it's done
    setTimeout(() => {
      const idx = this.synths.indexOf(synth);
      if (idx > -1) this.synths.splice(idx, 1);
      synth.dispose();
      filter.dispose();
    }, 1000);
  }

  /**
   * Get frequency for a given face (useful for debugging or display)
   * @param {number} faceIndex - 0-11
   * @returns {number} frequency in Hz
   */
  getFrequencyForFace(faceIndex) {
    const ratio = this.mathematicalRatios[faceIndex % 12];
    return this.baseFreq * ratio;
  }

  /**
   * Silence all active synths and clean up
   */
  silence() {
    this.synths.forEach(s => {
      try {
        s.triggerRelease();
        s.dispose();
      } catch (e) {
        // Already disposed or error, skip
      }
    });
    this.synths = [];
  }

  /**
   * Full cleanup
   */
  dispose() {
    this.silence();
    this.isInitialized = false;
  }
}

/**
 * Export for use in module contexts
 */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CapstoneAudioEngineTone;
}
