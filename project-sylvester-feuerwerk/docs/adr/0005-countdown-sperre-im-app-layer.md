# 0005 - Countdown-Sperre im App-Layer statt im Spielzustand

## Status
Akzeptiert

## Kontext

Epic 2 führt `countdownEnabled` ein: Ist der Toggle aktiv, darf die Batterie nur am 31.12. und 1.1. (lokale Browserzeit) gespielt werden. Der Fortschritt soll dabei erhalten bleiben. Zur Wahl standen:

1. Die Sperre im Spielzustand (`readyStage = null`) abbilden und die Datumsprüfung in `game.js` ziehen.
2. Eine separate Datumslogik (`countdown.js`) und die Sperre erst beim Rendern/Interagieren anwenden.
3. Die Stufen im UI deaktivieren, ohne den Zustand zu verändern.

## Entscheidung

Variante 2: `js/countdown.js` bewertet Konfiguration und Datum und liefert ein Gate-Objekt. `app.js` berechnet daraus einen effektiven Zustand (`readyStage: null`), der nur an das Rendern geht; der echte Spielzustand und der gespeicherte Fortschritt bleiben unverändert. Beim Klick auf eine Stufe prüft `selectStage` zusätzlich das Gate.

## Konsequenzen

- Die Spiellogik bleibt datumsunabhängig und vollständig testbar; das Gate ist isoliert testbar.
- Fortschritt geht außerhalb der Sylvester-Tage nicht verloren, das Spiel bleibt aber gesperrt.
- Das Gate wird beim Laden einmal ausgewertet; ein Datumswechsel bei geöffneter Seite greift erst nach einem Reload (für ein Saison-Spiel ausreichend).
- Test-Overrides (`?countdown=1`, `?date=YYYY-MM-DD`) ändern nur die Auswertung, nicht die Konfigurationsdatei.
