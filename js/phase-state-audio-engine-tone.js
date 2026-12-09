/**
 * Tuned to the HIA lattice (144 Hz × just pentatonic) :: see canon/The HIA Tuning Lattice.md
 *
 * PHASE STATE AUDIO ENGINE (Tone.js)
 * 
 * Observable Resonance: Hover Actions Make Sound
 * 
 * The Phase-State Laboratory is a space of observation and measurement.
 * When consciousness hovers over interactive elements, the state of the
 * universe responds sonically—each hover trigger produces a gentle tone
 * that reveals the frequency encoded in the element's data attribute.
 * 
 * This is the sound of reality responding to observation.
 */

// HIA lattice helper :: snaps any Hz to the nearest 144 Hz × just pentatonic tone (any octave)
if (typeof window !== 'undefined' && !window.latticeHz) {
  window.latticeHz = function (hz) {
    var R = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3], best = 144, bd = Infinity;
    if (!(hz > 0)) return 144;
    var k0 = Math.floor(Math.log2(hz / 144));
    for (var k = k0 - 1; k <= k0 + 1; k++) {
      for (var i = 0; i < 5; i++) {
        var f = 144 * R[i] * Math.pow(2, k), d = Math.abs(Math.log2(hz / f));
        if (d < bd) { bd = d; best = f; }
      }
    }
    return best;
  };
}


class PhaseStateAudioEngineTone {
  constructor() {
    this.synths = [];
    this.isInitialized = false;
  }

  async initialize() {
    if (this.isInitialized) return;
    await Tone.start();
    Tone.Destination.volume.value = 4.5;
    this.isInitialized = true;
  }

  /**
   * Play a resonance tone for an observed element
   * @param {number} frequency - The element's frequency (Hz)
   */
  async playObservationTone(frequency = 144) {
    if (window.HDMComfort && window.HDMComfort.quiet) return;
    await this.initialize();

    // Ensure frequency is valid
    const freq = window.latticeHz(Math.max(20, Math.min(20000, parseFloat(frequency) || 144)));

    // Create a rich, bell-like FMSynth to avoid the flat "error beep" of a pure sine wave,
    // - Gentle attack (avoid zero-crossing clicks)
    // - Smooth decay and extended release (mathemagical decay)
    const phi = 1.61803398875;
    const synth = new Tone.FMSynth({
      harmonicity: phi,
      modulationIndex: phi * phi,
      oscillator: { type: 'sine' },
      modulation: { type: 'triangle' },
      envelope: {
        attack: 0.1618,
        decay: 0.618,
        sustain: 0.382,
        release: 1.618
      },
      modulationEnvelope: {
        attack: 0.1618,
        decay: 0.618,
        sustain: 0.382,
        release: 1.618
      }
    });

    // Add lowpass filter for rounded, soft character
    const filter = new Tone.Filter({
      frequency: 1200,
      type: 'lowpass',
      rolloff: -24
    });

    // Employ a Master Gain node to prevent clipping 
    // (Accumulated sine waves quickly exceed 0dBFS causing clicking/distortion)
    const masterGain = new Tone.Gain(0.08).toDestination();

    synth.chain(filter, masterGain);

    // Trigger precisely on the frequency intended
    synth.triggerAttackRelease(freq, '2.5s', Tone.now());

    // Track synth
    this.synths.push(synth);

    // Clean up after tone completes to free up memory
    setTimeout(() => {
      const idx = this.synths.indexOf(synth);
      if (idx > -1) this.synths.splice(idx, 1);
      try {
        synth.dispose();
        filter.dispose();
        masterGain.dispose();
      } catch (e) {
        // Already disposed
      }
    }, 3000);
  }

  /**
   * Play a frequency from an element attribute
   * Reads data-freq attribute or defaults to 144Hz
   * @param {HTMLElement} element - The element with data-freq attribute
   */
  async playElementFrequency(element) {
    const freqStr = element.getAttribute('data-freq');
    const freq = parseFloat(freqStr) || 144;
    await this.playObservationTone(freq);
  }

  /**
   * Silence all active tones
   */
  silence() {
    this.synths.forEach(s => {
      try {
        s.triggerRelease();
        s.dispose();
      } catch (e) {
        // Already disposed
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
  module.exports = PhaseStateAudioEngineTone;
}
