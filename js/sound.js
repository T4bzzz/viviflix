// Echte Sound-Dateien (lizenzfrei von Mixkit, siehe assets/sounds/CREDITS.md),
// kein Netflix-Originalton - der ist markenrechtlich geschuetzt.

const AudioEngine = (function () {
  const FILES = {
    intro: "assets/sounds/intro.wav",
    click: "assets/sounds/click.wav",
    hover: "assets/sounds/hover.wav",
  };
  const VOLUME = { intro: 0.55, click: 0.5, hover: 0.3 };

  // Vorab laden, damit der erste Klick/Hover nicht verzoegert abspielt.
  const cache = {};
  Object.keys(FILES).forEach((key) => {
    const audio = new Audio(FILES[key]);
    audio.preload = "auto";
    cache[key] = audio;
  });

  function play(key) {
    const template = cache[key];
    if (!template) return;
    const audio = template.cloneNode(true);
    audio.volume = VOLUME[key] ?? 1;
    audio.play().catch(() => {
      // Autoplay-Policy: vor der ersten echten Nutzer-Interaktion blockieren
      // Browser Audio - danach klappt es, daher einfach stumm ignorieren.
    });
  }

  function playIntro() {
    play("intro");
  }

  function playClick() {
    play("click");
  }

  function playHover() {
    play("hover");
  }

  return { playIntro, playClick, playHover };
})();
