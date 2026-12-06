// Eigener, synthetisierter "Signature Sound" (Web Audio API) - bewusst NICHT
// Netflix' echtes "Ta-Dum" (das ist markenrechtlich geschuetzt), sondern ein
// eigenstaendiger Viviflix-Klang in aehnlichem Geist.

const AudioEngine = (function () {
  let ctx = null;
  let unlocked = false;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    return ctx;
  }

  function tone({ freq, start = 0, duration = 0.15, type = "sine", gain = 0.15, slideTo = null }) {
    const c = ensureContext();
    if (!c) return;
    const osc = c.createOscillator();
    const gainNode = c.createGain();
    osc.type = type;
    const t0 = c.currentTime + start;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
    }
    gainNode.gain.setValueAtTime(0.0001, t0);
    gainNode.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gainNode).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  }

  function playIntro() {
    tone({ freq: 349.23, duration: 0.22, type: "sine", gain: 0.16 });
    tone({ freq: 523.25, start: 0.14, duration: 0.4, type: "triangle", gain: 0.18, slideTo: 659.25 });
  }

  function playClick() {
    tone({ freq: 740, duration: 0.07, type: "square", gain: 0.05 });
  }

  function playHover() {
    tone({ freq: 880, duration: 0.035, type: "sine", gain: 0.025 });
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    ensureContext();
  }

  document.addEventListener("pointerdown", unlock, { once: true });

  return { playIntro, playClick, playHover };
})();
