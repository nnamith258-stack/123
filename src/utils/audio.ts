// Web Audio API emergency alert sound synthesizers
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playEmergencyAlert(durationMs = 2500) {
  try {
    const ctx = getAudioContext();
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'sine';

    // European/US Emergency Siren frequency modulation
    const now = ctx.currentTime;
    osc1.frequency.setValueAtTime(800, now);
    osc2.frequency.setValueAtTime(450, now);

    // Modulate pitch up and down
    for (let i = 0; i < 6; i++) {
      osc1.frequency.linearRampToValueAtTime(1100, now + (i * 0.4) + 0.2);
      osc1.frequency.linearRampToValueAtTime(700, now + (i * 0.4) + 0.4);
      osc2.frequency.linearRampToValueAtTime(600, now + (i * 0.4) + 0.2);
      osc2.frequency.linearRampToValueAtTime(350, now + (i * 0.4) + 0.4);
    }

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
    gain.gain.setValueAtTime(0.18, now + (durationMs / 1000) - 0.1);
    gain.gain.linearRampToValueAtTime(0.001, now + (durationMs / 1000));

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + (durationMs / 1000));
    osc2.stop(now + (durationMs / 1000));
  } catch (e) {
    console.warn('Audio playback not permitted or unavailable:', e);
  }
}

export function playBeep(freq = 880, type: OscillatorType = 'sine', duration = 0.1) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // ignore
  }
}
