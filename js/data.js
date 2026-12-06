// Alle Inhalte sind fiktiv/Fan-Content (Parodie) und hartcodiert – kein Backend nötig.

const HUGO_SERIES = {
  id: "hugo-xqwoqsik",
  comingSoon: false,
  title: { en: "Hugo & xQWoqsik", de: "Hugo & xQWoqsik" },
  tagline: {
    en: "From duo-queue partners to something more.",
    de: "Von Duo-Queue-Partnern zu mehr.",
  },
  description: {
    en: "A mockumentary following LetsHugo and xQWoqsik from their very first match to whatever this is turning into. Fan-made, lighthearted, not an official account of real events.",
    de: "Eine Mockumentary über LetsHugo und xQWoqsik – von ihrem allerersten gemeinsamen Match bis zu dem, was daraus geworden ist. Fan-gemacht, augenzwinkernd, keine offizielle Dokumentation echter Ereignisse.",
  },
  match: "97%",
  year: "2026",
  seasons: [
    {
      number: 0,
      label: { en: "Prologue", de: "Prolog" },
      episodes: [
        {
          number: 1,
          title: { en: "The First Meeting", de: "Das erste Treffen" },
          duration: "18 min",
          description: {
            en: "Before there was a show, there were just two strangers who got matched in the same lobby. Nobody expected anything. That's exactly why it's Episode 1.",
            de: "Bevor es eine Serie war, waren es nur zwei Fremde, die in dieselbe Lobby gematcht wurden. Niemand hat irgendwas erwartet. Genau deshalb ist es Episode 1.",
          },
        },
      ],
    },
    {
      number: 1,
      label: { en: "Season 1 – Strangers to Duo Partners", de: "Staffel 1 – Fremde zu Duo-Partnern" },
      episodes: [
        { number: 1, title: { en: "One More Round", de: "Noch eine Runde" }, duration: "24 min", description: { en: "\"One more round\" turns into four hours.", de: "„Noch eine Runde“ wird zu vier Stunden." } },
        { number: 2, title: { en: "Who Actually Won?", de: "Wer hat jetzt gewonnen?" }, duration: "21 min", description: { en: "A disagreement about the scoreboard that the comments never let go of.", de: "Ein Streit um die Punktetafel, den die Kommentare nie vergessen." } },
        { number: 3, title: { en: "The First Argument", de: "Der erste Streit" }, duration: "26 min", description: { en: "Turns out they can fight about strategy just as well as they play together.", de: "Es stellt sich heraus: Streiten über Strategie geht genauso gut wie zusammen zu spielen." } },
        { number: 4, title: { en: "Inside Jokes Only", de: "Nur noch Inside Jokes" }, duration: "19 min", description: { en: "Chat is now 80% references nobody outside this duo understands.", de: "Der Chat besteht jetzt zu 80% aus Referenzen, die niemand außerhalb von diesen zwei zweien versteht." } },
        { number: 5, title: { en: "Chat Notices", de: "Der Chat merkt was" }, duration: "23 min", description: { en: "The comment section starts connecting dots. The duo pretends not to see it.", de: "Die Kommentare fangen an, Dinge zusammenzureimen. Die beiden tun, als würden sie es nicht sehen." } },
        { number: 6, title: { en: "First Co-Stream", de: "Der erste gemeinsame Stream" }, duration: "31 min", description: { en: "Two channels, one call, one chaotic chat merge.", de: "Zwei Kanäle, ein Call, ein chaotischer Chat-Merge." } },
      ],
    },
    {
      number: 2,
      label: { en: "Season 2 – It's Getting Real", de: "Staffel 2 – Es wird ernst" },
      episodes: [
        { number: 1, title: { en: "Meeting Offline", de: "Offline treffen" }, duration: "28 min", description: { en: "The duo meets up in person for the first time. The internet loses it.", de: "Die beiden treffen sich zum ersten Mal persönlich. Das Internet dreht durch." } },
        { number: 2, title: { en: "Road Trip", de: "Roadtrip" }, duration: "33 min", description: { en: "A trip that was supposed to be \"just friends hanging out.\"", de: "Ein Trip, der eigentlich „nur als Freunde“ geplant war." } },
        { number: 3, title: { en: "Hard to Ignore", de: "Schwer zu übersehen" }, duration: "22 min", description: { en: "The chemistry on stream stops being subtle.", de: "Die Chemie im Stream ist nicht mehr zu übersehen." } },
        { number: 4, title: { en: "A Confession?", de: "Ein Geständnis?" }, duration: "25 min", description: { en: "Something almost gets said on stream. Almost.", de: "Fast wird etwas im Stream ausgesprochen. Fast." } },
        { number: 5, title: { en: "The Community Reacts", de: "Die Community reagiert" }, duration: "20 min", description: { en: "Clips, theories, and way too many fan edits.", de: "Clips, Theorien und viel zu viele Fan-Edits." } },
        { number: 6, title: { en: "What Now?", de: "Was jetzt?" }, duration: "29 min", description: { en: "Season 2 ends on a question nobody answers out loud.", de: "Staffel 2 endet mit einer Frage, die niemand laut beantwortet." } },
      ],
    },
    {
      number: "bonus",
      label: { en: "Bonus Content", de: "Bonus-Content" },
      episodes: [
        { number: 1, title: { en: "Just Chatting #1", de: "Nur kurz quatschen #1" }, duration: "12 min", description: { en: "No game, no plan, just a call that ran too long.", de: "Kein Spiel, kein Plan, nur ein Call, der viel zu lange ging." } },
        { number: 2, title: { en: "Just Chatting #2", de: "Nur kurz quatschen #2" }, duration: "15 min", description: { en: "Round two of talking about nothing in particular.", de: "Runde zwei vom Reden über eigentlich nichts." } },
        { number: 3, title: { en: "Behind the Screen", de: "Behind the Screen" }, duration: "17 min", description: { en: "What actually happens between recordings.", de: "Was zwischen den Aufnahmen wirklich passiert." } },
      ],
    },
  ],
};

