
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
    this.setupPublishButton();

    try {
      await this.loadPosts();
      console.log("PUBG TACTICS initialized successfully.");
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
    const container = document.getElementById("posts-container");

    if (!container || !window.PUBG_POSTS) return;

    container.textContent = "جاري تحميل المنشورات...";

    try {
      const posts = await window.PUBG_POSTS.getFeed(20);

      container.replaceChildren();

      if (!posts.length) {
        container.textContent = "لا توجد منشورات حتى الآن.";
        return;
      }

      for (const post of posts) {
        const article = document.createElement("article");
        article.className = "post";

        const author = document.createElement("strong");
        author.textContent =
          post.profiles?.display_name ||
          post.profiles?.username ||
          "لاعب";

        const content = document.createElement("p");
        content.textContent = post.content || "";

        const actions = document.createElement("div");
        actions.className = "post-actions";

        const likeButton = document.createElement("button");
        likeButton.type = "button";
        likeButton.textContent = "♡ إعجاب";

        try {
          const [count, liked] = await Promise.all([
            window.PUBG_LIKES.getCount(post.id),
            window.PUBG_LIKES.isLiked(post.id)
          ]);

          likeButton.textContent =
            `${liked ? "♥" : "♡"} إعجاب (${count})`;
        } catch (error) {
          console.error("Like status error:", error);
        }

        likeButton.addEventListener("click", async () => {
          likeButton.disabled = true;

          try {
            const result =
              await window.PUBG_LIKES.toggle(post.id);

            const count =
              await window.PUBG_LIKES.getCount(post.id);

            likeButton.textContent =
              `${result.liked ? "♥" : "♡"} إعجاب (${count})`;

          } catch (error) {
            console.error("Like error:", error);
            alert("تعذر تنفيذ الإعجاب. تأكد من تسجيل الدخول.");
          } finally {
            likeButton.disabled = false;
          }
        });

        actions.appendChild(likeButton);

        article.append(author, content, actions);
        container.appendChild(article);
      }

    } catch (error) {
      console.error("Posts loading error:", error);
      container.textContent = "تعذر تحميل المنشورات.";
    }
  },

  setupPublishButton() {
    const button = document.getElementById("publish-post");
    const input = document.getElementById("post-content");

    if (!button || !input || button.dataset.initialized) return;

    button.dataset.initialized = "true";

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
