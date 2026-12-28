
/* =================================
   PUBG TACTICS - GOLDEN EDITION
   Main Application
================================= */

"use strict";

// Application configuration
const APP_CONFIG = {
  name: "PUBG TACTICS",
  version: "1.0.0",
  edition: "GOLDEN EDITION",
  defaultLanguage: "ar"
};

// Application state
const App = {
  language: APP_CONFIG.defaultLanguage,

  init() {
    this.setLanguage(this.language);
    this.updateYear();

    console.log(
      `${APP_CONFIG.name} ${APP_CONFIG.edition} initialized`
    );
  },

  setLanguage(language) {
    if (!["ar", "en"].includes(language)) {
      return;
    }

    this.language = language;

    document.documentElement.lang = language;
    document.documentElement.dir =
      language === "ar" ? "rtl" : "ltr";
  },

  updateYear() {
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }
};

// Start application
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});

// Make application available to other modules
window.PUBG_TACTICS = App;
