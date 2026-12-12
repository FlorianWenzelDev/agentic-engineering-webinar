# 0006 - Mitternachts-Finale als Canvas-Overlay mit WebAudio-Synthese

## Status
Akzeptiert

## Kontext

Das Finale soll ein mehrphasiges Feuerwerk (~8–10 s) mit 3–2–1-Intro, Gruß und optionalem Sound zeigen. Die Spec verlangt außerdem einen ruhigen Fallback bei `prefers-reduced-motion`. Optionen waren:

1. Eine Animationsbibliothek (z. B. tsParticles) einbinden.
2. Das Mockup als reines CSS/HTML-Standbild übernehmen.
3. Canvas 2D mit prozedural gezeichneten Salven, Sound synthetisch über die Web Audio API.

## Entscheidung

Variante 3: Das Finale lebt in `js/finale.js` und einem `<dialog>`-Overlay. Die Salven werden pro Frame auf ein Canvas gezeichnet (Strahlen, Punkte, Glow), die drei Phasen ergeben sich aus einem Zeitplan. Sound wird erst nach aktivem „Ton an" per Web Audio API erzeugt (Boom, Rauschen, Countdown-Piep) — keine Audiodateien. Bei reduzierter Bewegung wird ein statisches Frame gezeichnet, das 3–2–1-Intro übersprungen und der Gruß sofort gezeigt.

## Konsequenzen

- Keine externen Abhängigkeiten oder Assets; das Spiel bleibt ein reines Static-Site-Projekt.
- Das Erscheinungsbild ist komplett kontrollierbar und folgt der Palette des gewählten Mockups.
- Der Sound ist bewusst schlicht synthetisch; für opulentere Klänge wären Audiodateien nötig.
- Canvas wird nach dem Lauf geleert; das Overlay bleibt für „Nochmal ansehen" offen.
- Bei `prefers-reduced-motion` entfällt die Animation vollständig, nicht nur die CSS-Transitions.
