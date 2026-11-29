# Scouting Report

Lernsoftware für die vier großen US-Sportligen: **NFL, NBA, MLB und College Football (FBS)**. 230 Teams mit Steckbriefen, interaktiver Karte und neun Lernmodi – auf Deutsch und Englisch, im Browser und als installierbare App (PWA), auch offline.

## Funktionen

- **Steckbriefe für alle 230 Teams**: Geschichte, Erfolge und Stadion in drei Abschnitten, Fakten, Gründung, Titel, Spielstätte, Kapazität, Teamfarben mit kopierbaren HEX-Codes und zehn Bannermuster
- **Interaktive Karte** der USA mit allen Standorten, Zoom, Verschieben und Bundesstaat-Ansicht
- **Neun Lernmodi**
  - Karteikarten
  - Logo-Quiz
  - Stadt & Stadion
  - Karten-Quiz
  - Division sortieren
  - Memory
  - Zeit-Challenge (60 Sekunden)
  - Wahr oder falsch
  - Alle aufzählen – als Liste oder auf der Karte, wahlweise mit verdeckten Treffern
- **Antworten auswählen oder eintippen** – mit Toleranz für kleine Tippfehler und Anzeige der richtigen Schreibweise
- **Namen im Logo abdecken** – optional für Logo-Quiz, Zeit-Challenge, Karteikarten und Memory
- **Lernfortschritt**: Ein Team gilt als gelernt, wenn es dreimal öfter richtig als falsch beantwortet wurde
- **Deutsch / Englisch**, **heller und dunkler Modus**

Der Fortschritt wird nur lokal im Browser (`localStorage`) gespeichert. Es gibt keine Konten, kein Tracking und keinen Server.

## Auf GitHub Pages veröffentlichen

1. Neues Repository auf GitHub anlegen.
2. Alle Dateien aus dieser ZIP ins Hauptverzeichnis des Repositorys hochladen (*Add file → Upload files*).
3. Unter **Settings → Pages** als Quelle *Deploy from a branch* wählen, Branch `main`, Ordner `/ (root)`, speichern.
4. Nach etwa einer Minute ist die App unter `https://<benutzername>.github.io/<repository>/` erreichbar.

### Als App installieren

- **Desktop (Chrome, Edge)**: Installations-Symbol in der Adressleiste oder Menü → *App installieren*
- **Android**: Menü → *Zum Startbildschirm hinzufügen* bzw. *App installieren*
- **iPhone / iPad (Safari)**: Teilen → *Zum Home-Bildschirm*

Nach dem ersten Aufruf funktioniert die App auch ohne Internetverbindung. Ohne Netz werden statt der Webschriften die Systemschriften verwendet.

## Lokal starten

Die App braucht keinen Build-Schritt. `index.html` lässt sich direkt im Browser öffnen. Für Offline-Modus und Installation ist ein lokaler Webserver nötig, zum Beispiel:

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst |
| `styles.css` | Gestaltung inklusive Dunkelmodus |
| `app.js` | App-Logik: Ansichten, Lernmodi, Karte, Übersetzungen |
| `data.js` | Teamdaten, Texte (DE/EN), Logos (eingebettet), Kartengeometrie |
| `manifest.webmanifest` | App-Manifest für die Installation |
| `sw.js` | Service Worker für den Offline-Betrieb |
| `favicon.svg`, `icon-*.png`, `apple-touch-icon.png` | App-Symbole |

Nach Änderungen an den Dateien in `sw.js` den Wert von `CACHE` anpassen, damit installierte Apps die neue Version laden.

## Datenstand und Hinweise

- Datenstand: November 2026.
- Alle Teamnamen, Logos und Marken sind Eigentum der jeweiligen Teams, Hochschulen und Ligen. Dieses Projekt ist ein privates Lernprojekt und steht in keiner Verbindung zu NFL, NBA, MLB oder NCAA.
- Karte auf Basis öffentlich verfügbarer US-Bundesstaatsgrenzen (Albers-Projektion).
