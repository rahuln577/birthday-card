// Cheerful Web Audio API synthesizer for "Happy Birthday" + playful pop/sparkle SFX.
// Zero external audio URLs, 100% reliable, royalty-free, and autoplay-policy compliant.

const NOTE_FREQ = {
  C3: 130.81,
  F3: 174.61,
  G3: 196.0,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// "Happy Birthday to You" in C Major (melody + gentle chord accompaniment)
// [melodyNote, durationInBeats, optionalChordNotes]
const HAPPY_BIRTHDAY_SCORE = [
  // "Hap-py Birth-day to you"
  ['G4', 0.75, null],
  ['G4', 0.25, null],
  ['A4', 1.0, ['C4', 'E4']],
  ['G4', 1.0, null],
  ['C5', 1.0, ['C4', 'E4']],
  ['B4', 2.0, ['G3', 'D4']],

  // "Hap-py Birth-day to you"
  ['G4', 0.75, null],
  ['G4', 0.25, null],
  ['A4', 1.0, ['G3', 'D4']],
  ['G4', 1.0, null],
  ['D5', 1.0, ['G3', 'B4']],
  ['C5', 2.0, ['C4', 'E4']],

  // "Hap-py Birth-day dear Aa-rav"
  ['G4', 0.75, null],
  ['G4', 0.25, null],
  ['G5', 1.0, ['C4', 'E4']],
  ['E5', 1.0, null],
  ['C5', 1.0, ['F3', 'A4']],
  ['B4', 1.0, null],
  ['A4', 1.5, ['F3', 'C4']],

  // Pause breath
  [null, 0.5, null],

  // "Hap-py Birth-day to you!"
  ['F5', 0.75, null],
  ['F5', 0.25, null],
  ['E5', 1.0, ['C4', 'G4']],
  ['C5', 1.0, null],
  ['D5', 1.0, ['G3', 'B4']],
  ['C5', 2.5, ['C4', 'E4', 'G4']],

  // Gentle rest before loop
  [null, 1.5, null],
];

const TEMPO_BPM = 132;
const BEAT_SEC = 60 / TEMPO_BPM;

class BirthdayMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.playing = false;
    this.stepIndex = 0;
    this.timerId = null;
    this.listeners = new Set();
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.playing);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.playing));
  }

  isPlaying() {
    return this.playing;
  }

  playTone(freq, durationSec, volume = 0.35, type = 'triangle', startOffset = 0) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !freq) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle music-box bell overtone
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(volume * 0.45, now + durationSec * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.96);

    harmGain.gain.setValueAtTime(0.0001, now);
    harmGain.gain.exponentialRampToValueAtTime(volume * 0.16, now + 0.015);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(durationSec * 0.5, 0.22));

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + durationSec + 0.04);
    harmonic.stop(now + durationSec + 0.04);
  }

  scheduleNextNote() {
    if (!this.playing) return;

    const [note, beats, chord] = HAPPY_BIRTHDAY_SCORE[this.stepIndex];
    const durationSec = beats * BEAT_SEC;

    if (note && NOTE_FREQ[note]) {
      this.playTone(NOTE_FREQ[note], durationSec, 0.4, 'triangle');
    }

    if (chord && Array.isArray(chord)) {
      chord.forEach((chordNote) => {
        if (NOTE_FREQ[chordNote]) {
          this.playTone(NOTE_FREQ[chordNote], durationSec * 1.15, 0.12, 'sine');
        }
      });
    }

    this.stepIndex = (this.stepIndex + 1) % HAPPY_BIRTHDAY_SCORE.length;
    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, durationSec * 1000);
  }

  start() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.playing) return;

    this.playing = true;
    this.stepIndex = 0;
    this.notify();
    this.scheduleNextNote();
  }

  stop() {
    this.playing = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.notify();
  }

  toggle() {
    if (this.playing) {
      this.stop();
    } else {
      this.start();
    }
  }

  playPopSound(variant = 'pop') {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (variant === 'sparkle') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(1320, now + 0.14);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.24, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.22);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.11);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.14);
    }
  }
}

export const birthdayAudio = new BirthdayMusicEngine();
