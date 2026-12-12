(function (root) {
  "use strict";

  const params = new URLSearchParams(root.location.search);
  const countdownParam = params.get("countdown");
  const dateParam = params.get("date");

  // Test-Overrides: ?countdown=1 / ?countdown=0 und ?date=YYYY-MM-DD
  const countdownEnabled = countdownParam === "1" ? true : countdownParam === "0" ? false : false;
  const dateOverride =
    typeof dateParam === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateParam) ? dateParam : null;

  root.APP_CONFIG = {
    storageKey: "sylvesterBattery.progress.v1",
    countdownEnabled,
    dateOverride
  };
})(window);
