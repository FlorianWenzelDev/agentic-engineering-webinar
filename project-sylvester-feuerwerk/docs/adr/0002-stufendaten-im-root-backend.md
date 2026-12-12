# 0002 - Stufendaten im Root-Backend (backend/db.json)

## Status

Abgelöst durch ADR 0004

## Kontext

Laut `CLAUDE.md` lebt aller Code eines Projekts in `project-<name>/`. Das Workshop-Repo stellt jedoch bereits `backend/db.json` als json-server-Platzhalter bereit, und der Nutzer hat entschieden, die Stufendaten dort zu pflegen.

## Entscheidung

Die 12 Stufen liegen als `stages`-Array in `backend/db.json` (Repo-Root) und werden vom Frontend per `fetch` von `http://localhost:3000/stages` geladen. Der Spiel-Fortschritt bleibt in `localStorage`.

## Konsequenzen

- Bewusste, dokumentierte Ausnahme von der Projektordner-Regel.
- Für Inhalte ist der json-server nötig (`npm run backend`); fehlt er, zeigt die App einen Hinweis mit Startbefehl statt einer leeren Seite.
- Stufen lassen sich ohne Code-Änderung ergänzen oder austauschen.
- Eine spätere Verlagerung der Daten in den Projektordner ist ohne Umbau der UI-Logik möglich, da nur eine URL geändert werden müsste.
