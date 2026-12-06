# Viviflix

Netflix-artiger Fan-Klon für den Streamer **LetsHugo**, mit der (fiktiven) Serie
**"Hugo & xQWoqsik"** als Hauptinhalt. Reines HTML/CSS/JavaScript, kein Build-Tool,
kein Backend – alle Inhalte sind hartcodiert in [`js/data.js`](js/data.js).

> Fan-gemachtes Parodie-Projekt. Keine offizielle Verbindung zu Netflix, LetsHugo
> oder xQWoqsik. Alle Inhalte sind fiktiv.

## Projektstruktur

```
index.html              Seiten-Grundgerüst, lädt CSS/JS
css/style.css           Dark-Theme (Viviflix-Pink statt Netflix-Rot)
js/data.js              Alle Serien/Staffeln/Episoden (hier Inhalte anpassen)
js/i18n.js              Übersetzungen (DE/EN) für die Oberfläche
js/app.js               Rendering + einfaches Hash-Routing (#/, #/series/:id, #/settings)
docs/Hugo-xQWoqsik-Meetingsdoku.md   Separates Dokument zum Pflegen der "echten" Meetings/Treffen
```

## Lokal ansehen

Kein Node/Python nötig – einfach einen beliebigen statischen Server im Projektordner
starten (Doppelklick auf `index.html` funktioniert wegen der Skript-Einbindung **nicht**
zuverlässig in jedem Browser, ein kleiner lokaler Server ist zuverlässiger), z. B.:

- **Ohne Zusatz-Software**: `powershell -ExecutionPolicy Bypass -File scripts/serve.ps1` im Projektordner ausführen (startet einen winzigen Server auf Port 5173)
- **VS Code**: Erweiterung "Live Server" installieren → Rechtsklick auf `index.html` → "Open with Live Server"
- **Node ist installiert?** `npx serve .`
- **Python ist installiert?** `python -m http.server 5500`

Danach im Browser `http://localhost:<port>` öffnen.

## Inhalte anpassen

- Neue Episoden/Staffeln für "Hugo & xQWoqsik": in `js/data.js` im Objekt `HUGO_SERIES` ergänzen.
- Neue Platzhalter-Serien für die "Weitere Serien"-Reihe: in `OTHER_SERIES` ergänzen (`comingSoon: true`
  zeigt nur eine Karte mit "Demnächst verfügbar" statt einer echten Detailseite).
- Texte der Oberfläche (Buttons, Überschriften etc.): `js/i18n.js`.
- Farben/Theme: CSS-Variablen ganz oben in `css/style.css` (`--accent` etc.).

## Kostenlos hosten

Die Seite ist rein statisch (ein paar KB Text, keine Bilder) – jede der folgenden
Optionen reicht locker im kostenlosen Tarif:

1. **GitHub Pages** (empfohlen, dauerhaft kostenlos)
   - Projekt in ein GitHub-Repository pushen
   - Unter *Settings → Pages* den Branch (z. B. `main`) als Quelle wählen
   - Seite ist danach unter `https://<username>.github.io/<repo>/` erreichbar

2. **Netlify Drop** (am schnellsten, kein Account nötig für einen ersten Test)
   - Auf [app.netlify.com/drop](https://app.netlify.com/drop) den Projektordner per Drag & Drop hochladen
   - Für eine dauerhafte, bearbeitbare Seite lohnt sich ein (kostenloser) Account

3. **Vercel**
   - Projekt importieren (GitHub-Repo oder Ordner), Framework-Preset auf "Other" stellen
   - Kein Build-Schritt nötig, da reines HTML/CSS/JS

Auf diesem Rechner sind aktuell weder Git noch Node.js installiert – für GitHub Pages
wird Git gebraucht (oder der Upload direkt über die GitHub-Weboberfläche, Datei für Datei/Ordner
als ZIP). Sag Bescheid, wenn ich beim Einrichten von Git/einem GitHub-Repo helfen soll.
