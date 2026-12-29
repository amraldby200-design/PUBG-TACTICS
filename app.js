
/* =================================
   PUBG TACTICS - GOLDEN EDITION
   Main Application
================================= */

"use strict";

const APP_CONFIG = {
  name: "PUBG TACTICS",
  version: "1.0.0",
  edition: "GOLDEN EDITION",
  defaultLanguage: "ar"
};

const App = {

  language: APP_CONFIG.defaultLanguage,

  async init() {
    this.setLanguage(this.language);
    this.updateYear();

    try {
      await this.loadPosts();
      this.setupPublishButton();
      console.log("PUBG TACTICS initialized");
    } catch (error) {
      console.error("Application initialization failed:", error);
    }
  },

  setLanguage(language) {
    if (!["ar", "en"].includes(language)) return;

    this.language = language;
    document.documentElement.lang = language;
    document.documentElement.dir =
      language === "ar" ? "rtl" : "ltr";
  },

  updateYear() {
    const element = document.getElementById("current-year");
    if (element) {
      element.textContent = new Date().getFullYear();
    }
  },

  async loadPosts() {
    if (!window.PUBG_POSTS) return;

    const container = document.getElementById("posts-container");
    if (!container) return;

    container.textContent = "جاري تحميل المنشورات...";

    try {
      const posts = await window.PUBG_POSTS.getFeed(20);

      container.replaceChildren();

      if (!posts || posts.length === 0) {
        container.textContent = "لا توجد منشورات حتى الآن.";
        return;
      }

      posts.forEach(post => {
        const article = document.createElement("article");
        article.className = "post";

        const username =
          post.profiles?.display_name ||
          post.profiles?.username ||
          "لاعب";

        const content = document.createElement("p");
        content.textContent = post.content || "";

        const author = document.createElement("strong");
        author.textContent = username;

        const actions = document.createElement("div");
        actions.className = "post-actions";

        const likeButton = document.createElement("button");
        likeButton.textContent = "♡ إعجاب";

        actions.appendChild(likeButton);
        article.append(author, content, actions);
        container.appendChild(article);
      });

    } catch (error) {
      console.error("Posts loading error:", error);
      container.textContent = "تعذر تحميل المنشورات.";
    }
  },

  setupPublishButton() {
    const button = document.getElementById("publish-post");
    const input = document.getElementById("post-content");

    if (!button || !input) return;

    button.addEventListener("click", async () => {
      const content = input.value.trim();

      if (!content) {
        alert("اكتب محتوى المنشور أولاً.");
        return;
      }

      button.disabled = true;

      try {
        await window.PUBG_POSTS.create(content);
        input.value = "";
        await this.loadPosts();
      } catch (error) {
        console.error("Publish error:", error);
        alert("تعذر نشر المنشور. تأكد من تسجيل الدخول.");
      } finally {
        button.disabled = false;
      }
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  App.init();
});

window.PUBG_TACTICS = App;
