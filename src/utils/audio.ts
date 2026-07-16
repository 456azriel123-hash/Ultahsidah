// Audio utilities using both Web Audio API for sound effects and HTML5 Audio for background music.
// This allows the user to easily change the background music to an MP3 file.

let audioCtx: AudioContext | null = null;
let isMuted = false;
let bgAudio: HTMLAudioElement | null = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export const muteAudio = (mute: boolean) => {
  isMuted = mute;
  if (bgAudio) {
    bgAudio.muted = mute;
  }
};

export const playGiftOpenChime = () => {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Rapid ascending magical star chimes
    const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50, 1318.51];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);

      gain.gain.setValueAtTime(0, now + index * 0.08);
      gain.gain.linearRampToValueAtTime(0.15, now + index * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + 0.55);
    });
  } catch (e) {
    console.warn('Web Audio blocked or unsupported:', e);
  }
};

export const playBlowCandleChime = () => {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // First, a noise puff sound (blowing)
    const bufferSize = ctx.sampleRate * 0.3; // 0.3 seconds of wind noise
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(100, now + 0.3);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.2, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    noiseNode.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    noiseNode.start(now);
    noiseNode.stop(now + 0.3);

    // Followed by a cheerful cute success sound (Arpeggio: C major chord)
    const successNotes = [523.25, 659.25, 783.99, 1046.50];
    successNotes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle'; // warmer sound
      osc.frequency.setValueAtTime(freq, now + 0.15 + index * 0.07);

      gain.gain.setValueAtTime(0, now + 0.15 + index * 0.07);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.15 + index * 0.07 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15 + index * 0.07 + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + 0.15 + index * 0.07);
      osc.stop(now + 0.15 + index * 0.07 + 0.4);
    });
  } catch (e) {
    console.warn(e);
  }
};

export const playTickSound = () => {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now); // A5

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  } catch (e) {}
};

// Starts the HTML5 Audio background loop.
// Note: Put your custom MP3 file inside the "public" folder of the app
// named "birthday-song.mp3" and it will play beautifully automatically!
export const startBackgroundMusic = () => {
  if (isMuted) return;

  // If already instantiated, just make sure it's playing
  if (bgAudio) {
    if (bgAudio.paused) {
      bgAudio.play().catch(() => {});
    }
    return;
  }

  try {
    // We instantiate HTML5 Audio referencing the public directory
    bgAudio = new Audio('/birthday-song.mp3');
    bgAudio.loop = true;
    bgAudio.volume = 0.5; // Sweet ambient default volume
    bgAudio.muted = isMuted;

    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.info(
          'Background music autoplay blocked or file not found yet. It will play on next user interaction or once "/public/birthday-song.mp3" is added! Error:',
          error
        );
      });
    }
  } catch (e) {
    console.warn('HTML5 Audio is not supported in this browser', e);
  }
};

export const stopBackgroundMusic = () => {
  if (bgAudio) {
    try {
      bgAudio.pause();
      bgAudio.currentTime = 0;
    } catch (e) {}
    bgAudio = null;
  }
};
