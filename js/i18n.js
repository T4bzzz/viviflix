const I18N = {
  en: {
    navHome: "Home",
    navSeries: "Series",
    navSettings: "Settings",
    heroPlay: "Play",
    heroMoreInfo: "More Info",
    sectionPopular: "Popular on Viviflix",
    sectionMore: "More Series",
    matchLabel: "Match",
    comingSoon: "Coming soon",
    comingSoonToast: "Not set up yet – coming soon.",
    backToHome: "Back to Home",
    episodesLabel: "Episodes",
    settingsTitle: "Settings",
    settingsLanguage: "Language",
    settingsLanguageHint: "Changes the language for titles, descriptions and the interface.",
    whosWatching: "Who's watching?",
    switchProfile: "Switch profile",
    continueWatchingPrefix: "Continue watching, ",
    sectionContinue: "Continue Watching",
    progressSavedToast: "Progress saved (simulated, no real video).",
    searchPlaceholder: "Search series",
    searchResultsPrefix: "Results for ",
    searchEmpty: "No series found.",
    footerDisclaimer: "Fan-made parody project. Not affiliated with Netflix, LetsHugo or xQWoqsik. All content is fictional.",
  },
  de: {
    navHome: "Home",
    navSeries: "Serien",
    navSettings: "Einstellungen",
    heroPlay: "Abspielen",
    heroMoreInfo: "Mehr Infos",
    sectionPopular: "Beliebt bei Viviflix",
    sectionMore: "Weitere Serien",
    matchLabel: "Passt",
    comingSoon: "Demnächst verfügbar",
    comingSoonToast: "Noch nicht eingerichtet – kommt bald.",
    backToHome: "Zurück zur Startseite",
    episodesLabel: "Episoden",
    settingsTitle: "Einstellungen",
    settingsLanguage: "Sprache",
    settingsLanguageHint: "Ändert die Sprache für Titel, Beschreibungen und die Oberfläche.",
    whosWatching: "Wer schaut gerade?",
    switchProfile: "Profil wechseln",
    continueWatchingPrefix: "Weiter schauen, ",
    sectionContinue: "Weiter schauen",
    progressSavedToast: "Fortschritt gespeichert (simuliert, kein echtes Video).",
    searchPlaceholder: "Serien suchen",
    searchResultsPrefix: "Ergebnisse für ",
    searchEmpty: "Keine Serie gefunden.",
    footerDisclaimer: "Fan-gemachtes Parodie-Projekt. Keine offizielle Verbindung zu Netflix, LetsHugo oder xQWoqsik. Alle Inhalte sind fiktiv.",
  },
};

function getLang() {
  return localStorage.getItem("viviflix_lang") || "de";
}

function setLang(lang) {
  localStorage.setItem("viviflix_lang", lang);
}

function t(key) {
  const lang = getLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}
