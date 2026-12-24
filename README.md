# Henris und Fritz' Print & Play Sammlung (Deutsch)

Eine einfache statische Website mit Print-&-Play-Spielen, die wir uns gemeinsam mit KI (Claude) ausgedacht haben (PDF zum Ausdrucken).

Online: https://alikiff.github.io/henry-und-fritz-pnp/ (GitHub Pages, Branch `main`, Ordner `/`). Jeder Push auf `main` aktualisiert die Seite.

## Aufbau

- `index.html` – die Seite mit der Spieleliste
- `style.css` – das Aussehen
- `pdfs/` – die Spiele als PDF

## Ein Spiel hinzufügen

1. PDF nach `pdfs/` kopieren (Dateiname klein, ohne Leer- und Sonderzeichen, z. B. `mein-spiel.pdf`).
2. In `index.html` einen `<li><article class="game">…</article></li>`-Block kopieren und Titel,
   Beschreibung, Infos und Link anpassen.
3. Angelspiele stehen zuerst, sortiert von einfach nach schwer (`<p class="level">`: Einfach, Mittel,
   Für Geübte). Zurzeit: Fritz fischt!, Leinen los! Solo, Leinen los! (Grundspiel, Eismeer, Saga).
   Alle anderen Spiele kommen unter „Weitere Spiele“.

## Ansehen

`index.html` einfach im Browser öffnen, ein Server ist nicht nötig.
