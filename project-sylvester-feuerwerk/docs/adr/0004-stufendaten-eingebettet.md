# 0004 - Stufendaten eingebettet statt json-server

## Status

Akzeptiert (löst ADR 0002 ab)

## Kontext

Das Spiel soll auf dem Handy, von einem statischen Server oder offline per Doppelklick laufen. `fetch` auf eine lokale JSON-Datei ist über `file://` blockiert, und ein statischer Host kann keinen json-server betreiben. ADR 0002 hatte die Stufen deshalb an `http://localhost:3000` gebunden.

## Entscheidung

Die 12 Stufen liegen als `window.STAGE_DATA` in `project-sylvester-feuerwerk/js/stages.js` und werden per klassischem `<script>` geladen. Die App liest sie synchron, ohne Fetch und ohne Backend. `backend/db.json` bleibt als leerer Platzhalter für ein späteres Profil-Epic bestehen.

## Konsequenzen

- Die App läuft per Doppelklick, offline und auf jedem statischen Webserver — auch auf dem Handy, wenn der Ordner dort liegt.
- Kein Fehler-Overlay für ein fehlendes Backend mehr nötig; fehlende oder ungültige Stufendaten werden als Hinweis im Quiz-Bereich angezeigt.
- Inhalte werden künftig in `stages.js` gepflegt; es gibt nur eine Datenquelle (keine Doppelpflege mit `db.json`).
- ADR 0002 ist damit abgelöst; ein späteres Profile-Epic (json-server) braucht eine eigene Entscheidung.
