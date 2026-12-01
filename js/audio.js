/* ==========================================================================
   Living English · Vol. II — Zero-Dependency Audio & Natural Speech Engine
   ========================================================================== */

window.BookAudio = (function () {
  const SLOW_KEY = 'living_english_vol2_speech_slow_v1';
  let soundEnabled = true;
  let slowMode = false;
  try {
    slowMode = localStorage.getItem(SLOW_KEY) === '1';
  } catch (_) {}
  let audioCtx = null;
  let cachedVoice = null;

  function pickEnglishVoice() {
    if (!('speechSynthesis' in window) || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    if (!voices || !voices.length) return null;
    if (cachedVoice) return cachedVoice;

    const preferred = ['Samantha', 'Google US English', 'Daniel', 'Karen', 'Alex'];
    for (let i = 0; i < preferred.length; i++) {
      const hit = voices.find((v) => v.name && v.name.indexOf(preferred[i]) !== -1);
      if (hit) {
        cachedVoice = hit;
        return hit;
      }
    }
    cachedVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-us') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().indexOf('en') === 0) ||
      null;
    return cachedVoice;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () {
      cachedVoice = null;
      pickEnglishVoice();
    };
  }

  function ensureCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.11, delay = 0) {
    if (!soundEnabled) return;
    const ctx = ensureCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  }

  function play(effect) {
    if (!soundEnabled) return;
    switch (effect) {
      case 'click':
        playTone(540, 0.055, 'triangle', 0.07);
        break;
      case 'alarm':
        playTone(210, 0.14, 'sawtooth', 0.1, 0);
        playTone(165, 0.18, 'sawtooth', 0.1, 0.16);
        break;
      case 'scan':
        playTone(680, 0.08, 'sine', 0.08, 0);
        playTone(880, 0.12, 'sine', 0.08, 0.07);
        break;
      case 'success':
        playTone(523.25, 0.12, 'triangle', 0.11, 0);
        playTone(659.25, 0.12, 'triangle', 0.11, 0.09);
        playTone(783.99, 0.22, 'triangle', 0.13, 0.18);
        break;
      case 'fanfare':
        playTone(523.25, 0.11, 'triangle', 0.11, 0);
        playTone(659.25, 0.11, 'triangle', 0.11, 0.09);
        playTone(783.99, 0.11, 'triangle', 0.11, 0.18);
        playTone(1046.5, 0.34, 'triangle', 0.14, 0.28);
        break;
      default:
        playTone(440, 0.08, 'sine', 0.08);
    }
  }

  function speak(text) {
    if (!soundEnabled || !('speechSynthesis' in window) || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = slowMode ? 0.75 : 0.96;
      utter.pitch = 1.0;
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function stop() {
    if ('speechSynthesis' in window && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function toggleSlow() {
    slowMode = !slowMode;
    try {
      localStorage.setItem(SLOW_KEY, slowMode ? '1' : '0');
    } catch (_) {}
    play('click');
    return slowMode;
  }

  function isSlow() {
    return slowMode;
  }

  function toggle() {
    soundEnabled = !soundEnabled;
    if (soundEnabled) play('click');
    else stop();
    return soundEnabled;
  }

  return { play, speak, stop, toggle, toggleSlow, isSlow };
})();
