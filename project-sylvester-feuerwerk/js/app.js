(function (root) {
  "use strict";

  const game = root.BatteryGame;
  const storage = root.BatteryStorage;
  const ui = root.BatteryUI;
  const config = root.APP_CONFIG;

  const state = {
    stages: [],
    game: null,
    token: 0
  };

  let els = null;

  function init() {
    els = {
      resetButton: document.getElementById("reset-button"),
      retryButton: document.getElementById("retry-button")
    };

    ui.init({
      stageList: document.getElementById("stage-list"),
      progressBar: document.getElementById("progress-bar"),
      progressText: document.getElementById("progress-text"),
      progress: document.getElementById("progress"),
      reward: document.getElementById("reward"),
      quizHeading: document.getElementById("quiz-heading"),
      quizBody: document.getElementById("quiz-body"),
      quizFeedback: document.getElementById("quiz-feedback"),
      resetButton: els.resetButton,
      errorOverlay: document.getElementById("error-overlay"),
      errorDetail: document.getElementById("error-detail"),
      retryButton: els.retryButton
    });

    els.resetButton.addEventListener("click", resetGame);
    els.retryButton.addEventListener("click", loadStages);

    loadStages();
  }

  async function loadStages() {
    ui.hideError();
    ui.showLoading();

    state.stages = [];
    state.game = null;

    try {
      const response = await fetch(`${config.backendUrl}${config.stagesPath}`, {
        headers: { Accept: "application/json" }
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const stages = game.validateStages(data);
      if (!stages) {
        throw new Error("Die Stufendaten sind unvollständig oder ungültig.");
      }

      state.stages = stages;
      state.game = game.createState(stages.length, storage.readFired());
      state.token += 1;

      render();
      if (game.isComplete(state.game)) {
        ui.showCompletion(state.game);
      } else {
        ui.showIdle(nextHint());
      }
    } catch (error) {
      console.error("Stufen konnten nicht geladen werden:", error);
      ui.showError(
        error && error.message
          ? `Technischer Hinweis: ${error.message}`
          : "Unbekannter Fehler beim Laden der Stufen."
      );
    }
  }

  function render() {
    ui.renderStages(state.stages, state.game, selectStage);
    ui.renderProgress(state.game);
  }

  function selectStage(stageNumber) {
    if (!state.game || !game.isStageReady(state.game, stageNumber)) return;

    const stage = state.stages[stageNumber - 1];
    if (!stage) return;

    state.token += 1;
    const token = state.token;

    ui.hideReward();
    ui.renderQuestion(stage, state.game, (optionIndex) =>
      answerStage(stage, stageNumber, optionIndex, token)
    );
  }

  function answerStage(stage, stageNumber, optionIndex, token) {
    if (!state.game || !game.isStageReady(state.game, stageNumber)) return false;
    if (!game.isCorrect(stage, optionIndex)) return false;

    state.game = game.markFired(state.game, stageNumber);
    storage.saveFired(state.game.fired);

    ui.showReward(stage.reward);
    render();
    ui.focusReadyStage();

    window.setTimeout(() => {
      if (state.token !== token) return;

      if (game.isComplete(state.game)) {
        ui.showCompletion(state.game);
      } else {
        ui.showIdle(nextHint());
      }
    }, 1100);

    return true;
  }

  function nextHint() {
    const next = state.game.readyStage;
    const stage = state.stages[next - 1];
    const label = stage && stage.fuseLabel ? stage.fuseLabel : `Lunte ${next}`;
    return `${label} ist bereit — zünde sie, um weiterzukommen.`;
  }

  function resetGame() {
    if (!state.game) return;

    const confirmed = window.confirm(
      "Wirklich neu starten? Der gesamte Fortschritt wird gelöscht."
    );
    if (!confirmed) return;

    storage.clear();
    state.game = game.createState(state.stages.length, []);
    state.token += 1;

    ui.hideReward();
    render();
    ui.showIdle(`Neues Spiel — wähle ${state.stages[0].fuseLabel || "Lunte 1"}.`);
    ui.focusReadyStage();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window);
