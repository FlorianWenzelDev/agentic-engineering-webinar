(function (root) {
  "use strict";

  const COLORS = {
    gold: "#f4c76a",
    goldSoft: "#ffe6b0",
    ember: "#f28f7a",
    emberSoft: "#ffc2b3",
    green: "#7fd6a2"
  };

  // Salven: Position, Farbe, Radius (relativ zur kleineren Viewport-Seite)
  const SCHEDULE = [
    { at: 0.1, x: 0.5, y: 0.27, c: COLORS.gold, r: 0.26 },
    { at: 1.0, x: 0.24, y: 0.17, c: COLORS.ember, r: 0.15 },
    { at: 1.6, x: 0.78, y: 0.18, c: COLORS.emberSoft, r: 0.14 },
    { at: 2.5, x: 0.1, y: 0.28, c: COLORS.goldSoft, r: 0.11 },
    { at: 2.9, x: 0.9, y: 0.27, c: COLORS.ember, r: 0.1 },
    { at: 3.9, x: 0.5, y: 0.24, c: COLORS.gold, r: 0.3 },
    { at: 5.0, x: 0.33, y: 0.15, c: COLORS.goldSoft, r: 0.14 },
    { at: 5.6, x: 0.69, y: 0.16, c: COLORS.emberSoft, r: 0.12 },
    { at: 6.8, x: 0.5, y: 0.27, c: COLORS.gold, r: 0.34 },
    { at: 7.6, x: 0.2, y: 0.2, c: COLORS.ember, r: 0.15 },
    { at: 8.1, x: 0.8, y: 0.21, c: COLORS.goldSoft, r: 0.15 }
  ];

  const BURST_LIFE = 2.8;
  const RUN_TIME = 9.6;
  const GREETING_AT = 6.0;

  let els = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let rafId = null;
  let timers = [];
  let running = false;
  let soundOn = false;
  let audioCtx = null;
  let played = new Set();
  let startTime = 0;
  let onCloseCb = null;
  let resizeBound = false;
  let staticMode = false;

  function ensureEls() {
    if (els) return els;
    els = {
      dialog: document.getElementById("finale-dialog"),
      canvas: document.getElementById("finale-canvas"),
      countdown: document.getElementById("finale-countdown"),
      greeting: document.getElementById("finale-greeting"),
      eyebrow: document.getElementById("finale-eyebrow"),
      heading: document.getElementById("finale-heading"),
      sound: document.getElementById("finale-sound"),
      replay: document.getElementById("finale-replay"),
      close: document.getElementById("finale-close")
    };
    ctx = els.canvas.getContext("2d");

    els.sound.addEventListener("click", toggleSound);
    els.replay.addEventListener("click", runSequence);
    els.close.addEventListener("click", close);
    els.dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      close();
    });
    els.dialog.addEventListener("close", handleClosed);
    return els;
  }

  function isReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function stopAnimation() {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    rafId = null;
    running = false;
  }

  function resizeCanvas() {
    if (!els) return;
    const rect = els.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    els.canvas.width = Math.round(width * dpr);
    els.canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (staticMode) drawStatic();
  }

  function toRgba(hex, alpha) {
    const value = hex.replace("#", "");
    const r = parseInt(value.slice(0, 2), 16);
    const g = parseInt(value.slice(2, 4), 16);
    const b = parseInt(value.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function drawBurst(burst, age) {
    if (age < 0 || age > BURST_LIFE) return;

    const grow = Math.min(1, age / 1.1);
    const ease = 1 - Math.pow(1 - grow, 3);
    const radius = burst.r * Math.min(width, height) * ease;
    const fade =
      age < 0.12 ? age / 0.12 : Math.max(0, 1 - (age - 1.1) / (BURST_LIFE - 1.1));
    const alpha = Math.min(1, Math.max(0, fade));
    const cx = burst.x * width;
    const cy = burst.y * height;

    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.5);
    glow.addColorStop(0, toRgba(burst.c, 0.22 * alpha));
    glow.addColorStop(0.35, toRgba(burst.c, 0.09 * alpha));
    glow.addColorStop(1, toRgba(burst.c, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.5, 0, Math.PI * 2);
    ctx.fill();

    const rays = 40;
    const rotation = burst.x * 7 + burst.at;
    ctx.lineCap = "round";
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = toRgba(burst.c, 0.85 * alpha);

    ctx.beginPath();
    for (let index = 0; index < rays; index += 1) {
      const angle = (index / rays) * Math.PI * 2 + rotation;
      const length = radius * (index % 3 === 0 ? 0.82 : 1);
      ctx.moveTo(cx + Math.cos(angle) * radius * 0.16, cy + Math.sin(angle) * radius * 0.16);
      ctx.lineTo(cx + Math.cos(angle) * length, cy + Math.sin(angle) * length);
    }
    ctx.stroke();

    ctx.fillStyle = toRgba(burst.c, 0.9 * alpha);
    for (let index = 0; index < 16; index += 1) {
      const angle = (index / 16) * Math.PI * 2 + rotation;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = toRgba("#fffaf0", 0.9 * alpha);
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(1.5, radius * 0.03), 0, Math.PI * 2);
    ctx.fill();
  }

  function drawFrame(time) {
    ctx.clearRect(0, 0, width, height);
    SCHEDULE.forEach((burst) => drawBurst(burst, time - burst.at));
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    const picks = [SCHEDULE[0], SCHEDULE[1], SCHEDULE[2], SCHEDULE[3], SCHEDULE[4], SCHEDULE[8]];
    picks.forEach((burst, index) => drawBurst(burst, 0.9 + index * 0.02));
  }

  function showGreeting() {
    els.greeting.hidden = false;
    els.countdown.textContent = "";
    els.heading.focus({ preventScroll: true });
  }

  function loop(now) {
    if (!running) return;
    const time = (now - startTime) / 1000;
    drawFrame(time);

    SCHEDULE.forEach((burst, index) => {
      if (time >= burst.at && !played.has(index)) {
        played.add(index);
        playBoom(index);
      }
    });

    if (time >= GREETING_AT && els.greeting.hidden) showGreeting();

    if (time < RUN_TIME + BURST_LIFE) {
      rafId = window.requestAnimationFrame(loop);
    } else {
      running = false;
      rafId = null;
      ctx.clearRect(0, 0, width, height);
    }
  }

  function startAnimation() {
    staticMode = false;
    els.countdown.textContent = "";
    startTime = window.performance.now();
    played = new Set();
    running = true;
    rafId = window.requestAnimationFrame(loop);
  }

  function runSequence() {
    const reduce = isReducedMotion();
    stopAnimation();
    clearTimers();
    ctx.clearRect(0, 0, width, height);
    els.greeting.hidden = true;
    staticMode = reduce;

    if (reduce) {
      drawStatic();
      showGreeting();
      return;
    }

    let count = 3;
    els.countdown.hidden = false;

    function tick() {
      if (count > 0) {
        els.countdown.textContent = String(count);
        playBeep();
        count -= 1;
        timers.push(window.setTimeout(tick, 700));
        return;
      }
      els.countdown.textContent = "";
      startAnimation();
    }
    tick();
  }

  /* ---------- Sound (nur nach Opt-in) ---------- */

  function ensureAudio() {
    if (audioCtx) return audioCtx;
    const Ctor = root.AudioContext || root.webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch (error) {
      audioCtx = null;
    }
    return audioCtx;
  }

  function playBeep() {
    if (!soundOn) return;
    const audio = ensureAudio();
    if (!audio) return;
    if (audio.state === "suspended") audio.resume();

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 640;
    gain.gain.setValueAtTime(0.06, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.18);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.2);
  }

  function playBoom(index) {
    if (!soundOn) return;
    const audio = ensureAudio();
    if (!audio) return;
    if (audio.state === "suspended") audio.resume();

    const now = audio.currentTime;
    const big = index === 8;
    const volume = big ? 0.22 : 0.11;

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(big ? 110 : 140, now);
    oscillator.frequency.exponentialRampToValueAtTime(38, now + 0.7);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.85);

    const length = Math.floor(audio.sampleRate * 0.35);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.4);
    }
    const noise = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const noiseGain = audio.createGain();
    noise.buffer = buffer;
    filter.type = "lowpass";
    filter.frequency.value = 1200;
    noiseGain.gain.value = 0.06;
    noise.connect(filter).connect(noiseGain).connect(audio.destination);
    noise.start(now + 0.02);
  }

  function toggleSound() {
    soundOn = !soundOn;
    els.sound.setAttribute("aria-pressed", soundOn ? "true" : "false");
    els.sound.textContent = soundOn ? "♪ Ton aus" : "♪ Ton an";
    if (soundOn) {
      const audio = ensureAudio();
      if (audio && audio.state === "suspended") audio.resume();
      playBeep();
    }
  }

  /* ---------- Öffnen / Schließen ---------- */

  function open(options) {
    ensureEls();
    const settings = options || {};
    onCloseCb = typeof settings.onClose === "function" ? settings.onClose : null;

    if (typeof settings.stageCount === "number") {
      els.eyebrow.textContent = `${settings.stageCount} von ${settings.stageCount} Lunten gezündet`;
    }

    soundOn = false;
    els.sound.setAttribute("aria-pressed", "false");
    els.sound.textContent = "♪ Ton an";

    if (!els.dialog.open) els.dialog.showModal();
    resizeCanvas();
    els.greeting.hidden = true;

    if (!resizeBound) {
      root.addEventListener("resize", resizeCanvas);
      resizeBound = true;
    }

    runSequence();
  }

  function cleanup() {
    stopAnimation();
    clearTimers();
    played = new Set();
    staticMode = false;
    if (resizeBound) {
      root.removeEventListener("resize", resizeCanvas);
      resizeBound = false;
    }
    if (els) {
      ctx.clearRect(0, 0, width, height);
      els.greeting.hidden = true;
      els.countdown.textContent = "";
    }
  }

  function close() {
    if (!els) return;
    if (els.dialog.open) els.dialog.close();
  }

  function handleClosed() {
    cleanup();
    const callback = onCloseCb;
    onCloseCb = null;
    if (typeof callback === "function") callback();
  }

  const api = { open, close, isOpen: () => Boolean(els && els.dialog.open) };

  root.BatteryFinale = api;
})(window);
