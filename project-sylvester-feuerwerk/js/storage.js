(function (root) {
  "use strict";

  const STORAGE_KEY =
    (root.APP_CONFIG && root.APP_CONFIG.storageKey) ||
    "sylvesterBattery.progress.v1";

  function readFired() {
    try {
      const raw = root.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveFired(firedStages) {
    try {
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(firedStages));
    } catch (error) {
      // Speichern ist ein Komfort-Feature: ohne localStorage bleibt das Spiel spielbar.
    }
  }

  function clear() {
    try {
      root.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Nichts zu tun, wenn localStorage nicht verfügbar ist.
    }
  }

  root.BatteryStorage = { readFired, saveFired, clear };
})(window);
