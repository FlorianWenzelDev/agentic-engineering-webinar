# Spec 3 – Epic 2: Datums-Logik, Mini-Games & Finale (gehärtet)

## Meta

- **Nummer:** 3
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen (gehärtet, Frontier leer, Finale-Design gewählt: Variante A)
- **Quelle:** `spec1.md` (Runde 1: Aufgabenmix, Finale-Stärke) + `spec2.md` (Epic-1-Abschluss, Abschnitt „Offen für Epic 2")

## Ausgangslage

Epic 1 ist gebaut und gemerged (12 Stufen, ausschließlich `mc`, Freischaltung, Persistenz, Reset). Epic 2 umfasst laut `spec2.md`: `text`-, `speedclick`- und `memory`-Aufgaben, `COUNTDOWN_ENABLED` mit Datums-Logik sowie das große Mitternachts-Finale. Aus `spec1.md` sind bereits verbindlich: **8× `mc`, 2× `text`, 1× `speedclick`, 1× `memory`**; `sequence` entfällt; Finale als **Canvas-Feuerwerk in drei Phasen (~8–10 s)** mit Gruß, **Sound nur per Opt-in**, `prefers-reduced-motion` wird respektiert.

## Design-Tree dieser Runde

### Runde 1

#### Q1 – Aufgaben-Verteilung auf die 12 Stufen

- **Frage:** Welche Stufen wechseln den Typ? Vorschlag: `text` = Stufe 2 (Bleigießen) und Stufe 8 („New Year's Eve"); `speedclick` = Stufe 6 (Halbzeit); `memory` = Stufe 10 (Glücksbringer); `mc` bleibt für 1, 3, 4, 5, 7, 9, 11, 12.
- **Empfehlung:** So verteilen.
- **Antwort Nutzer:** „Q1 passt so."

#### Q2 – `text`-Mechanik

- **Frage:** Akzeptierte Schreibweisen als `accepted`-Liste, normalisierter Vergleich, Absenden per Button und Enter, falsch = Blindgänger.
- **Empfehlung:** Mehrere akzeptierte Schreibweisen, großzügige Normalisierung.
- **Antwort Nutzer:** Die Antwort muss **nur ungefähr** stimmen; bei falschen Eingaben sollen **Tipps** gegeben werden, um auf die Lösung zu kommen; **nach 3 falschen Eingaben** soll es die Möglichkeit zur **Gesamtaufklärung** geben, falls keine weiteren Versuche gewünscht sind.

#### Q3 – `speedclick`-Mechanik

- **Frage:** Fünf nummerierte Lunten aufsteigend, 15 s, Tastatur, ungetimte Alternative.
- **Empfehlung:** 5 Ziele aufsteigend, 15 s, Tastatur, ungetimte Alternative direkt am Mini-Game.
- **Antwort Nutzer:** Zahlen **nicht fest 1–5**, sondern unregelmäßig (Beispiel 2, 9, 65); **Zahlenraum bis 200** ist okay; Zeitlimit **10 s** statt 15 s (soll eine Challenge sein); ungetimte Alternative bleibt.

#### Q4 – `memory`-Mechanik

- **Frage:** 6 Paare, kein Zeitlimit, Fehlpaar deckt sich still wieder zu.
- **Empfehlung:** Ja, so; Frage nach zusätzlicher Blindgänger-Meldung.
- **Antwort Nutzer:** Stilles Zurückdrehen reicht; zusätzlich ein **Zähler der gemachten Züge** (Zug = zwei aufgedeckte Karten).

#### Q5 – `COUNTDOWN_ENABLED` & Datums-Logik

- **Frage:** Toggle `countdownEnabled` in `js/config.js` (Standard `false`), 31.12./1.1. lokal ganztägig, außerhalb verriegelt + Banner, Fortschritt bleibt erhalten, URL-Overrides `?countdown=1` und `?date=YYYY-MM-DD`.
- **Empfehlung:** Ja, inklusive URL-Overrides.
- **Antwort Nutzer:** „spricht von meiner Seite aus nichts dagegen."

#### Q6 – Finale-UX

- **Frage:** Automatisches Vollbild-Overlay nach Stufe N, drei Phasen, Sound aus + „Ton an", danach „Nochmal ansehen"/„Schließen", kein Auto-Start nach Reload, statische Variante bei `prefers-reduced-motion`.
- **Empfehlung:** Ja, so.
- **Antwort Nutzer:** Klingt gut; es sollen aber **zwei Mockups für das Finale** entstehen; der Stil soll zum aktuellen Design passen.

### Runde 2

#### Q7 – `text`-Details

- **Frage:** Was heißt „ungefähr richtig" konkret? Wie sehen die Tipps aus, und was passiert nach der Gesamtaufklärung?
- **Empfehlung:** `accepted`-Liste + Normalisierung (Groß/Klein, Leerzeichen, Satzzeichen, Umlaute) + Tippfehler-Toleranz (1 Buchstabe bei kurzen, 2 bei längeren Antworten); Tipp 1 = Wortlänge, Tipp 2 = Muster mit erstem Buchstaben; nach dem dritten Fehler „Lösung zeigen", das die Stufe zündet („Mit Hilfe gezündet").
- **Antwort Nutzer:** „Q7 passt so."

#### Q8 – `speedclick`-Details

- **Frage:** Wie viele Ziele bei 10 s, doppelte Zahlen, neue Zahlen je Versuch, Verhalten bei Fehlklick?
- **Empfehlung:** 5 Ziele, zufällig und eindeutig aus 1–200, Positionen gemischt, jede Runde neu; Fehlklick = sofort Blindgänger mit Neustart und vollen 10 s.
- **Antwort Nutzer:** „Q8 passt."

#### Q9 – Finale-Mockups

- **Frage:** Welche zwei Richtungen sollen die Mockups gegenüberstellen?
- **Empfehlung:** A „Mitternachts-Klassik" (ruhig, ein zentrales Feuerwerk, viel Nachthimmel, feierliche Typo) vs. B „Show-Finale" (volle Breite, mehrere Salven, Farbwechsel, Lichtreflexe, größerer Schriftzug) — beide im bestehenden Design; Auswahl nach Ansicht.
- **Antwort Nutzer:** „Q9 passt."

#### Q10 – Finale-Auftakt

- **Frage:** Direkt starten oder kurzer Countdown 3–2–1 vor dem Feuerwerk?
- **Empfehlung:** Kurzer Countdown als Auftakt.
- **Antwort Nutzer:** „Q10 kurzes Intro."

## Beschlüsse

1. **Aufgaben-Verteilung:** `text` = Stufe 2 und 8, `speedclick` = Stufe 6, `memory` = Stufe 10, `mc` = Stufen 1, 3, 4, 5, 7, 9, 11, 12. Stufe 12 bleibt Finalfrage und löst danach das Finale aus.
2. **`text`:** Datenfeld `accepted: string[]`. Vergleich normalisiert (trimmen, Kleinschreibung, Mehrfach-Leerzeichen, Satzzeichen, Umlaute/ß falten) mit Tippfehler-Toleranz (Levenshtein ≤ 1 bei kurzen, ≤ 2 bei längeren Antworten). Absenden per Button und Enter.
   - **Tipp 1** nach dem ersten Fehler: Wortanzahl und Buchstabenanzahl.
   - **Tipp 2** nach dem zweiten Fehler: Lückenmuster mit erstem Buchstaben (z. B. „B _ _ _ _ _ _ _ _ _").
   - **Nach dem dritten Fehler:** Button **„Lösung zeigen"**; Aufklären zündet die Stufe mit reduzierter Belohnung („Mit Hilfe gezündet"). Weiterhin freiwillig — man darf auch weiterraten.
3. **`speedclick`:** 5 Zahlen, zufällig und eindeutig aus 1–200, Positionen im Spielfeld gemischt; aufsteigend anklicken bzw. per Tastatur auslösen. Zeitlimit **10 s** ab Start, sichtbarer Countdown. Fehlklick oder Timeout = Blindgänger, Neustart mit neuen Zahlen und vollen 10 s. Zusätzlich ein direkt am Mini-Game sichtbarer **„Ohne Zeitlimit"-Schalter** (a11y-Alternative).
4. **`memory`:** 6 Paare (12 Karten) mit Sylvester-Symbolen; kein Zeitlimit; Fehlpaar dreht sich nach ~900 ms still zurück; alle Paare gefunden = gezündet. Sichtbarer **Zug-Zähler** (ein Zug = zwei aufgedeckte Karten). Karten sind Buttons (Tastatur).
5. **Countdown/Datum:** Konstante `countdownEnabled` in `js/config.js`, Standard `false`.
   - `false`: rein sequenziell, keine Datumsbindung, Finale sofort nach Stufe N.
   - `true`: am **31.12. und 1.1. lokal ganztägig** spielbar (sequenziell mit Nachholen); außerhalb sind alle Stufen verriegelt, Banner „Zu früh dran — das Sylvester-Feuerwerk startet erst am 31.12./1.1.!". Fortschritt bleibt erhalten und wird außerhalb der Tage nicht gelöscht. Finale erscheint sofort nach Lösen der letzten Stufe, unabhängig von der Uhrzeit.
   - **URL-Overrides** für Tests: `?countdown=1` und `?date=YYYY-MM-DD` (wirken nur über die Konfiguration, keine dauerhafte Änderung).
6. **Finale:** Canvas-Feuerwerk als Vollbild-Overlay, automatisch nach Lösen von Stufe N. **Kurzes Intro 3–2–1** (~2 s), dann drei Phasen (~8–10 s) im bestehenden Farbschema mit „Frohes Neues Jahr!"-Gruß. Sound **aus**, „Ton an"-Button im Overlay. Danach „Nochmal ansehen" und „Schließen". Nach Reload bei komplettem Spielstand **kein** Auto-Start, sondern Abschluss-Panel mit „Finale ansehen". Bei `prefers-reduced-motion`: kein Animationsfeuerwerk, stattdessen ruhiger Nachthimmel mit Grußtext.
7. **Finale-Design:** Vor der Umsetzung entstehen **zwei statische HTML-Mockups** in `design/` — Variante A „Mitternachts-Klassik" und Variante B „Show-Finale". Der Nutzer wählt nach Ansicht; die gewählte Variante wird umgesetzt.

### Finale-Design – gewählt (Runde 2, nach Mockup-Review)

**Gewählt: Variante A „Mitternachts-Klassik"** (`design/finale-a-klassik.html`, überarbeitete Fassung). Variante B (`design/finale-b-show.html`) bleibt nur als Referenz im Ordner und wird nicht umgesetzt.

Verbindliche Gestaltungsmerkmale aus dem Review:

- **Fünf Salven im oberen Himmel**, klar voneinander getrennt: ein großes goldenes Bündel in der Mitte, zwei mittlere (Koralle links, helles Koralle rechts) und zwei kleine Akzente (Gold links, Koralle rechts).
- **Scharfe Strahlen**: eine einzige Strahlenebene ohne Blur, weicher Lichthof separat dahinter, einzelne Funkentropfen am Bündel.
- **Text strikt unterhalb des Feuerwerks**: „12 von 12 Lunten gezündet" als dunkler Chip, darunter der große Gruß und der Untertitel; ein dunkler Verlaufsschleier über der unteren Hälfte sichert den Kontrast.
- **Mittleres Feuerwerk skaliert** mit der Bildschirmbreite (`clamp(200px, 30vw, 420px)`); kleinere Salven werden auf schmalen Displays reduziert. Unter 320 px Breite ist keine weitere Anpassung nötig.
- **Kopfleiste auf kleinen Displays:** Phasen-Chip ausgeblendet, Marke einzeilig, Ton-Button kompakt; untere Buttons teilen sich auf schmalen Displays die Breite.
- Mond und ruhiger Sternenhimmel bleiben erhalten; Bewegungen/Intro (3–2–1) kommen in der Umsetzung hinzu.

## Datenmodell (Epic 2)

Alle Stufen weiterhin in `js/stages.js` (siehe ADR 0004); `validateStages` wird je `type` erweitert.

```json
{ "stage": 2, "type": "text", "fuseLabel": "Lunte 2",
  "question": "Wie heißt der deutsche Brauch, bei dem geschmolzenes Blei in Wasser gegossen wird?",
  "accepted": ["Bleigießen", "Bleigiessen"],
  "reward": "✨ Funke gezündet — Lunte 2 brennt!" }

{ "stage": 6, "type": "speedclick", "fuseLabel": "Lunte 6",
  "question": "Zünde die fünf Lunten in aufsteigender Reihenfolge!",
  "targetCount": 5, "maxNumber": 200, "timeLimitMs": 10000,
  "reward": "✨ Knister! Lunte 6 ist an." }

{ "stage": 10, "type": "memory", "fuseLabel": "Lunte 10",
  "question": "Finde alle sechs Paare der Glücksbringer.",
  "pairs": ["🚀", "🐷", "🍀", "🥂", "🕛", "🎆"],
  "reward": "✨ Lunte 10 sprüht golden." }
```

- `mc` unverändert (`options`, `correctIndex`).
- `text`: `accepted` mit mindestens einer Schreibweise.
- `speedclick`: `targetCount`, `maxNumber`, `timeLimitMs` optional mit Defaults 5 / 200 / 10000.
- `memory`: `pairs` mit gerader Anzahl Symbolen; Zug-Zähler ist reine UI.
- Alle Typen liefern dieselben Zustände bereit / gezündet / Blindgänger und nutzen dieselbe Freischaltlogik.

## Akzeptanzkriterien (Epic 2)

- [ ] Stufen 2 und 8 akzeptieren Tippfehler bzw. Schreibvarianten; nach Fehlern erscheinen Tipp 1 und Tipp 2; nach dem dritten Fehler ist „Lösung zeigen" möglich und zündet die Stufe mit Hinweis „Mit Hilfe gezündet".
- [ ] Stufe 6 zeigt 5 zufällige, eindeutige Zahlen bis 200 in gemischter Position; aufsteigendes Anklicken innerhalb von 10 s zündet; Fehlklick/Timeout ergibt Blindgänger mit neuen Zahlen; „Ohne Zeitlimit" ist verfügbar.
- [ ] Stufe 10 zeigt 6 verdeckte Paare, deckt Fehlpaare still wieder zu und zählt die Züge; alle Paare gefunden zündet die Stufe.
- [ ] Alle drei neuen Typen sind per Tastatur bedienbar und nutzen `aria-live` für Rückmeldungen.
- [ ] `countdownEnabled = false`: komplett spielbar, Finale sofort nach Stufe N.
- [ ] `countdownEnabled = true`: am 31.12./1.1. ganztägig spielbar; außerhalb verriegelt mit Banner, Fortschritt bleibt erhalten; Finale nach Stufe N unabhängig von der Uhrzeit.
- [ ] URL-Overrides `?countdown=1` / `?date=YYYY-MM-DD` steuern die Datums-Logik testbar.
- [ ] Nach Stufe 12 startet das Finale-Overlay mit 3–2–1-Intro und drei Canvas-Phasen; Sound ist aus, bis „Ton an" gedrückt wird.
- [ ] „Nochmal ansehen" und „Schließen" funktionieren; nach Reload bei komplettem Spielstand gibt es keinen Auto-Start, aber „Finale ansehen".
- [ ] `prefers-reduced-motion` zeigt den ruhigen statischen Fallback statt der Animation.
- [ ] Fortschritt inklusive neuer Typen überlebt Reload und Reset; Epic-1-Texte („Finale kommt in Epic 2") sind entfernt.

## Frontier / Nächste Runde

Leer — alle Entscheidungen sind getroffen. Nächster Schritt: zwei Finale-Mockups bauen, Variante wählen, dann `/implement-spec`.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| 1 | Runde 1: Stack, Stufen, Art Direction, Finale, Aufgabenmix | Antworten eingearbeitet (Umfang durch Spec 2 korrigiert) |
| 2 | Runden 2+3: Epic-1-Scope, Datenfluss, Design B v2, Reset, Epic-1-Abschluss | Abgeschlossen (gehärtet) |
| 3 | Epic 2: Verteilung, Mini-Game-Details, Countdown, Finale-UX und -Design | Abgeschlossen (gehärtet, Frontier leer) |
