# Spec 1 – Sylvester-Feuerwerk-Batterie: Grill-Runde 1

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** `projektbeschreibung/sylvester-plan.md` (roher Plan)

## Ausgangslage

Der Plan „Sylvester-Feuerwerk-Batterie" liegt vor: 12 zündbare Stufen, sequenzielle Freischaltung, Quiz-/Mini-Game-Typen, Persistenz, Reset und ein Mitternachts-Finale. Offene Punkte laut Plan: Design der Lunten, Stärke des Finales. In Runde 1 wurden zuerst die grundlegenden Entscheidungen (Stack, Umfang, Umfang der Stufen, Design-Richtung, Finale, Aufgabenmix) geklärt.

## Design-Tree dieser Runde

### Q1 – Stack

- **Frage:** HTML/CSS/JS ohne Build-Tools oder Vite/TS bzw. Angular?
- **Empfehlung:** Pures HTML/CSS/JS, klassische Scripts, kein Build.
- **Antwort Nutzer:** HTML/CSS/JS ohne Build — **und als Backend zunächst `backend/db.json`** (json-server).

### Q2 – Anzahl Stufen

- **Frage:** 12 Stufen oder mehr/weniger?
- **Empfehlung:** 12 Stufen.
- **Antwort Nutzer:** Ja, 12 Stufen — soll aber später erweiterbar sein. → Stufenanzahl **datengetrieben (N aus Daten), nicht hart im Code**.

### Q3 – Umfang / Epics

- **Frage:** Nur Epic 1 + 2 oder zusätzlich Epic 3 (Profile)?
- **Empfehlung:** Nur Epic 1 + 2.
- **Antwort Nutzer:** „Erstmal nur Q1 & Q2 umsetzen" (gemeint: Epic 1 und Epic 2). Epic 3 (Profile) vorerst nicht.

### Q4 – Design der Batterie & Lunten

- **Frage:** Realistisch oder stilisiert? Wie Zustände darstellen? Referenzen?
- **Empfehlung:** Stilisiert, dunkler Nachthimmel, Zustände zusätzlich über Icon/Form.
- **Antwort Nutzer:** Stilistisch an **Super Mario (Nintendo)** angelehnt, **definitiv nicht fotorealistisch**. Wunsch: **zwei Designvorschläge** zur Auswahl.

### Q5 – Finale-Stärke

- **Frage:** Wie opulent — Dauer, Salven, Sound?
- **Empfehlung:** Drei Phasen auf Canvas (ca. 8–10 s), Sound standardmäßig aus, optional per Mute-Button, ruhige Variante bei `prefers-reduced-motion`.
- **Antwort Nutzer:** Passt so.

### Q6 – Mini-Game-Mix

- **Frage:** Verteilung der Typen auf 12 Stufen; Stretch-Typen mitnehmen?
- **Empfehlung:** 9× `mc`, 2× `text`, 1× `speedclick`; `sequence` und `memory` weglassen.
- **Antwort Nutzer:** `memory` **mit reinnehmen**, dafür **eine `mc` weniger**. → **8× `mc`, 2× `text`, 1× `speedclick`, 1× `memory`**; `sequence` entfällt.

## Beschlüsse

1. **Stack:** HTML/CSS/JS ohne Build-Schritt. Daten kommen aus dem vorhandenen `backend/db.json` über json-server; kein Framework, kein Bundler.
2. **Stufenanzahl:** 12 Stufen, aber **datengetrieben** — die UI liest N aus den Stufendaten, damit später weitere Stufen ergänzt werden können, ohne Code umzubauen.
3. **Umfang:** Epic 1 + Epic 2. Epic 3 (Profile/Familien-Modus über json-server) wird in diesem Durchlauf **nicht** umgesetzt.
4. **Art Direction:** Stilisierte Grafik mit Super-Mario-Anmutung (Nintendo-Stil), nicht fotorealistisch. Zwischen zwei konkreten Designvorschlägen („8-Bit-Retro" vs. „Glossy/Modern") entscheidet der Nutzer in Runde 2.
5. **Finale:** Canvas-Feuerwerk in drei Phasen (~8–10 s), „Frohes Neues Jahr!"-Gruß, Sound nur per Opt-in (Mute-Button), `prefers-reduced-motion` respektiert.
6. **Aufgabenmix:** 8× `mc`, 2× `text`, 1× `speedclick`, 1× `memory`; `sequence` wird nicht gebaut.

## Frontier / Nächste Runde

Von den Antworten abhängig und noch offen (Runde 2):

- **Datenfluss konkret:** Welche Objekte liegen in `backend/db.json` (nur `stages`?), Fortschritt bleibt in `localStorage`, Verhalten wenn json-server nicht läuft.
- **Memory-Regeln:** Kartenanzahl, Zeitlimit, Bedeutung von „Blindgänger" beim Fehlpaar.
- **Speedclick-Mechanik:** Was wird geklickt, welches Zeitlimit, welche zugängliche Alternative.
- **Reset-UX:** Wo der Reset-Button sitzt und ob eine Sicherheitsabfrage erscheint.
- **Design-Auswahl:** Variante A (8-Bit-Retro) oder B (Glossy/Modern) — Vorschläge wurden als statische Mockups erstellt.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| 1 | Grill-Runde 1: Stack, Stufen, Umfang, Art Direction, Finale, Aufgabenmix | Antworten eingearbeitet |
