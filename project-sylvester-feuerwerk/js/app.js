(function (root) {
  "use strict";

  const game = root.BatteryGame;
  const storage = root.BatteryStorage;
  const ui = root.BatteryUI;

  const state = {
    stages: [],
    game: null,
    token: 0,
    activeStage: null,
    questionOpen: false
  };

  let els = null;

  function init() {
    els = {
      resetButton: document.getElementById("reset-button")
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
      quizDialog: document.getElementById("quiz-dialog"),
      dialogHeading: document.getElementById("dialog-heading"),
      dialogBody: document.getElementById("dialog-body"),
      dialogFeedback: document.getElementById("dialog-feedback"),
      dialogClose: document.getElementById("dialog-close"),
      resetButton: els.resetButton
    });

    els.resetButton.addEventListener("click", resetGame);

    const dialog = document.getElementById("quiz-dialog");
    dialog.addEventListener("close", () => {
      if (dialog.open || ui.hasVisibleQuestion()) return;
      state.questionOpen = false;
      ui.focusReadyStage();
    });

    const narrowQuery = window.matchMedia("(max-width: 780px)");
    if (narrowQuery.addEventListener) {
      narrowQuery.addEventListener("change", handleViewportChange);
    } else if (narrowQuery.addListener) {
      narrowQuery.addListener(handleViewportChange);
    }

    const stages = game.validateStages(root.STAGE_DATA);
    if (!stages) {
      ui.showIdle("Die Stufendaten fehlen oder sind ungültig.");
      return;
    }

    state.stages = stages;
    state.game = game.createState(stages.length, storage.readFired());

    render();
    if (game.isComplete(state.game)) {
      ui.showCompletion(state.game, ui.isNarrowView());
    } else {
      ui.showIdle(nextHint());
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
    state.activeStage = stageNumber;
    state.questionOpen = true;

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
    if (!ui.isNarrowView()) ui.focusReadyStage();

    window.setTimeout(() => {
      if (state.token !== token) return;

      state.questionOpen = false;
      state.activeStage = null;

      if (game.isComplete(state.game)) {
        ui.showCompletion(state.game, ui.isNarrowView());
      } else {
        ui.showIdle(nextHint());
      }
    }, 1100);

    return true;
  }

  function handleViewportChange() {
    if (!state.game) return;

    if (
      state.questionOpen &&
      state.activeStage !== null &&
      game.isStageReady(state.game, state.activeStage)
    ) {
      selectStage(state.activeStage);
      return;
    }

    ui.closeDialog();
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
    state.activeStage = null;
    state.questionOpen = false;

    ui.hideReward();
    render();
    ui.showIdle(`Neues Spiel — wähle ${state.stages[0].fuseLabel || "Lunte 1"}.`);
    if (!ui.isNarrowView()) ui.focusReadyStage();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window);
