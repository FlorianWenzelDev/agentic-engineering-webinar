# 0001 - Vanilla-Scripts ohne Build-Schritt

## Status

Akzeptiert

## Kontext

Das Projekt soll im Workshop mit HTML/CSS/JS umgesetzt werden, ohne Framework und ohne Build-Tools. Zur Wahl standen ES-Module (`<script type="module">`) und klassische Scripts. ES-Module werden von Browsern bei einem `file://`-Aufruf nicht geladen (CORS), klassische Scripts schon.

## Entscheidung

Klassische `<script>`-Dateien mit klar getrennten globalen Namespaces: `APP_CONFIG`, `BatteryStorage`, `BatteryGame`, `BatteryUI`. Die Spiellogik in `game.js` ist DOM-frei und über eine `module.exports`-Guard auch mit Node testbar.

## Konsequenzen

- Die App läuft per Doppelklick auf `index.html`, ohne Server fürs Frontend.
- Die Ladereihenfolge in `index.html` ist verbindlich (stages → config → storage → game → ui → app).
- Globale Namen sind eine bewusste Vereinfachung; eine spätere Modularisierung (ES-Module + Bundler) bleibt möglich.
- Logik-Tests lassen sich ohne zusätzliche Test-Abhängigkeiten mit Node ausführen.
