(function (root) {
  "use strict";

  const LOCKED_MESSAGE =
    "Zu früh dran — das Sylvester-Feuerwerk startet erst am 31.12./1.1.!";

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function toDateKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function parseDateKey(key) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key || "");
    if (!match) return null;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  }

  /**
   * Das Spiel ist nur am 31.12. und am 1.1. (lokale Browserzeit) ganztägig offen.
   * Ein ungültiges Override fällt bewusst auf das echte Datum zurück.
   */
  function isPlayableDate(date) {
    const month = date.getMonth();
    const day = date.getDate();
    return (month === 11 && day === 31) || (month === 0 && day === 1);
  }

  function evaluate(config, now) {
    const today = (config && parseDateKey(config.dateOverride)) || now || new Date();
    const enabled = Boolean(config && config.countdownEnabled);
    const playable = isPlayableDate(today);

    return {
      enabled,
      dateKey: toDateKey(today),
      playable,
      locked: enabled && !playable,
      message: enabled && !playable ? LOCKED_MESSAGE : null
    };
  }

  const api = { toDateKey, parseDateKey, isPlayableDate, evaluate, LOCKED_MESSAGE };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.BatteryCountdown = api;
})(typeof window !== "undefined" ? window : globalThis);
