// Audio synthesizer using Web Audio API for 100% reliable cross-browser sound effects

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

function getAudioContext(): AudioContext | null {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function toggleSound(): boolean {
  soundEnabled = !soundEnabled;
  return soundEnabled;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

// Shatter sound: a realistic glass/crystal shatter with initial sharp snap and crumbling shards
export function playShatterSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Initial sharp crack / impact (noise blast)
  const bufferSize = ctx.sampleRate * 0.4;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    // White noise with fast exponential decay and erratic cracks
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.04));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(1800, now);
  filter.frequency.exponentialRampToValueAtTime(800, now + 0.3);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.7, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);

  // 2. High-pitched glass shard tinkle frequencies
  const shardPitches = [2400, 3100, 3800, 4400, 5200, 1900];
  shardPitches.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    const startTime = now + (index * 0.035) + Math.random() * 0.02;
    const dur = 0.15 + Math.random() * 0.15;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq + (Math.random() * 200 - 100), startTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.7, startTime + dur);

    oscGain.gain.setValueAtTime(0.18, startTime);
    oscGain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + dur);
  });
}

// Sad puppy whimper / crying sound
export function playCryingPuppySound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Gentle descending whimper
  const whimpers = [
    { startFreq: 750, endFreq: 520, delay: 0, duration: 0.35 },
    { startFreq: 680, endFreq: 460, delay: 0.45, duration: 0.4 },
    { startFreq: 620, endFreq: 400, delay: 0.95, duration: 0.5 },
  ];

  whimpers.forEach(({ startFreq, endFreq, delay, duration }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = now + delay;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, startTime);
    // Slight vibrato / tremolo
    osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(0.15, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  });
}

// Celebratory fanfare & Yeyyy celebration melody
export function playCelebrationFanfare(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Uplifting celebration chords (C - G - A - C - E - G high)
  const notes = [
    { freq: 523.25, time: 0.0, dur: 0.15 },    // C5
    { freq: 659.25, time: 0.12, dur: 0.15 },   // E5
    { freq: 783.99, time: 0.24, dur: 0.18 },   // G5
    { freq: 1046.50, time: 0.38, dur: 0.45 },  // C6
    { freq: 880.00, time: 0.85, dur: 0.15 },   // A5
    { freq: 987.77, time: 0.98, dur: 0.15 },   // B5
    { freq: 1046.50, time: 1.12, dur: 0.18 },  // C6
    { freq: 1318.51, time: 1.30, dur: 0.65 },  // E6 (High celebration!)
  ];

  notes.forEach(({ freq, time, dur }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = now + time;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(0.25, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + dur);
  });

  // Cheerful sparkle chimes alongside
  [1400, 1680, 2100, 2600].forEach((freq, idx) => {
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    const sTime = now + 1.4 + idx * 0.08;

    chime.type = 'sine';
    chime.frequency.setValueAtTime(freq, sTime);

    chimeGain.gain.setValueAtTime(0.12, sTime);
    chimeGain.gain.exponentialRampToValueAtTime(0.001, sTime + 0.3);

    chime.connect(chimeGain);
    chimeGain.connect(ctx.destination);

    chime.start(sTime);
    chime.stop(sTime + 0.3);
  });
}

// Gentle button click pop
export function playPopSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(440, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);

  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.08);
}
