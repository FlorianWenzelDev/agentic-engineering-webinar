# 0007 - Toleranter Textvergleich mit Tipp-Leiter

## Status
Akzeptiert

## Kontext

Die beiden `text`-Stufen (Bleigießen, New Year's Eve) sollen kindgerecht sein: Die Antwort muss „nur ungefähr" stimmen, nach Fehlversuchen gibt es Hinweise, nach drei Fehlern eine Gesamtaufklärung. Optionen waren:

1. Exakter Vergleich gegen eine Liste akzeptierter Schreibweisen.
2. Normalisierung plus Toleranz für Tippfehler.
3. Freitext-Bewertung über eine externe API oder ein Sprachmodell.

## Entscheidung

Variante 2: `normalizeText` vereinheitlicht Groß/Klein, Umlaute/ß, Satzzeichen und Leerzeichen. Jede Stufe trägt `accepted`-Schreibweisen; der Vergleich erlaubt per Levenshtein-Distanz einen Tippfehler bei kurzen und zwei bei längeren Lösungen. Die Tipps werden aus der ersten akzeptierten Lösung abgeleitet (Wort-/Buchstabenzahl, dann Lückenmuster). Nach dem dritten Fehler erscheint „Lösung zeigen"; das Aufklären zündet die Stufe mit der Belohnung „Mit Hilfe gezündet".

## Konsequenzen

- Kinder bleiben nicht an einer Schreibweise hängen; das Spiel bleibt offline und ohne API.
- Der Vergleich ist bewusst großzügig — einzelne falsche Antworten können als richtig gelten, was für ein Familienspiel akzeptabel ist.
- Die Tipps hängen an der ersten akzeptierten Lösung; weitere Schreibweisen beeinflussen die Muster nicht.
- Die Hilfe zündet die Stufe, damit der Spielfluss nicht blockiert; die Belohnung macht den Unterschied sichtbar.
