(function (root) {
  "use strict";

  const game = root.BatteryGame;
  let els = null;

  function init(elements) {
    els = elements;
    els.dialogClose.addEventListener("click", closeDialog);
  }

  function isNarrowView() {
    return window.matchMedia("(max-width: 780px)").matches;
  }

  function closeDialog() {
    if (els.quizDialog.open) els.quizDialog.close();
  }

  function createEl(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function stateDetails(solved, ready, isFinale) {
    if (isFinale) {
      if (solved) return { status: "fired", icon: "✓", label: "Finale gezündet" };
      if (ready) return { status: "ready", icon: "🔥", label: "Finale – zünden" };
      return { status: "locked", icon: "✨", label: "Finale" };
    }
    if (solved) return { status: "fired", icon: "✓", label: "Gezündet" };
    if (ready) return { status: "ready", icon: "🔥", label: "Bereit – zünden" };
    return { status: "locked", icon: "🔒", label: "Verriegelt" };
  }

  function renderStages(stages, state, onSelect) {
    els.stageList.textContent = "";
    els.stageList.setAttribute("aria-busy", "false");

    const ordered = stages.slice().sort((a, b) => a.stage - b.stage);

    for (const stage of ordered) {
      const isFinale = stage.stage === state.stageCount;
      const solved = game.isSolved(state, stage.stage);
      const ready = game.isStageReady(state, stage.stage);
      const details = stateDetails(solved, ready, isFinale);

      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = `stage ${details.status}${isFinale ? " finale" : ""}`;
      button.disabled = !ready;
      button.setAttribute(
        "aria-label",
        `Stufe ${stage.stage}${isFinale ? " (Finale)" : ""}: ${details.label}`
      );

      const index = createEl("span", "idx", String(stage.stage).padStart(2, "0"));
      index.setAttribute("aria-hidden", "true");

      const fuse = createEl("span", "fuse");
      fuse.setAttribute("aria-hidden", "true");

      const stateWrap = createEl("span", "state");
      const icon = createEl("span", "icon", details.icon);
      icon.setAttribute("aria-hidden", "true");
      stateWrap.append(icon, document.createTextNode(details.label));

      button.append(index, fuse, stateWrap);

      if (ready) {
        button.addEventListener("click", () => onSelect(stage.stage));
      }

      item.append(button);
      els.stageList.append(item);
    }
  }

  function renderProgress(state) {
    els.progressBar.textContent = "";

    for (let stage = 1; stage <= state.stageCount; stage += 1) {
      const segment = createEl(
        "span",
        stage <= state.fired.length ? "seg on" : "seg"
      );
      segment.setAttribute("aria-hidden", "true");
      els.progressBar.append(segment);
    }

    els.progressText.textContent = `${state.fired.length} / ${state.stageCount}`;
    els.progress.setAttribute(
      "aria-label",
      `${state.fired.length} von ${state.stageCount} Stufen gezündet`
    );
  }

  function focusReadyStage() {
    const ready = els.stageList.querySelector(".stage.ready");
    if (ready) {
      ready.focus();
      return;
    }
    const completionTitle = els.quizBody.querySelector(".completion-title");
    if (completionTitle) completionTitle.focus();
  }

  function hasVisibleQuestion() {
    const panelQuestion = els.quizBody.querySelector(".options");
    const dialogQuestion =
      els.quizDialog.open && els.dialogBody.querySelector(".options");
    return Boolean(panelQuestion || dialogQuestion);
  }

  function showReward(text) {
    els.reward.textContent = text;
    els.reward.hidden = false;
  }

  function hideReward() {
    els.reward.hidden = true;
    els.reward.textContent = "";
  }

  function showFeedback(text, good, target) {
    const element = target || els.quizFeedback;
    element.textContent = text;
    element.classList.toggle("good", Boolean(good));
    element.hidden = false;
  }

  function hideFeedback() {
    [els.quizFeedback, els.dialogFeedback].forEach((element) => {
      element.hidden = true;
      element.textContent = "";
      element.classList.remove("good");
    });
  }

  function resetQuiz() {
    els.quizHeading.textContent = "Quiz";
    els.quizBody.textContent = "";
    hideFeedback();
  }

  function showIdle(text) {
    closeDialog();
    resetQuiz();
    els.resetButton.disabled = false;

    const wrap = createEl("div", "quiz-idle");
    const icon = createEl("span", "quiz-idle-icon", "🧨");
    icon.setAttribute("aria-hidden", "true");
    const message = createEl("p", "quiz-idle-text", text);
    wrap.append(icon, message);
    els.quizBody.append(wrap);
  }

  function renderQuestion(stage, state, onAnswer) {
    const narrow = isNarrowView();

    if (!narrow) closeDialog();

    const targetHeading = narrow ? els.dialogHeading : els.quizHeading;
    const targetBody = narrow ? els.dialogBody : els.quizBody;
    const targetFeedback = narrow ? els.dialogFeedback : els.quizFeedback;

    if (narrow) {
      targetBody.textContent = "";
      if (els.quizBody.querySelector(".options")) {
        els.quizBody.textContent = "";
        els.quizHeading.textContent = "Quiz";
      }
      hideFeedback();
    } else {
      resetQuiz();
    }
    targetHeading.textContent = stage.fuseLabel || `Lunte ${stage.stage}`;

    const meta = createEl("div", "quiz-meta");
    const counter = createEl("span");
    counter.append(
      document.createTextNode("Frage "),
      createEl("b", null, String(stage.stage)),
      document.createTextNode(` von ${state.stageCount}`)
    );
    const type = createEl("span", null, "Multiple Choice");
    meta.append(counter, type);

    const question = createEl("p", "question", stage.question);
    question.id = narrow ? "dialog-question" : "quiz-question";
    question.tabIndex = -1;

    const options = createEl("ul", "options");
    options.setAttribute("aria-labelledby", question.id);

    const optionButtons = [];
    let answered = false;

    stage.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.type = "button";

      const key = createEl("span", "key", String.fromCharCode(65 + optionIndex));
      key.setAttribute("aria-hidden", "true");
      button.append(key, document.createTextNode(option));

      button.addEventListener("click", () => {
        if (answered) return;

        const correct = onAnswer(optionIndex);
        if (correct) {
          answered = true;
          button.classList.add("correct");
          optionButtons.forEach((other) => {
            other.disabled = true;
          });
          showFeedback("Richtig! Der Funke springt zur nächsten Lunte.", true, targetFeedback);
        } else {
          button.classList.add("wrong");
          showFeedback("Blindgänger! Versuch's noch mal.", false, targetFeedback);
        }
      });

      optionButtons.push(button);
      const item = document.createElement("li");
      item.append(button);
      options.append(item);
    });

    targetBody.append(meta, question, options);

    if (narrow && !els.quizDialog.open) {
      els.quizDialog.showModal();
    }

    question.focus();
  }

  function createCompletion(state) {
    const wrap = createEl("div", "completion");
    const icon = createEl("span", "completion-icon", "🎇");
    icon.setAttribute("aria-hidden", "true");
    const title = createEl("h3", "completion-title", "Batterie komplett gezündet!");
    title.tabIndex = -1;
    const message = createEl(
      "p",
      "completion-text",
      `Alle ${state.stageCount} Lunten brennen. Das große Mitternachts-Finale kommt in Epic 2.`
    );
    wrap.append(icon, title, message);
    return wrap;
  }

  function showCompletion(state, inDialog) {
    const useDialog = Boolean(inDialog) && isNarrowView();

    if (!useDialog) closeDialog();

    resetQuiz();
    els.quizHeading.textContent = "Batterie";
    const panelWrap = createCompletion(state);
    els.quizBody.append(panelWrap);

    if (useDialog) {
      els.dialogBody.textContent = "";
      els.dialogHeading.textContent = "Batterie";
      const dialogWrap = createCompletion(state);
      els.dialogBody.append(dialogWrap);
      if (!els.quizDialog.open) els.quizDialog.showModal();
      dialogWrap.querySelector(".completion-title").focus();
    } else {
      panelWrap.querySelector(".completion-title").focus();
    }
  }

  root.BatteryUI = {
    init,
    renderStages,
    renderProgress,
    focusReadyStage,
    hasVisibleQuestion,
    isNarrowView,
    closeDialog,
    showReward,
    hideReward,
    showFeedback,
    hideFeedback,
    showIdle,
    renderQuestion,
    showCompletion
  };
})(window);
