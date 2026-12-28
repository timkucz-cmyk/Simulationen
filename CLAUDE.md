# CLAUDE.md – Simulationen

Statische Website (GitHub Pages, Repo `timkucz-cmyk/Simulationen`) für Simulationen im
Mathe-/Physikunterricht am LMG Uetersen. Kein Build, keine Frameworks.

- Neue Simulation: Ablauf in `README.md` („Neue Simulation veröffentlichen“). Nur
  `simulationen.js` ergänzen, `index.html`/`katalog.html` nicht anfassen.
- Design der Portalseiten (Startseite, Katalog) und älterer Simulationen: ausschließlich Tokens aus
  `assets/lmg.css` (LMG-Designsystem). Keine neuen Farben.
  Ausnahme (Tim, 06.10.2026): Teilflächen im Flächenmodell (Mathe) in den Skriptfarben
  grün `#BCD684`, blau `#72BFE1`, rot `#EE705D`, orange `#FAC075` (Vorlage: `sims/mathe/binomische-formeln`).
  Ausnahme (Tim, 29.11.2026): Simulationen zu den Wissensplakaten in `sims/plakate/` im dunklen
  Plakat-Look (Variante S1) über das gemeinsame `sims/plakate/plakat.css` – Akzent Orange `#FFC08A` (Flur),
  Hellblau `#8FC1F0` (Kursräume), Titel in Barlow-Versalien; auch für iPads optimiert.
- **Neue Simulationen (Tim, 29.11.2026): im Plakat-Look** wie `sims/plakate/*` – dunkel, großes Kopfbild
  (`<header class="top" style="background-image:url(bild.jpg)">`, Bild ca. 1600 × 1000 px, JPEG ≤ 300 KB, frei
  lizenziert, Bildnachweis als `<p class="bildnachweis">` im Kopf), Kicker, Titel in Barlow-Versalien, Datenzeile,
  Leitfrage, feiner weißer Rahmen; Stylesheet `sims/plakate/plakat.css` einbinden (aus `sims/<fach>/<id>/`:
  `../../plakate/plakat.css`), `<html class="plakat kursraum">` (Hellblau). Hochformatige Motive als breiten Kopf
  mit Motiv rechts und unscharf verlängertem Hintergrund setzen (`background-position:right center`). Akzent für
  Mathe-Simulationen (Tim, 27.12.2026): Rot `#FF7A6B`, `<html class="plakat mathe">`; Farbwerte lokal in der
  Simulation setzen (Vorlage: `html.plakat.mathe` in `sims/mathe/punkte-im-raum/index.html`). Bestehende Simulationen
  bleiben im hellen LMG-Design; die Startseite/der Katalog ebenfalls.
- Stufe „Sonstiges“ (`id: "sonstiges"`, Tim, 29.11.2026): für Simulationen ohne Klassenstufe, z. B. die
  Wissensplakat-Simulationen; deren Zurück-Link zeigt auf `katalog.html?stufe=sonstiges&fach=…`.
- Lehrernotiz: zugeklappter Block „Für Lehrkräfte“ (`details.lehrkraft`) unten auf der
  Startseite der Simulation – Zweck, Vorwissen, Ablauf mit Zeiten, Hinweise.
- Auswahlseite und ihre Regeln: `AUSWAHLSEITE.md`. Änderungen an Startseite oder Katalog
  dort nachtragen, weil andere Plattformen danach gebaut werden.
- Daten bleiben `.js` (nicht `.json`), damit die Seiten auch per `file://` laufen.
- Lokale Vorschau: `.claude/launch.json` → `python -m http.server 8123`.
- Simulationen in `sims/` sind eigenständige HTML-Dateien; nicht an das Portal-CSS koppeln.
  Pflicht: Zurück-Link `.backlink` oben im Kopf auf `../../../katalog.html?stufe=…&fach=…`
  (Vorlage: `sims/physik/reihe-parallel/index.html`) und vor `</body>`
  `<script src="../../../assets/qr-teilen.js" defer></script>` – setzt rechts neben den Zurück-Link
  die Knöpfe „Link kopieren“ und „QR-Code“ zum Teilen der Seite (Tim, 23.11. und 28.12.2026).
- Texte auf Deutsch mit korrekten Umlauten und „deutschen Anführungszeichen“.
