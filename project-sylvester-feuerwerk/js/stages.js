(function (root) {
  "use strict";

  root.STAGE_DATA = [
    {
      stage: 1,
      type: "mc",
      fuseLabel: "Lunte 1",
      question: "Welches Land feiert den Jahreswechsel traditionell als erstes?",
      options: ["Australien", "Neuseeland", "Kiribati (Line Islands)", "Fidschi"],
      correctIndex: 2,
      reward: "✨ Funke gezündet — Lunte 1 brennt!"
    },
    {
      stage: 2,
      type: "text",
      fuseLabel: "Lunte 2",
      question: "Wie heißt der deutsche Brauch, bei dem geschmolzenes Blei in Wasser gegossen wird?",
      accepted: ["Bleigießen", "Bleigiessen"],
      reward: "✨ Zisch — Lunte 2 sprüht Funken!"
    },
    {
      stage: 3,
      type: "mc",
      fuseLabel: "Lunte 3",
      question: "In welchem Land gilt rote Unterwäsche an Silvester als Glücksbringer?",
      options: ["Spanien", "Italien", "Brasilien", "Griechenland"],
      correctIndex: 1,
      reward: "✨ Weiter geht's — Lunte 3 brennt!"
    },
    {
      stage: 4,
      type: "mc",
      fuseLabel: "Lunte 4",
      question: "Was isst man in Spanien zu Mitternacht traditionell zu jedem Glockenschlag?",
      options: ["Eine Olive", "Eine Weintraube", "Eine Mandel", "Ein Bonbon"],
      correctIndex: 1,
      reward: "✨ Knister! Lunte 4 ist an."
    },
    {
      stage: 5,
      type: "mc",
      fuseLabel: "Lunte 5",
      question: "Wie viele Glockenschläge ertönen in der Regel zu Mitternacht?",
      options: ["Zehn", "Elf", "Zwölf", "Vierundzwanzig"],
      correctIndex: 2,
      reward: "✨ Funke springt weiter — Lunte 5 brennt!"
    },
    {
      stage: 6,
      type: "speedclick",
      fuseLabel: "Lunte 6",
      question: "Zünde die fünf Lunten in aufsteigender Reihenfolge — von der kleinsten zur größten Zahl!",
      targetCount: 5,
      maxNumber: 200,
      timeLimitMs: 10000,
      reward: "✨ Halbzeit! Lunte 6 zündet."
    },
    {
      stage: 7,
      type: "mc",
      fuseLabel: "Lunte 7",
      question: "Welche Farbe gilt in China als Glücksfarbe für das Neujahrsfeuerwerk?",
      options: ["Blau", "Grün", "Rot", "Violett"],
      correctIndex: 2,
      reward: "✨ Lunte 7 sprüht golden."
    },
    {
      stage: 8,
      type: "text",
      fuseLabel: "Lunte 8",
      question: "Wie heißt die letzte Nacht des Jahres auf Englisch?",
      accepted: ["New Year's Eve", "New Years Eve", "New Years' Eve"],
      reward: "✨ Zisch und knall — Lunte 8 brennt!"
    },
    {
      stage: 9,
      type: "mc",
      fuseLabel: "Lunte 9",
      question: "Was bedeutet der schottische Liedtitel „Auld Lang Syne“?",
      options: ["„Frohes neues Jahr“", "„Zeiten von einst“", "„Gute Nacht“", "„Auf Wiedersehen“"],
      correctIndex: 1,
      reward: "✨ Lunte 9 leuchtet hell."
    },
    {
      stage: 10,
      type: "memory",
      fuseLabel: "Lunte 10",
      question: "Finde alle sechs Paare der Glücksbringer!",
      pairs: ["🚀", "🐷", "🍀", "🥂", "🕛", "🎆"],
      reward: "✨ Lunte 10 sprüht golden."
    },
    {
      stage: 11,
      type: "mc",
      fuseLabel: "Lunte 11",
      question: "Was schreiben sich viele Menschen zum Jahreswechsel vor?",
      options: ["Einkaufslisten", "Neujahrsvorsätze", "Wetterberichte", "Steuererklärungen"],
      correctIndex: 1,
      reward: "✨ Nur noch eine Lunte!"
    },
    {
      stage: 12,
      type: "mc",
      fuseLabel: "Lunte 12",
      question: "Wann beginnt das neue Jahr in Deutschland offiziell?",
      options: ["Am 31. Dezember um 00:00 Uhr", "Am 1. Januar um 00:00 Uhr", "Am 1. Januar um 12:00 Uhr", "Am 24. Dezember um 00:00 Uhr"],
      correctIndex: 1,
      reward: "🎇 Batterie komplett — alle Lunten brennen!"
    }
  ];
})(window);
