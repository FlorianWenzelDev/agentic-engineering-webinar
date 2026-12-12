# Spec 2 – Epic 1: Batterie & Quiz-Kern (gehärtet)

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen (gehärtet, umsetzungsbereit)
- **Quelle:** `spec1.md` (Runde 1) + Grill-Runden 2 und 3

> **Änderung gegenüber Spec 1:** Der Umfang wird auf **Epic 1** reduziert. Epic 2 (Datums-Logik, `text`/`speedclick`/`memory`, Mitternachts-Finale) wird **später** umgesetzt und dafür erneut gegrillt. Die Entscheidungen aus Spec 1 bleiben gültig, soweit sie Epic 1 betreffen.

## Ausgangslage

Der Plan sieht drei Epics vor. Nach Runde 1 stand Epic 1 + 2 im Fokus; in Runde 2/3 hat der Nutzer entschieden, **zunächst nur Epic 1** zu bauen. Design: Variante B (Glossy/Modern) in der verfeinerten Fassung v2. Die Frontier ist leer — alle Entscheidungen für Epic 1 sind getroffen.

## Design-Tree dieser Runden

### Runde 2

#### Q7 – Datenfluss konkret

- **Frage:** Stufen als `stages`-Array in `backend/db.json`, Frontend holt sie per `fetch`; Fortschritt in `localStorage`?
- **Empfehlung:** Ja, plus freundlicher Hinweis, wenn json-server nicht läuft.
- **Antwort Nutzer:** bestätigt (Runde 3, „jawoll").

#### Q8 – Memory-Regeln

- **Frage:** Kartenanzahl, Zeitlimit, Blindgänger-Verhalten?
- **Empfehlung:** 6 Paare, ohne Zeitlimit, Fehlpaar = kurzes Wackeln ohne Verlust.
- **Antwort Nutzer:** **vertagt** — `memory` gehört zu Epic 2 und wird dort neu entschieden.

#### Q9 – Speedclick-Mechanik

- **Frage:** Was wird geklickt, welches Limit, welche Alternative?
- **Empfehlung:** 5 nummerierte Lunten aufsteigend, 15 s, Tastatur, ungetimte Alternative.
- **Antwort Nutzer:** **vertagt** — `speedclick` gehört zu Epic 2.

#### Q10 – Epic-Zuschnitt

- **Frage:** Epic 1 + 2 zusammen oder nur Epic 1?
- **Empfehlung:** Alle 12 Stufen als `mc` in Epic 1, Epic 2 erweitert die Typen.
- **Antwort Nutzer:** **Nur Epic 1 jetzt**; Epic 2 folgt später. (Die `mc`-Platzhalter-Idee wird als Q14 erneut gestellt und bestätigt.)

#### Q11 – Design-Variante

- **Frage:** A (8-Bit-Retro), B (Glossy/Modern) oder Mischung?
- **Empfehlung:** A.
- **Antwort Nutzer:** **Definitiv B**, aber benutzerfreundlicher und mit angenehmerem Farbschema → überarbeitete Fassung v2.

#### Q12 – Reset-UX

- Wurde in Runde 3 als **Q15** erneut gestellt und dort entschieden.

### Runde 3

#### Q13 – Datenfluss

- **Frage:** `stages` in `backend/db.json` per `fetch`, Fortschritt in `localStorage`, Hinweis bei fehlendem Server?
- **Empfehlung:** Ja.
- **Antwort Nutzer:** Ja („jawoll").

#### Q14 – Epic-1-Inhalt

- **Frage:** Alle 12 Stufen als `mc` (durchspielbar), nach Stufe 12 einfacher Abschluss-Hinweis statt Finale?
- **Empfehlung:** Ja.
- **Antwort Nutzer:** Ja („jawoll").

#### Q15 – Reset-UX

- **Frage:** „Neues Spiel"-Button im Header mit Sicherheitsabfrage?
- **Empfehlung:** Ja.
- **Antwort Nutzer:** Ja („jawoll").

#### Q16 – Design v2

- **Frage:** Passt Variante B v2?
- **Empfehlung:** So lassen.
- **Antwort Nutzer:** Ja („jawoll").

## Beschlüsse

1. **Stack:** Pures **HTML/CSS/JS**, klassische `<script>`-Dateien, kein Build-Schritt, kein Framework. Code und Bezeichner Englisch, sichtbare Texte Deutsch.
2. **Stufendaten:** 12 Stufen als `stages`-Array in `backend/db.json` (Repo-Root, vorhandener Workshop-Platzhalter). Frontend lädt sie per `fetch` von `http://localhost:3000/stages` (json-server, Start via `npm run backend`).
3. **Stufenanzahl datengetrieben:** Die UI liest N aus der Länge des Arrays und baut die Batterie daraus — keine hart codierte 12.
4. **Aufgabentyp in Epic 1:** ausschließlich `mc` (Multiple Choice, genau eine richtige Option). Alle 12 Stufen sind damit komplett durchspielbar.
5. **Freischaltung:** Zu Beginn ist nur Stufe 1 „bereit". Stufe *N+1* wird erst „bereit", wenn Stufe *N* gezündet wurde. Verriegelte Stufen sind nicht anklickbar.
6. **Lösungs-Logik:**
   - **Richtig:** Stufe wechselt auf „gezündet", Belohnung (`reward` aus den Daten) erscheint, nächste Stufe wird „bereit".
   - **Falsch:** „Blindgänger"-Hinweis, Stufe bleibt „bereit", nächste bleibt verriegelt, erneuter Versuch jederzeit möglich.
7. **Fortschritt:** Wird in `localStorage` gespeichert und beim Laden wiederhergestellt (gezündete Stufen bleiben gezündet, nächste Stufe wieder „bereit"). Ungültige/fehlende Daten → sauberer Neustart.
8. **Reset:** „Neues Spiel"-Button im Header; Sicherheitsabfrage (`confirm`) vor dem Löschen des Fortschritts.
9. **Abschluss Epic 1:** Nach Lösen von Stufe 12 erscheint ein schlichter Erfolgs-Hinweis („Batterie komplett gezündet! Das große Finale kommt in Epic 2."). **Kein** Canvas-Feuerwerk, **keine** Datums-Logik — beides Epic 2.
10. **Design:** Variante B v2 (`design/variante-b-v2.html`) ist die visuelle Referenz. Ruhiger Abendhimmel (Marine-/Nachtblau), Gold für „bereit"/Finale, Koralle/Ember für „gezündet", gedimmtes Grau-Blau für „verriegelt". Zustände **immer doppelt codiert** (Icon + Text + Farbe), nicht nur über Farbe.
11. **Verhalten bei fehlendem Backend:** Statt leerer Seite ein freundlicher Hinweis mit Startbefehl (`npm run backend`) und Retry-Möglichkeit.

## Epic-1-Umfang

**Enthalten:**

- Batterie-Ansicht mit N Stufen (vertikal, Stufe 1 unten, Finale-Stufe oben hervorgehoben)
- Zustände verriegelt / bereit / gezündet inkl. visueller Darstellung
- `mc`-Quiz für alle 12 Stufen
- Richtig-/Blindgänger-Logik
- Sequenzielle Freischaltung
- Kleine Belohnung je gelöster Stufe
- Persistenz über `localStorage`
- Reset mit Sicherheitsabfrage
- Fortschrittsanzeige (z. B. segmentierte 12er-Leiste)
- Accessibility nach Plan (Tastatur, `aria-live`, Kontrast, Icons + Text, `prefers-reduced-motion`)

**Nicht enthalten (Epic 2 oder später):**

- `text`-, `speedclick`- und `memory`-Aufgaben
- `COUNTDOWN_ENABLED` / Datums-Logik
- Mitternachts-Finale (Canvas-Feuerwerk)
- Profile / Familien-Modus (Epic 3)
- Erweiterte Persistenz über Backend

## Datenmodell (Epic 1)

`backend/db.json`:

```json
{
  "stages": [
    {
      "stage": 1,
      "type": "mc",
      "fuseLabel": "Lunte 1",
      "question": "Welches Land feiert den Jahreswechsel traditionell als erstes?",
      "options": ["Australien", "Neuseeland", "Kiribati (Line Islands)", "Fidschi"],
      "correctIndex": 2,
      "reward": "✨ Funke gezündet — Lunte 1 brennt!"
    }
  ]
}
```

- `stage`: 1–N, eindeutig und aufsteigend.
- `type`: in Epic 1 immer `"mc"`.
- `options`: 3–4 Antworten; `correctIndex`: Index der richtigen Option.
- `reward`: kurzer Text/Emoji nach erfolgreichem Zünden.
- `fuseLabel`: Anzeigename der Lunte.
- Inhalte ausschließlich Sylvester-/Neujahrs-Themen (Bräuche, Feuerwerk, Countdown, Glücksbringer, Vorsätze, Traditionen weltweit). Sinnvolle echte Inhalte statt „Lorem ipsum", aber fachlich schlicht.

## Persistenz (Epic 1)

- `localStorage`-Key z. B. `sylvesterBattery.progress.v1`.
- Inhalt: Liste der gezündeten Stufennummern (z. B. `[1,2,3,4]`) bzw. vergleichbar einfache Struktur.
- Beim Laden: gegen vorhandene Stufendaten validieren; unbekannte Nummern ignorieren; fehlende Datei/Fehler in `localStorage` dürfen das Spiel nicht blockieren.
- Reset löscht ausschließlich den Fortschritt, nicht die Stufendaten.

## Geplante Dateistruktur (Vorschlag)

```
project-sylvester-feuerwerk/
├── index.html
├── styles.css
├── js/
│   ├── config.js     # Konstanten (Backend-URL, Storage-Key)
│   ├── storage.js    # localStorage lesen/schreiben/löschen
│   ├── game.js       # Freischalt- und Zustandslogik (DOM-unabhängig)
│   ├── ui.js         # Rendern, Zustände, Feedback
│   └── app.js        # Start: Daten laden, Fehler-Hinweis, Events
├── design/           # Mockups (Referenz, kein Produktionscode)
└── specs/
```

Die genaue Aufteilung darf `/implement-spec` verfeinern, solange die Trennung Logik/UI/Storage erhalten bleibt.

## Akzeptanzkriterien (Epic 1)

- [ ] Beim ersten Laden ist nur Stufe 1 zündbar; alle anderen sind verriegelt und nicht anklickbar.
- [ ] Klick/Enter auf eine zündbare Stufe öffnet deren `mc`-Frage mit allen Optionen.
- [ ] Falsche Antwort: Stufe bleibt „bereit", „Blindgänger"-Hinweis erscheint, nächste Stufe bleibt verriegelt, erneuter Versuch möglich.
- [ ] Richtige Antwort: Stufe wird „gezündet", Belohnung erscheint, nächste Stufe wird zündbar.
- [ ] Man kann sich lückenlos von Stufe 1 bis N durcharbeiten.
- [ ] Nach Stufe N erscheint der Epic-1-Abschluss-Hinweis (kein Feuerwerk).
- [ ] Nach Reload bleibt der Fortschritt korrekt erhalten.
- [ ] „Neues Spiel" fragt nach Bestätigung und setzt den Fortschritt sauber zurück.
- [ ] Läuft json-server nicht, erscheint ein verständlicher Hinweis statt einer leeren/fehlerhaften Ansicht.
- [ ] Stufenanzahl kommt aus den Daten (N nicht hart codiert).
- [ ] Bedienung per Tastatur möglich (sichtbarer Fokus, Enter/Space), Zustände über `aria-label`/Text erkennbar, Feedback über `aria-live`.
- [ ] Kontrast erfüllt WCAG AA (4.5:1 Fließtext); `prefers-reduced-motion` wird respektiert.
- [ ] Layout funktioniert auf Handy, Tablet und Laptop ohne horizontales Scrollen.

## Offen für Epic 2 (nicht Teil dieser Spec)

- `text`- und `speedclick`-Aufgaben (Mechanik-Details erneut grillen)
- `memory`-Stage (Paare, Zeitlimit, Blindgänger-Verhalten)
- `COUNTDOWN_ENABLED` und Datums-Logik (31.12./1.1., Nachhol-Logik)
- Mitternachts-Finale: entschieden sind drei Canvas-Phasen (~8–10 s), Sound nur opt-in, `prefers-reduced-motion`-Fallback; Details beim Epic-2-Grillen
- Profile / Familien-Modus (Epic 3)

## Nächster Schritt

`/implement-spec` mit dieser Spec — Epic 1 bauen, danach Review, Changelog-Eintrag und (Workshop-Ausnahme) Merge nach `main`.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| 1 | Runde 1: Stack, Stufen, Umfang, Art Direction, Finale, Aufgabenmix | Antworten eingearbeitet (Umfang durch Spec 2 korrigiert) |
| 2 | Runden 2+3: Epic-1-Scope, Datenfluss, Design B v2, Reset, Epic-1-Abschluss | Abgeschlossen (gehärtet) |
