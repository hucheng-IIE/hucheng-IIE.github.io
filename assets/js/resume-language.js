(function () {
  "use strict";
  var root = document.documentElement;
  var preference = "resume-language";

  function setLanguage(zh) {
    root.lang = zh ? "zh-CN" : "en";
  }

  // Apply the existing preference before the browser lays out either language.
  try {
    setLanguage(localStorage.getItem(preference) === "zh");
  } catch (_) { /* Storage may be disabled. The toggle still works. */ }

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("language");
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var zh = root.lang !== "zh-CN";
      setLanguage(zh);
      try {
        localStorage.setItem(preference, zh ? "zh" : "en");
      } catch (_) { /* Keep the choice in this page. */ }
    });
    var printButton = document.getElementById("print-cv");
    if (printButton) {
      printButton.hidden = false;
      printButton.addEventListener("click", function () { window.print(); });
    }
  });
}());
