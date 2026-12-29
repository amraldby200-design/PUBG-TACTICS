
/* =================================
   PUBG TACTICS - GOLDEN EDITION
   Application Configuration
================================= */

"use strict";

window.PUBG_CONFIG = {
  name: "PUBG TACTICS",
  edition: "GOLDEN EDITION",
  version: "1.0.0",

  language: {
    default: "ar",
    supported: ["ar", "en"]
  },

  design: {
    theme: "dark",
    primaryColor: "#d6ad55",
    backgroundColor: "#080808"
  },

  database: {
    provider: "supabase"
  },

  storage: {
    provider: "cloudinary"
  },

  posts: {
    maxLength: 2000,
    defaultLimit: 20
  }
};
