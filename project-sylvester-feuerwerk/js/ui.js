(function (root) {
  "use strict";

  const game = root.BatteryGame;
  const TYPE_LABELS = {
    mc: "Multiple Choice",
    text: "Lücke füllen",
    speedclick: "Geschicklichkeit",
    memory: "Memory"
  };

  let els = null;
  let activeTeardown = null;
  let questionLocation = null;

  function init(elements) {
    els = elements;
    els.dialogClose.addEventListener("click", closeDialog);
    els.quizDialog.addEventListener("close", () => {
      if (questionLocation !== "dialog") return;
      teardown();
      questionLocation = null;
    });
  }

  function isNarrowView() {
    return window.matchMedia("(max-width: 780px)").matches;
  }

  function closeDialog() {
    if (els.quizDialog.open) els.quizDialog.close();
  }

  function teardown() {
    if (typeof activeTeardown === "function") activeTeardown();
    activeTeardown = null;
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
    const panelQuestion = els.quizBody.querySelector(".question");
    const dialogQuestion =
      els.quizDialog.open && els.dialogBody.querySelector(".question");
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
    teardown();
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

  function showGateBanner(text) {
    els.gateBanner.textContent = text;
    els.gateBanner.hidden = false;
  }

  /* ---------- Gemeinsame Bausteine einer Frage ---------- */

  function buildMeta(stage, state) {
    const meta = createEl("div", "quiz-meta");
    const counter = createEl("span");
    counter.append(
      document.createTextNode("Frage "),
      createEl("b", null, String(stage.stage)),
      document.createTextNode(` von ${state.stageCount}`)
    );
    const type = createEl("span", null, TYPE_LABELS[stage.type] || "Quiz");
    meta.append(counter, type);
    return meta;
  }

  function buildQuestion(stage, narrow) {
    const question = createEl("p", "question", stage.question);
    question.id = narrow ? "dialog-question" : "quiz-question";
    question.tabIndex = -1;
    return question;
  }

  function shuffle(list) {
    const result = list.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      const value = result[index];
      result[index] = result[swap];
      result[swap] = value;
    }
    return result;
  }

  /* ---------- Multiple Choice ---------- */

  function buildMc(stage, body, feedback, onSolved) {
    const options = createEl("ul", "options");
    options.setAttribute("aria-labelledby", "quiz-question");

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

        if (game.isCorrect(stage, optionIndex)) {
          answered = true;
          button.classList.add("correct");
          optionButtons.forEach((other) => {
            other.disabled = true;
          });
          showFeedback("Richtig! Der Funke springt zur nächsten Lunte.", true, feedback);
          onSolved({ helped: false });
        } else {
          button.classList.add("wrong");
          showFeedback("Blindgänger! Versuch's noch mal.", false, feedback);
        }
      });

      optionButtons.push(button);
      const item = document.createElement("li");
      item.append(button);
      options.append(item);
    });

    body.append(options);
    return null;
  }

  /* ---------- Texteingabe ---------- */

  function buildText(stage, body, feedback, onSolved) {
    const hints = game.textHints(stage);
    const form = createEl("form", "text-form");
    form.noValidate = true;

    const label = createEl("label", "field-label", "Deine Antwort");
    label.htmlFor = `answer-${stage.stage}`;

    const row = createEl("div", "text-row");
    const input = document.createElement("input");
    input.id = label.htmlFor;
    input.className = "text-input";
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;

    const submit = createEl("button", "btn primary", "Prüfen");
    submit.type = "submit";

    row.append(input, submit);
    form.append(label, row);

    const hintBox = createEl("div", "hints");
    hintBox.setAttribute("role", "status");
    hintBox.setAttribute("aria-live", "polite");

    const reveal = createEl("button", "btn reveal", "Lösung zeigen");
    reveal.type = "button";
    reveal.hidden = true;

    let solved = false;
    let wrongCount = 0;

    function lock() {
      input.disabled = true;
      submit.disabled = true;
      reveal.disabled = true;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (solved) return;

      if (input.value.trim() === "") {
        showFeedback("Bitte gib zuerst eine Antwort ein.", false, feedback);
        input.focus();
        return;
      }

      if (game.isTextCorrect(stage, input.value)) {
        solved = true;
        lock();
        showFeedback("Richtig! Der Funke springt zur nächsten Lunte.", true, feedback);
        onSolved({ helped: false });
        return;
      }

      wrongCount += 1;
      if (wrongCount === 1) {
        hintBox.append(createEl("p", "hint", `Tipp 1: ${hints.lengthHint}`));
      }
      if (wrongCount === 2) {
        hintBox.append(createEl("p", "hint", `Tipp 2: ${hints.patternHint}`));
      }
      if (wrongCount >= 3) {
        reveal.hidden = false;
        showFeedback(
          "Blindgänger! Rate weiter oder lass dir die Lösung zeigen.",
          false,
          feedback
        );
        return;
      }

      showFeedback("Blindgänger! Versuch's noch mal.", false, feedback);
      input.focus();
    });

    reveal.addEventListener("click", () => {
      if (solved) return;
      solved = true;
      lock();
      const solution = game.solutionText(stage);
      showFeedback(`Lösung: ${solution} — mit Hilfe gezündet.`, true, feedback);
      onSolved({ helped: true });
    });

    body.append(form, hintBox, reveal);
    return input;
  }

  /* ---------- Geschicklichkeit: Zahlen aufsteigend ---------- */

  function sampleNumbers(count, maxNumber) {
    const pool = new Set();
    while (pool.size < count) {
      pool.add(Math.floor(Math.random() * maxNumber) + 1);
    }
    return Array.from(pool);
  }

  function buildSpeedclick(stage, body, feedback, onSolved) {
    const grid = createEl("div", "speed-grid");
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Lunten in aufsteigender Reihenfolge zünden");

    const bar = createEl("div", "speed-bar");
    const timer = createEl("span", "speed-timer", "10 s");
    timer.setAttribute("role", "timer");
    timer.setAttribute("aria-live", "off");

    const toggleLabel = createEl("label", "speed-toggle");
    const toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggleLabel.append(toggle, document.createTextNode(" Ohne Zeitlimit"));

    bar.append(timer, toggleLabel);

    let solved = false;
    let untimed = false;
    let expected = [];
    let clickIndex = 0;
    let timerId = null;
    let restartId = null;
    let remaining = stage.timeLimitMs;

    function stopTimer() {
      if (timerId !== null) window.clearInterval(timerId);
      timerId = null;
    }

    function clearRestart() {
      if (restartId !== null) window.clearTimeout(restartId);
      restartId = null;
    }

    function updateTimer() {
      timer.textContent = `${Math.ceil(remaining / 1000)} s`;
    }

    function fail(message) {
      stopTimer();
      grid.querySelectorAll("button").forEach((button) => {
        button.disabled = true;
      });
      showFeedback(message, false, feedback);
      restartId = window.setTimeout(() => {
        restartId = null;
        if (solved) return;
        startRound();
        const first = grid.querySelector("button");
        if (first) first.focus();
      }, 1400);
    }

    function finish() {
      solved = true;
      stopTimer();
      showFeedback("Richtig! Der Funke springt zur nächsten Lunte.", true, feedback);
      onSolved({ helped: false });
    }

    function pickTarget(number, button) {
      if (solved) return;

      if (number !== expected[clickIndex]) {
        button.classList.add("wrong");
        fail("Blindgänger! Die Zahlen waren nicht in der richtigen Reihenfolge.");
        return;
      }

      button.classList.add("hit");
      button.disabled = true;
      clickIndex += 1;
      if (clickIndex === expected.length) finish();
    }

    function startRound() {
      stopTimer();
      clearRestart();
      clickIndex = 0;
      feedback.hidden = true;
      feedback.textContent = "";
      feedback.classList.remove("good");
      expected = sampleNumbers(stage.targetCount, stage.maxNumber).sort((a, b) => a - b);

      grid.textContent = "";
      shuffle(expected).forEach((number) => {
        const button = createEl("button", "speed-target", String(number));
        button.type = "button";
        button.setAttribute("aria-label", `${number} zünden`);
        button.addEventListener("click", () => pickTarget(number, button));
        grid.append(button);
      });

      if (untimed) {
        timer.textContent = "Ohne Zeitlimit";
        return;
      }

      remaining = stage.timeLimitMs;
      updateTimer();
      timerId = window.setInterval(() => {
        remaining -= 100;
        if (remaining <= 0) {
          remaining = 0;
          updateTimer();
          fail("Blindgänger — die Zeit ist um!");
          return;
        }
        updateTimer();
      }, 100);
    }

    toggle.addEventListener("change", () => {
      untimed = toggle.checked;
      startRound();
      const first = grid.querySelector("button");
      if (first) first.focus();
    });

    body.append(bar, grid);
    startRound();

    return {
      focusEl: grid.querySelector("button"),
      teardown: () => {
        stopTimer();
        clearRestart();
      }
    };
  }

  /* ---------- Memory ---------- */

  function buildMemory(stage, body, feedback, onSolved) {
    const moves = createEl("p", "memory-moves", "Züge: 0");
    const grid = createEl("div", "memory-grid");
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Memory-Karten");

    const deck = shuffle(
      stage.pairs
        .map((symbol, index) => ({ symbol, key: `${index}-a` }))
        .concat(stage.pairs.map((symbol, index) => ({ symbol, key: `${index}-b` })))
    );

    let first = null;
    let second = null;
    let lock = false;
    let solved = false;
    let moveCount = 0;
    let hideTimer = null;

    function setFace(card, symbol) {
      card.textContent = symbol || "?";
      card.classList.toggle("flipped", Boolean(symbol));
      card.setAttribute("aria-label", symbol ? `Karte ${symbol}` : "Karte verdeckt");
    }

    function allMatched() {
      return grid.querySelectorAll(".memory-card.matched").length === deck.length;
    }

    function finish() {
      solved = true;
      showFeedback("Richtig! Der Funke springt zur nächsten Lunte.", true, feedback);
      onSolved({ helped: false });
    }

    function flip(card) {
      if (solved || lock || card.disabled || card === first || card === second) return;

      card.disabled = true;
      setFace(card, card.dataset.symbol);

      if (!first) {
        first = card;
        return;
      }

      second = card;
      lock = true;
      moveCount += 1;
      moves.textContent = `Züge: ${moveCount}`;

      if (first.dataset.symbol === second.dataset.symbol) {
        first.classList.add("matched");
        second.classList.add("matched");
        first = null;
        second = null;
        lock = false;
        if (allMatched()) finish();
        return;
      }

      hideTimer = window.setTimeout(() => {
        hideTimer = null;
        [first, second].forEach((current) => {
          if (!current) return;
          current.disabled = false;
          setFace(current, "");
        });
        first = null;
        second = null;
        lock = false;
      }, 900);
    }

    deck.forEach((card) => {
      const button = createEl("button", "memory-card", "?");
      button.type = "button";
      button.dataset.symbol = card.symbol;
      button.setAttribute("aria-label", "Karte verdeckt");
      button.addEventListener("click", () => flip(button));
      grid.append(button);
    });

    body.append(moves, grid);

    return {
      focusEl: grid.querySelector("button"),
      teardown: () => {
        if (hideTimer !== null) window.clearTimeout(hideTimer);
        hideTimer = null;
      }
    };
  }

  /* ---------- Frage rendern ---------- */

  function renderQuestion(stage, state, handlers) {
    const narrow = isNarrowView();

    teardown();
    questionLocation = null;

    if (!narrow) closeDialog();

    const targetHeading = narrow ? els.dialogHeading : els.quizHeading;
    const targetBody = narrow ? els.dialogBody : els.quizBody;
    const targetFeedback = narrow ? els.dialogFeedback : els.quizFeedback;

    if (narrow) {
      targetBody.textContent = "";
      if (els.quizBody.querySelector(".question")) {
        els.quizBody.textContent = "";
        els.quizHeading.textContent = "Quiz";
      }
      hideFeedback();
    } else {
      resetQuiz();
    }

    targetHeading.textContent = stage.fuseLabel || `Lunte ${stage.stage}`;

    const meta = buildMeta(stage, state);
    const question = buildQuestion(stage, narrow);
    const content = createEl("div", "question-body");

    let focusTarget = null;
    let teardownFn = null;

    if (stage.type === "text") {
      focusTarget = buildText(stage, content, targetFeedback, handlers.onSolved);
    } else if (stage.type === "speedclick") {
      const result = buildSpeedclick(stage, content, targetFeedback, handlers.onSolved);
      focusTarget = result.focusEl;
      teardownFn = result.teardown;
    } else if (stage.type === "memory") {
      const result = buildMemory(stage, content, targetFeedback, handlers.onSolved);
      focusTarget = result.focusEl;
      teardownFn = result.teardown;
    } else {
      buildMc(stage, content, targetFeedback, handlers.onSolved);
    }

    activeTeardown = teardownFn;
    questionLocation = narrow ? "dialog" : "panel";

    targetBody.append(meta, question, content);

    const options = content.querySelector(".options");
    if (options) options.setAttribute("aria-labelledby", question.id);

    if (narrow && !els.quizDialog.open) {
      els.quizDialog.showModal();
    }

    if (focusTarget) {
      focusTarget.focus();
    } else {
      question.focus();
    }
  }

  /* ---------- Abschluss ---------- */

  function createCompletion(state, onFinale) {
    const wrap = createEl("div", "completion");
    const icon = createEl("span", "completion-icon", "🎇");
    icon.setAttribute("aria-hidden", "true");
    const title = createEl("h3", "completion-title", "Batterie komplett gezündet!");
    title.tabIndex = -1;
    const message = createEl(
      "p",
      "completion-text",
      `Alle ${state.stageCount} Lunten brennen — das Mitternachts-Finale wartet.`
    );
    wrap.append(icon, title, message);

    if (typeof onFinale === "function") {
      const button = createEl("button", "btn primary completion-finale", "Finale ansehen");
      button.type = "button";
      button.addEventListener("click", onFinale);
      wrap.append(button);
    }
    return wrap;
  }

  function showCompletion(state, inDialog, onFinale) {
    const useDialog = Boolean(inDialog) && isNarrowView();

    if (!useDialog) closeDialog();

    resetQuiz();
    els.quizHeading.textContent = "Batterie";
    const panelWrap = createCompletion(state, onFinale);
    els.quizBody.append(panelWrap);

    if (useDialog) {
      els.dialogBody.textContent = "";
      els.dialogHeading.textContent = "Batterie";
      const dialogWrap = createCompletion(state, onFinale);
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
    showGateBanner,
    renderQuestion,
    showCompletion
  };
})(window);
