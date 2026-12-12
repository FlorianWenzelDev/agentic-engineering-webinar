# Changelog – Sylvester-Feuerwerk-Batterie

## [2026-12-12] – Epic 2

- Drei neue Aufgabentypen: Texteingabe mit Tippfehler-Toleranz, Zahlen-Geschicklichkeit mit 10-Sekunden-Limit und Memory mit Zug-Zähler
- Bei Texteingaben helfen zwei Tipps; nach drei Fehlversuchen lässt sich die Lösung zeigen und die Stufe gilt als „mit Hilfe gezündet"
- Optionaler Sylvester-Modus: am 31.12. und 1.1. ganztägig spielbar, außerhalb mit Hinweis verriegelt (testbar über `?countdown=1` und `?date=YYYY-MM-DD`)
- Großes Mitternachts-Finale mit 3–2–1-Intro, Feuerwerk, Gruß und „Nochmal ansehen"; bei reduzierten Animationen erscheint eine ruhige statische Fassung
- Ton im Finale nur nach Klick auf „Ton an"; nach einem Reload führt „Finale ansehen" zurück zur Show

## [2026-12-12]

- Epic 1 umgesetzt: Batterie mit 12 Stufen und den Zuständen verriegelt, bereit und gezündet
- Multiple-Choice-Quiz für alle Stufen mit Blindgänger-Feedback und kleiner Belohnung
- Stufen werden nacheinander freigeschaltet; eine Fortschrittsleiste zeigt den Stand
- Fortschritt übersteht einen Reload (localStorage); „Neues Spiel" setzt ihn nach Rückfrage zurück
- Stufendaten sind direkt in `js/stages.js` eingebettet — kein json-server nötig, läuft offline und auf statischen Servern
- Fragen und Abschluss erscheinen auf kleinen Bildschirmen in einem Dialog — die Batterie bleibt im Blick, ohne Scrollen
- Tastaturbedienung, Fokusführung, Screenreader-Ansagen und reduzierte Animationen
