/* =========================================================
   Katalog der Simulationen
   Neue Simulation veröffentlichen = Ordner unter sims/<fach>/<id>/
   anlegen und hier unten einen Eintrag in SIMULATIONEN ergänzen.
   (Als .js statt .json, damit die Seite auch per Doppelklick
   lokal funktioniert – fetch() ist bei file:// gesperrt.)
   ========================================================= */

window.PLATTFORM = {
  name: "Simulationen",
  untertitel: "Interaktive Simulationen und digitale Lernzirkel für den Mathematik- und Physikunterricht. Wähle deine Klassenstufe und dein Fach, um passende Simulationen zu finden.",
  schule: "Ludwig-Meyn-Gymnasium Uetersen",
  zielseite: "katalog.html",

  // Reihenfolge = Reihenfolge der Kacheln. "gruppe" steuert die Zwischenüberschrift,
  // "kurz" die kleine Zeile über der Zahl (fehlt sie, steht dort „Klasse“).
  // \u00AD = weiches Trennzeichen, damit lange Wörter auf dem Handy sauber umbrechen.
  stufen: [
    { id: "5",  zahl: "5",  name: "Klasse 5",  gruppe: "Sekundarstufe I" },
    { id: "6",  zahl: "6",  name: "Klasse 6",  gruppe: "Sekundarstufe I" },
    { id: "7",  zahl: "7",  name: "Klasse 7",  gruppe: "Sekundarstufe I" },
    { id: "8",  zahl: "8",  name: "Klasse 8",  gruppe: "Sekundarstufe I" },
    { id: "9",  zahl: "9",  name: "Klasse 9",  gruppe: "Sekundarstufe I" },
    { id: "10", zahl: "10", name: "Klasse 10", gruppe: "Sekundarstufe I" },
    { id: "E",  zahl: "E",  name: "Einführungs\u00ADphase", kurz: "Einführung",     gruppe: "Sekundarstufe II" },
    { id: "Q1", zahl: "Q1", name: "Qualifikations\u00ADphase 1", kurz: "Qualifikation",  gruppe: "Sekundarstufe II" },
    { id: "Q2", zahl: "Q2", name: "Qualifikations\u00ADphase 2", kurz: "Qualifikation",  gruppe: "Sekundarstufe II" },
    { id: "sonstiges", zahl: "+", name: "Sonstiges", kurz: "Sonstiges", gruppe: "Weitere" }
  ],

  // "zeichen" steht groß auf der Fach-Kachel der Startseite, "symbol" im Katalog,
  // wenn eine Simulation kein Vorschaubild hat.
  faecher: [
    { id: "mathe",  name: "Mathematik", zeichen: "∫",
      symbol: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 40h36M10 44V6"/><path d="M4 11l6-5 6 5" stroke-width="2.2"/><path d="M14 36c6-2 9-24 16-24s6 14 12 14"/></svg>' },
    { id: "physik", name: "Physik", zeichen: "λ",
      symbol: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><ellipse cx="24" cy="24" rx="20" ry="8"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"/><circle cx="24" cy="24" r="3" fill="currentColor" stroke="none"/></svg>' }
  ]
};

/* ---------------------------------------------------------
   Pflichtfelder: id, titel, fach, stufen, pfad
   Optional:      thema, beschreibung, vorschau, sozialform, dauer, datum (JJJJ-MM-TT)
   "stufen" ist eine Liste – eine Simulation darf in mehreren Stufen auftauchen.
   "datum" steuert das Badge „Neu“ (21 Tage) und die Sortierung (neueste zuerst).
   --------------------------------------------------------- */
window.SIMULATIONEN = [
  {
    id: "zufallsgenerator-mathe",
    titel: "Zufallsgenerator – Schüler ziehen, Gruppen auslosen",
    fach: "mathe",
    stufen: ["sonstiges"],
    thema: "Werkzeug für Lehrkräfte",
    beschreibung: "Zufällig Schüler ziehen, Gruppen und Gruppenpuzzle auslosen. Die Klassenliste wird am Gerät als classes.zip gewählt und bleibt dort, die Seite enthält keine Schülerdaten. Mit Link zum Namen-Trainer.",
    pfad: "werkzeuge/zufallsgenerator.html",
    sozialform: "Lehrkraft am Beamer, iPad oder Handy",
    datum: "2026-12-03"
  },
  {
    id: "zufallsgenerator-physik",
    titel: "Zufallsgenerator – Schüler ziehen, Gruppen auslosen",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Werkzeug für Lehrkräfte",
    beschreibung: "Zufällig Schüler ziehen, Gruppen und Gruppenpuzzle auslosen. Die Klassenliste wird am Gerät als classes.zip gewählt und bleibt dort, die Seite enthält keine Schülerdaten. Mit Link zum Namen-Trainer.",
    pfad: "werkzeuge/zufallsgenerator.html",
    sozialform: "Lehrkraft am Beamer, iPad oder Handy",
    datum: "2026-12-03"
  },
  {
    id: "gps-uhren",
    titel: "GPS braucht Einstein – Uhren im Satelliten",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Wissensplakat · Alltagstechnik",
    beschreibung: "Schieb einen Satelliten hoch und runter: Schwerkraft und Tempo verstellen seine Uhr – finde die Höhe, in der sie richtig geht.",
    pfad: "sims/plakate/gps-uhren/",
    vorschau: "sims/plakate/gps-uhren/vorschau.png",
    sozialform: "Einzeln am iPad oder Handy (QR-Code am Plakat)",
    dauer: "5–10 min",
    datum: "2026-11-29"
  },
  {
    id: "glasfaser",
    titel: "Licht um die Kurve – Glasfaser",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Wissensplakat · Alltagstechnik",
    beschreibung: "Sperr Licht im Glas ein: Totalreflexion an einer Grenzfläche und in einem gebogenen Lichtleiter.",
    pfad: "sims/plakate/glasfaser/",
    vorschau: "sims/plakate/glasfaser/vorschau.png",
    sozialform: "Einzeln am iPad oder Handy (QR-Code am Plakat)",
    dauer: "5–10 min",
    datum: "2026-11-29"
  },
  {
    id: "gegenschall",
    titel: "Stille durch Gegenschall",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Wissensplakat · Alltagstechnik",
    beschreibung: "Lösch Lärm mit einer zweiten Welle aus – Interferenz wie im Noise-Cancelling-Kopfhörer, mit Ton.",
    pfad: "sims/plakate/gegenschall/",
    vorschau: "sims/plakate/gegenschall/vorschau.png",
    sozialform: "Einzeln am iPad oder Handy (QR-Code am Plakat)",
    dauer: "5–10 min",
    datum: "2026-11-29"
  },
  {
    id: "led-farbe",
    titel: "Licht aus der Lücke – LED-Farben",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Wissensplakat · Alltagstechnik",
    beschreibung: "Stell die Bandlücke einer LED ein und sieh, welche Farbe entsteht – von Infrarot bis UV.",
    pfad: "sims/plakate/led-farbe/",
    vorschau: "sims/plakate/led-farbe/vorschau.png",
    sozialform: "Einzeln am iPad oder Handy (QR-Code am Plakat)",
    dauer: "5–10 min",
    datum: "2026-11-29"
  },
  {
    id: "kernfusion",
    titel: "Kernfusion – Wie heiß muss es sein?",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Wissensplakat · Forschung",
    beschreibung: "Viele Kerne im heißen Plasma: Nur die schnellsten Paare überwinden die Abstoßung und verschmelzen. Mit abschaltbarem Magnetkäfig.",
    pfad: "sims/plakate/kernfusion/",
    vorschau: "sims/plakate/kernfusion/vorschau.png",
    sozialform: "Einzeln am iPad oder Handy (QR-Code am Plakat)",
    dauer: "5–10 min",
    datum: "2026-11-29"
  },
  {
    id: "windkraft",
    titel: "Windenergieanlage – doppelter Wind, achtfache Leistung",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Wissensplakat · Ingenieurtechnik",
    beschreibung: "Wind und Rotordurchmesser einstellen, Leistung in MW und Haushalten ablesen; mit Betz-Grenze, Nennleistung und Sturmabschaltung.",
    pfad: "sims/plakate/windkraft/",
    vorschau: "sims/plakate/windkraft/vorschau.png",
    sozialform: "Einzeln am iPad oder Handy (QR-Code am Plakat)",
    dauer: "5–10 min",
    datum: "2026-11-29"
  },
  {
    id: "hydraulik",
    titel: "Hydraulik – ein Auto mit dem kleinen Finger heben",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Wissensplakat · Ingenieurtechnik",
    beschreibung: "Pumpen am kleinen Kolben: Gleicher Druck verstärkt die Kraft, doch der Weg wird im selben Maß kleiner.",
    pfad: "sims/plakate/hydraulik/",
    vorschau: "sims/plakate/hydraulik/vorschau.png",
    sozialform: "Einzeln am iPad oder Handy (QR-Code am Plakat)",
    dauer: "5–10 min",
    datum: "2026-11-29"
  },
  {
    id: "urknall",
    titel: "Urknall – Wo ist die Mitte des Universums?",
    fach: "physik",
    stufen: ["sonstiges"],
    thema: "Wissensplakat · Universum",
    beschreibung: "Das Universum dehnt sich aus; jede Galaxie kann die Heimat sein, von der aus alle anderen fliehen (Hubble-Gesetz, Rotverschiebung).",
    pfad: "sims/plakate/urknall/",
    vorschau: "sims/plakate/urknall/vorschau.png",
    sozialform: "Einzeln am iPad oder Handy (QR-Code am Plakat)",
    dauer: "5–10 min",
    datum: "2026-11-29"
  },
  {
    id: "sonnendach",
    titel: "Sonnendach – Licht und Schatten am Fahrradunterstand",
    fach: "mathe",
    stufen: ["Q1"],
    thema: "Analytische Geometrie",
    beschreibung: "Ein Fahrradunterstand mit Solar-Pultdach, ein Fahnenmast und die Sonne als drehbares 3D-Modell. Drei Stationen: Sonnenanteil als Projektion auf den Normalenvektor (Skalarprodukt, Winkel, Vorzeichen), Schatten der Mastspitze als Schnittpunkt von Gerade und Ebene mit Streiflicht als Parallelfall, wandernde Sonne als Geradenschar und neigbares Modul als Ebenenschar.",
    pfad: "sims/mathe/sonnendach/",
    vorschau: "sims/mathe/sonnendach/vorschau.png",
    sozialform: "Unterrichtsgespräch am Beamer, Partnerarbeit am iPad",
    dauer: "3 Stationen, 10–25 min",
    datum: "2026-11-16"
  },
  {
    id: "wasserstrahl",
    titel: "Wasserstrahl – ein Glas füllt sich",
    fach: "mathe",
    stufen: ["7"],
    thema: "Funktionen · Proportionale Zuordnungen",
    beschreibung: "Einstiegsexperiment digital: Ein Messbecher füllt sich unter einem gleichmäßigen Wasserstrahl, alle 5 Sekunden wird der Wasserstand markiert. Wertetabelle, Vervielfachen, Quotient V : t, Graph mit Lineal und Formel erkunden, zwei Strahlstärken vergleichen. Für Schnelle: Erlenmeyerkolben als Gegenbeispiel.",
    pfad: "sims/mathe/wasserstrahl/",
    vorschau: "sims/mathe/wasserstrahl/vorschau.png",
    sozialform: "Gruppenarbeit (2–3) am iPad",
    dauer: "ca. 30 min",
    datum: "2026-11-04"
  },
  {
    id: "extremwerte",
    titel: "Extremwerte in Sachaufgaben",
    fach: "mathe",
    stufen: ["E"],
    thema: "Differenzialrechnung",
    beschreibung: "Selbstgesteuerter Lernpfad: Lösungsbeispiel lesen und erklären, dann allein ein Hühnergehege und eine Schülerfirma optimieren – Zielfunktion aufstellen, Signalwörter markieren, Definitionsmenge begründen, Kriterien und Randwerte prüfen. Austausch mit wechselnden Partnern (Karte 1 trifft Karte 2: gleiche Zielfunktion, anderes Ergebnis), Regelhefteintrag und Kurzpräsentationen.",
    pfad: "sims/mathe/extremwerte/",
    vorschau: "sims/mathe/extremwerte/vorschau.png",
    sozialform: "Einzel- und Partnerarbeit, Präsentation",
    dauer: "Doppelstunde",
    datum: "2026-11-01"
  },
  {
    id: "schlittenberg",
    titel: "Schlittenberg: Energie, Arbeit und Leistung",
    fach: "physik",
    stufen: ["E"],
    thema: "Mechanik · Energie",
    beschreibung: "Eine Person zieht ein Kind auf dem Schlitten auf den Berg: Die Arbeit W fließt als Pfeil über die Systemgrenze, der Energie-Rucksack des Kindes füllt sich mit Lageenergie. Ein langsamer und ein schneller Aufstieg im Vergleich veranschaulichen die Leistung P = W / t; bei der Abfahrt wird Lageenergie zu Bewegungsenergie, mit Reibung verlässt Energie das System. Ohne Arbeitsaufträge.",
    pfad: "sims/physik/schlittenberg/",
    vorschau: "sims/physik/schlittenberg/vorschau.png",
    sozialform: "Unterrichtsgespräch am Beamer",
    dauer: "ca. 10 min",
    datum: "2026-11-01"
  },
  {
    id: "schlittenberg-10",
    titel: "Schlittenberg: Energie, Arbeit und Leistung",
    fach: "physik",
    stufen: ["10"],
    thema: "Mechanik · Energie",
    beschreibung: "Eine Person zieht ein Kind auf dem Schlitten auf den Berg: Die Arbeit W fließt als Pfeil über die Systemgrenze, der Energie-Rucksack des Kindes füllt sich mit Lageenergie. Ein langsamer und ein schneller Aufstieg im Vergleich veranschaulichen die Leistung P = W / t; bei der Abfahrt wird Lageenergie zu Bewegungsenergie, mit Reibung verlässt Energie das System. Ohne Arbeitsaufträge.",
    pfad: "sims/physik/schlittenberg-10/",
    vorschau: "sims/physik/schlittenberg-10/vorschau.png",
    sozialform: "Unterrichtsgespräch am Beamer",
    dauer: "ca. 10 min",
    datum: "2026-11-05"
  },
  {
    id: "reihe-parallel",
    titel: "Lernzirkel: Reihen- und Parallelschaltung",
    fach: "physik",
    stufen: ["10"],
    thema: "Elektrizitätslehre",
    beschreibung: "Acht Stationen mit der PhET-Simulation „Stromkreise schalten“: Spannung, Stromstärke und Widerstand in Reihen- und Parallelschaltungen messen, auswerten und selbst prüfen.",
    pfad: "sims/physik/reihe-parallel/",
    vorschau: "sims/physik/reihe-parallel/vorschau.png",
    sozialform: "Partnerarbeit",
    dauer: "ca. 2 Doppelstunden",
    datum: "2026-09-30"
  },
  {
    id: "kirchhoff",
    titel: "Kirchhoff’sche Gesetze erkunden",
    fach: "physik",
    stufen: ["10"],
    thema: "Elektrizitätslehre",
    beschreibung: "Eigene interaktive Schaltung mit Strom- und Spannungsmessern: Knotenregel und Maschenregel in fünf Aufträgen entdecken, mit Schaltern und drittem Zweig variieren und zum Schluss Werte ohne Messgerät vorhersagen.",
    pfad: "sims/physik/kirchhoff/",
    vorschau: "sims/physik/kirchhoff/vorschau.png",
    sozialform: "Partnerarbeit",
    dauer: "Doppelstunde",
    datum: "2026-10-06"
  },
  {
    id: "waagerechter-wurf",
    titel: "Waagerechter Wurf erarbeiten",
    fach: "physik",
    stufen: ["E"],
    thema: "Mechanik",
    beschreibung: "In fünf Stufen mit der PhET-Simulation „Projektilbewegung“: Flugzeit und Wurfweite untersuchen, die Bewegung in zwei Teilbewegungen zerlegen, die Bahnkurve herleiten und die Aufprallgeschwindigkeit berechnen.",
    pfad: "sims/physik/waagerechter-wurf/",
    vorschau: "sims/physik/waagerechter-wurf/vorschau.png",
    sozialform: "Einzel- und Partnerarbeit",
    dauer: "Doppelstunde",
    datum: "2026-09-30"
  },
  {
    id: "tracker-tutorial",
    titel: "Tracker: Videoanalyse im Browser",
    fach: "physik",
    stufen: ["E"],
    thema: "Mechanik · Dynamik",
    beschreibung: "Anleitung zu Tracker Online: Video öffnen, Maßstab und Koordinatensystem setzen, Punkte von Hand oder automatisch verfolgen, Abstände messen, Daten exportieren. Mit Übungsvideo und Selbstkontrolle, ohne Vorgaben zum Experiment.",
    pfad: "sims/physik/tracker-tutorial/",
    vorschau: "sims/physik/tracker-tutorial/vorschau.png",
    sozialform: "Einzel- und Partnerarbeit, selbstständig",
    dauer: "ca. 45 min",
    datum: "2026-12-11"
  },
  {
    id: "binomische-formeln",
    titel: "Binomische Formeln entdecken",
    fach: "mathe",
    stufen: ["8"],
    thema: "Terme und Gleichungen",
    beschreibung: "Drei Stationen mit aufeinander aufbauenden Aufträgen: Termwerte von (a + b)² und a² + b² vergleichen und im Muster der Differenz 2ab entdecken, das Quadrat (a + b)² als Flächenpuzzle legen und ein L-Stück zum Rechteck (a + b) · (a − b) umlegen.",
    pfad: "sims/mathe/binomische-formeln/",
    vorschau: "sims/mathe/binomische-formeln/vorschau.png",
    sozialform: "Partnerarbeit",
    dauer: "ca. 25 min",
    datum: "2026-10-06"
  },
  {
    id: "halbwertszeit",
    titel: "Halbwertszeit und Verdopplungszeit",
    fach: "mathe",
    stufen: ["10"],
    thema: "Exponentialfunktionen",
    beschreibung: "Koffein im Körper und Geld mit Zinseszins: Am Graphen den Startpunkt verschieben und sehen, dass es immer gleich lange bis zur Hälfte bzw. zum Doppelten dauert. Treppe der Halbierungen, Ablesen bis 60 Stunden (nie 0), 72er-Regel und eine freie Funktion a · bˣ.",
    pfad: "sims/mathe/halbwertszeit/",
    vorschau: "sims/mathe/halbwertszeit/vorschau.png",
    sozialform: "Plenum am Beamer",
    dauer: "ca. 6 min",
    datum: "2026-11-05"
  },
  {
    id: "logarithmus",
    titel: "Logarithmus – wie oft mal b?",
    fach: "mathe",
    stufen: ["10"],
    thema: "Exponentialfunktionen",
    beschreibung: "Auf einer Doppelleiter Exponenten als Anzahl der Faktoren zählen, mit einer Lupe nicht ganzzahlige Exponenten eingrenzen und dabei sehen, warum man nicht linear schätzen darf. Dann erst der Taschenrechner, zum Schluss eine Exponentialgleichung im Sachkontext (Papier bis zum Mond).",
    pfad: "sims/mathe/logarithmus/",
    vorschau: "sims/mathe/logarithmus/vorschau.png",
    sozialform: "Partnerarbeit",
    dauer: "ca. 50 min",
    datum: "2026-10-30"
  },
  {
    id: "ungleichungen",
    titel: "Ungleichungen – warum dreht sich das Zeichen?",
    fach: "mathe",
    stufen: ["8"],
    thema: "Terme und Gleichungen",
    beschreibung: "Zwei Zahlen auf der Zahlengeraden addieren oder mit einem Faktor multiplizieren: Bei negativen Faktoren wird an der 0 gespiegelt und die Reihenfolge dreht sich um. Im zweiten Teil Lösungsmengen Zahl für Zahl prüfen und falsche Umformungen entlarven.",
    pfad: "sims/mathe/ungleichungen/",
    vorschau: "sims/mathe/ungleichungen/vorschau.png",
    sozialform: "Unterrichtsgespräch am Beamer",
    dauer: "ca. 10 min",
    datum: "2026-10-23"
  },
  {
    id: "flaechen",
    titel: "Eindeutig? Gleich groß? – Dreiecke und Vierecke",
    fach: "mathe",
    stufen: ["8"],
    thema: "Geometrie",
    beschreibung: "Drei Stationen: Mit dem Zirkelkreis ein Dreieck aus c, α und a konstruieren – kein, ein oder zwei Dreiecke (Kongruenzsatz SsW). Ein Gelenkviereck mit vier festen Seiten verformen und mit der Diagonale starr machen. Parallelogramm und Dreieck scheren: Der Flächeninhalt bleibt, der Umfang nicht – Zerlegen zeigt A = g · h.",
    pfad: "sims/mathe/flaechen/",
    vorschau: "sims/mathe/flaechen/vorschau.png",
    sozialform: "Unterrichtsgespräch am Beamer, Partnerarbeit",
    dauer: "3 Teile, je 10–25 min",
    datum: "2026-11-04"
  }
];
