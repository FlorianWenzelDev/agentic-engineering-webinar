# 0003 - Fortschritt als lückenloser Präfix

## Status

Akzeptiert

## Kontext

Der Fortschritt wird in `localStorage` gespeichert und kann dort veraltet, manipuliert oder beschädigt sein. Denkbar wären eine einzelne „höchste Stufe" oder eine Liste gezündeter Stufen.

## Entscheidung

Gespeichert wird eine Liste der gezündeten Stufennummern unter `sylvesterBattery.progress.v1`. Beim Laden wird sie auf einen lückenlosen Präfix ab Stufe 1 reduziert: ungültige Werte und alles nach der ersten Lücke werden verworfen. Storage-Fehler (z. B. blockiertes `localStorage`) verhindern das Spielen nicht.

## Konsequenzen

- Beschädigte Daten können keine Stufen fälschlich freischalten.
- Die Freischalt-Logik bleibt rein sequenziell und braucht keine Sonderfälle.
- Der Verlust einzelner Einträge führt maximal dazu, dass ab der Lücke erneut gespielt werden muss.
- Der Reset löscht ausschließlich diesen Key, nicht die Stufendaten.
