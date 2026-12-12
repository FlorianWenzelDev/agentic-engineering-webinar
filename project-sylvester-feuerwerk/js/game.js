(function (root) {
  "use strict";

  const QUESTION_TYPES = ["mc", "text", "speedclick", "memory"];

  function isFilled(value) {
    return typeof value === "string" && value.trim() !== "";
  }

  function isIntegerInRange(value, min, max) {
    return Number.isInteger(value) && value >= min && value <= max;
  }

  /**
   * Reduziert gespeicherte Stufennummern auf einen lückenlosen Präfix (1..n).
   * Das Spiel ist rein sequenziell; Lücken durch beschädigte Daten werden verworfen.
   */
  function normalizeFired(rawFired, stageCount) {
    const validStages = new Set(
      Array.isArray(rawFired)
        ? rawFired.filter((value) => Number.isInteger(value))
        : []
    );

    const fired = [];
    for (let stage = 1; stage <= stageCount; stage += 1) {
      if (!validStages.has(stage)) break;
      fired.push(stage);
    }
    return fired;
  }

  function createState(stageCount, rawFired) {
    const fired = normalizeFired(rawFired, stageCount);
    return {
      stageCount,
      fired,
      readyStage: fired.length < stageCount ? fired.length + 1 : null
    };
  }

  function markFired(state, stage) {
    if (stage !== state.readyStage) return state;

    const fired = state.fired.concat(stage);
    return {
      stageCount: state.stageCount,
      fired,
      readyStage: fired.length < state.stageCount ? fired.length + 1 : null
    };
  }

  function isSolved(state, stage) {
    return state.fired.indexOf(stage) !== -1;
  }

  function isStageReady(state, stage) {
    return state.readyStage === stage;
  }

  function isComplete(state) {
    return state.readyStage === null;
  }

  function isCorrect(stage, optionIndex) {
    return Boolean(stage) && stage.correctIndex === optionIndex;
  }

  /* ---------- Text-Antworten ---------- */

  /**
   * Vereinheitlicht Eingaben: Kleinschreibung, Umlaute/ß gefaltet,
   * Satzzeichen entfernt, Leerzeichen zusammengefasst.
   */
  function normalizeText(value) {
    return String(value == null ? "" : value)
      .toLocaleLowerCase("de-DE")
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;

    const previous = new Array(b.length + 1);
    const current = new Array(b.length + 1);

    for (let j = 0; j <= b.length; j += 1) previous[j] = j;

    for (let i = 1; i <= a.length; i += 1) {
      current[0] = i;
      for (let j = 1; j <= b.length; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        current[j] = Math.min(
          previous[j] + 1,
          current[j - 1] + 1,
          previous[j - 1] + cost
        );
      }
      for (let j = 0; j <= b.length; j += 1) previous[j] = current[j];
    }
    return previous[b.length];
  }

  /**
   * "Ungefähr richtig": kleine Abweichungen (ein Buchstabe bei kurzen,
   * zwei bei längeren Antworten) gelten als Treffer.
   */
  function isTextCorrect(stage, input) {
    if (!stage || !Array.isArray(stage.accepted)) return false;

    const typed = normalizeText(input);
    if (typed === "") return false;

    return stage.accepted.some((accepted) => {
      const target = normalizeText(accepted);
      if (target === "") return false;
      const tolerance = target.length <= 8 ? 1 : 2;
      return levenshtein(typed, target) <= tolerance;
    });
  }

  /**
   * Baut die beiden Tipps aus der ersten akzeptierten Lösung:
   * Wort-/Buchstabenzahl, dann ein Lückenmuster mit erstem Buchstaben.
   */
  function textHints(stage) {
    const solution =
      stage && Array.isArray(stage.accepted) && isFilled(stage.accepted[0])
        ? stage.accepted[0].trim()
        : "";
    if (!solution) return { lengthHint: "", patternHint: "" };

    const words = solution.split(/\s+/);
    const letterCount = solution.replace(/[^\p{L}\p{N}]/gu, "").length;

    const lengthHint =
      words.length > 1
        ? `Die Lösung besteht aus ${words.length} Wörtern mit zusammen ${letterCount} Buchstaben.`
        : `Die Lösung ist ein Wort mit ${letterCount} Buchstaben.`;

    const pattern = words
      .map((word) =>
        Array.from(word)
          .map((character, index) => {
            if (index === 0) return character;
            return /[\p{L}\p{N}]/u.test(character) ? "_" : character;
          })
          .join(" ")
      )
      .join("   ");

    return { lengthHint, patternHint: pattern };
  }

  function solutionText(stage) {
    return stage && Array.isArray(stage.accepted) && isFilled(stage.accepted[0])
      ? stage.accepted[0]
      : "";
  }

  /* ---------- Stufendaten prüfen ---------- */

  function validateMc(stage, entry) {
    const { options, correctIndex } = entry;
    if (!Array.isArray(options) || options.length < 3 || options.length > 4) return null;
    if (!options.every(isFilled)) return null;
    if (!isIntegerInRange(correctIndex, 0, options.length - 1)) return null;
    return { ...stage, options: options.slice(), correctIndex };
  }

  function validateText(stage, entry) {
    const { accepted } = entry;
    if (!Array.isArray(accepted) || accepted.length < 1 || accepted.length > 10) return null;
    if (!accepted.every(isFilled)) return null;
    return { ...stage, accepted: accepted.slice() };
  }

  function validateSpeedclick(stage, entry) {
    const targetCount = entry.targetCount === undefined ? 5 : entry.targetCount;
    const maxNumber = entry.maxNumber === undefined ? 200 : entry.maxNumber;
    const timeLimitMs = entry.timeLimitMs === undefined ? 10000 : entry.timeLimitMs;

    if (!isIntegerInRange(targetCount, 3, 8)) return null;
    if (!isIntegerInRange(maxNumber, targetCount, 999)) return null;
    if (!isIntegerInRange(timeLimitMs, 3000, 30000)) return null;

    return { ...stage, targetCount, maxNumber, timeLimitMs };
  }

  function validateMemory(stage, entry) {
    const { pairs } = entry;
    if (!Array.isArray(pairs) || pairs.length < 4 || pairs.length > 12) return null;
    if (pairs.length % 2 !== 0) return null;
    if (!pairs.every(isFilled)) return null;
    if (new Set(pairs).size !== pairs.length) return null;
    return { ...stage, pairs: pairs.slice() };
  }

  /**
   * Prüft die geladenen Stufendaten. Gibt ein sortiertes, defensiv kopiertes
   * Array zurück oder null, wenn die Daten nicht zur Spec passen.
   */
  function validateStages(raw) {
    if (!Array.isArray(raw) || raw.length === 0) return null;

    const stages = [];
    const seenStages = new Set();

    for (const entry of raw) {
      if (!entry || typeof entry !== "object") return null;

      const { stage, type, question, reward, fuseLabel } = entry;

      if (!Number.isInteger(stage) || stage < 1 || seenStages.has(stage)) return null;
      if (QUESTION_TYPES.indexOf(type) === -1) return null;
      if (!isFilled(question)) return null;
      if (!isFilled(reward)) return null;
      if (fuseLabel !== undefined && typeof fuseLabel !== "string") return null;

      const base = {
        stage,
        type,
        question: question.trim(),
        reward: reward.trim(),
        fuseLabel
      };

      let validated = null;
      if (type === "mc") validated = validateMc(base, entry);
      if (type === "text") validated = validateText(base, entry);
      if (type === "speedclick") validated = validateSpeedclick(base, entry);
      if (type === "memory") validated = validateMemory(base, entry);
      if (!validated) return null;

      seenStages.add(stage);
      stages.push(validated);
    }

    stages.sort((a, b) => a.stage - b.stage);
    for (let index = 0; index < stages.length; index += 1) {
      if (stages[index].stage !== index + 1) return null;
    }

    return stages;
  }

  const api = {
    QUESTION_TYPES,
    normalizeFired,
    createState,
    markFired,
    isSolved,
    isStageReady,
    isComplete,
    isCorrect,
    normalizeText,
    levenshtein,
    isTextCorrect,
    textHints,
    solutionText,
    validateStages
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.BatteryGame = api;
})(typeof window !== "undefined" ? window : globalThis);