const OTHER_SERIES = [
  { id: "letshugo-solo", comingSoon: true, title: { en: "LetsHugo Solo", de: "LetsHugo Solo" } },
  { id: "random-squad-chaos", comingSoon: true, title: { en: "Random Squad Chaos", de: "Random Squad Chaos" } },
  { id: "viviflix-originals", comingSoon: true, title: { en: "Viviflix Originals: Behind the Screen", de: "Viviflix Originals: Behind the Screen" } },
  { id: "clutch-or-nothing", comingSoon: true, title: { en: "Clutch or Nothing", de: "Clutch or Nothing" } },
  { id: "late-night-talks", comingSoon: true, title: { en: "Late Night Talks", de: "Late Night Talks" } },
];

const ALL_SERIES = [HUGO_SERIES, ...OTHER_SERIES];

// Profilbilder: einfach eine Datei mit exakt diesem Namen in assets/avatars/
// ablegen (z.B. assets/avatars/hugo.jpg) - wird automatisch zugeschnitten
// (object-fit: cover). Ohne Datei wird der Farbkreis mit Initialen gezeigt.
const PROFILES = [
  { id: "hugo", name: "Hugo", initials: "H", colorFrom: "#f0167c", colorTo: "#6a0d7a", avatar: "assets/avatars/hugo.png" },
  { id: "oksana", name: "Oksana", initials: "O", colorFrom: "#16c2f0", colorTo: "#1b2a6a", avatar: "assets/avatars/oksana.png" },
  { id: "t4bzzz", name: "t4bzzz", initials: "T", colorFrom: "#9d4edd", colorTo: "#240046", avatar: "assets/avatars/t4bzzz.webp" },
];
