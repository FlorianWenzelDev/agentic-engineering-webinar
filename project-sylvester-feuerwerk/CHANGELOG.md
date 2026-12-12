# Changelog – Sylvester-Feuerwerk-Batterie

## [2026-12-12]

- Epic 1 umgesetzt: Batterie mit 12 Stufen und den Zuständen verriegelt, bereit und gezündet
- Multiple-Choice-Quiz für alle Stufen mit Blindgänger-Feedback und kleiner Belohnung
- Stufen werden nacheinander freigeschaltet; eine Fortschrittsleiste zeigt den Stand
- Fortschritt übersteht einen Reload (localStorage); „Neues Spiel" setzt ihn nach Rückfrage zurück
- Stufendaten sind direkt in `js/stages.js` eingebettet — kein json-server nötig, läuft offline und auf statischen Servern
- Fragen und Abschluss erscheinen auf kleinen Bildschirmen in einem Dialog — die Batterie bleibt im Blick, ohne Scrollen
- Tastaturbedienung, Fokusführung, Screenreader-Ansagen und reduzierte Animationen
