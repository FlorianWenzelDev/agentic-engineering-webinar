(function (root) {
  "use strict";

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

  /**
   * Prüft die geladenen Stufendaten. Gibt ein sortiertes, defensiv kopiertes
   * Array zurück oder null, wenn die Daten nicht zur Epic-1-Spec passen.
   */
  function validateStages(raw) {
    if (!Array.isArray(raw) || raw.length === 0) return null;

    const stages = [];
    const seenStages = new Set();

    for (const entry of raw) {
      if (!entry || typeof entry !== "object") return null;

      const { stage, type, question, options, correctIndex, reward, fuseLabel } = entry;

      if (!Number.isInteger(stage) || stage < 1 || seenStages.has(stage)) return null;
      if (type !== "mc") return null;
      if (typeof question !== "string" || question.trim() === "") return null;
      if (!Array.isArray(options) || options.length < 2 || options.length > 6) return null;
      if (!options.every((option) => typeof option === "string" && option.trim() !== "")) return null;
      if (
        !Number.isInteger(correctIndex) ||
        correctIndex < 0 ||
        correctIndex >= options.length
      ) {
        return null;
      }
      if (typeof reward !== "string" || reward.trim() === "") return null;
      if (fuseLabel !== undefined && typeof fuseLabel !== "string") return null;

      seenStages.add(stage);
      stages.push({ ...entry, options: options.slice() });
    }

    stages.sort((a, b) => a.stage - b.stage);
    for (let index = 0; index < stages.length; index += 1) {
      if (stages[index].stage !== index + 1) return null;
    }

    return stages;
  }

  const api = {
    normalizeFired,
    createState,
    markFired,
    isSolved,
    isStageReady,
    isComplete,
    isCorrect,
    validateStages
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.BatteryGame = api;
})(typeof window !== "undefined" ? window : globalThis);
