// Eigener, synthetisierter "Signature Sound" (Web Audio API) - bewusst NICHT
// Netflix' echtes "Ta-Dum" (das ist eine fremde, markenrechtlich geschuetzte
// Audiodatei), sondern eine eigene, kinoreife Komposition aus Bass-Hits und
// gefiltertem Noise statt simpler Chiptune-Bleeps.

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

  // Tiefer, perkussiver Bass-Hit mit leichtem Pitch-Drop (das "Body" des Hits).
  function bassHit(c, { freq, start = 0, duration = 0.35, gain = 0.35 }) {
    const osc = c.createOscillator();
    const gainNode = c.createGain();
    osc.type = "sine";
    const t0 = c.currentTime + start;
    osc.frequency.setValueAtTime(freq, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(freq * 0.55, 30), t0 + duration);
    gainNode.gain.setValueAtTime(0.0001, t0);
    gainNode.gain.linearRampToValueAtTime(gain, t0 + 0.018);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gainNode).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  }

  // Gefilterter, abklingender Noise-Burst (der knackige "Transient" obendrauf).
  function noiseBurst(c, { start = 0, duration = 0.12, filterFreq = 1800, filterType = "lowpass", gain = 0.25, q = 0.7 }) {
    const bufferSize = Math.max(1, Math.floor(c.sampleRate * duration));
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const decay = Math.pow(1 - i / bufferSize, 2);
      data[i] = (Math.random() * 2 - 1) * decay;
    }
    const source = c.createBufferSource();
    source.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = filterFreq;
    filter.Q.value = q;

    const gainNode = c.createGain();
    const t0 = c.currentTime + start;
    gainNode.gain.setValueAtTime(gain, t0);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    source.connect(filter).connect(gainNode).connect(c.destination);
    source.start(t0);
    source.stop(t0 + duration + 0.02);
  }

  function playIntro() {
    const c = ensureContext();
    if (!c) return;
    // Erster Schlag: "dum" - kurz, gedaempft.
    bassHit(c, { freq: 98, start: 0, duration: 0.3, gain: 0.38 });
    noiseBurst(c, { start: 0, duration: 0.1, filterFreq: 1600, gain: 0.22 });
    // Zweiter Schlag: "DUM" - etwas spaeter, hoeher, voller und lauter.
    bassHit(c, { freq: 116, start: 0.36, duration: 0.6, gain: 0.5 });
    noiseBurst(c, { start: 0.36, duration: 0.16, filterFreq: 2000, gain: 0.3 });
    // Leichter, abklingender "Raum"-Nachhall.
    noiseBurst(c, { start: 0.5, duration: 0.5, filterFreq: 900, gain: 0.08 });
  }

  function playClick() {
    const c = ensureContext();
    if (!c) return;
    noiseBurst(c, { start: 0, duration: 0.05, filterFreq: 2600, filterType: "bandpass", q: 1.2, gain: 0.14 });
  }

  function playHover() {
    const c = ensureContext();
    if (!c) return;
    noiseBurst(c, { start: 0, duration: 0.035, filterFreq: 5500, filterType: "highpass", gain: 0.05 });
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    ensureContext();
  }

  document.addEventListener("pointerdown", unlock, { once: true });

  return { playIntro, playClick, playHover };
})();
