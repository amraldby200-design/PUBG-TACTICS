
/* =================================
   PUBG TACTICS
   Supabase Connection
================================= */

"use strict";

// Supabase project configuration
const SUPABASE_CONFIG = {
  url: "YOUR_SUPABASE_PROJECT_URL",
  anonKey: "YOUR_SUPABASE_PUBLISHABLE_KEY"
};

// Initialize Supabase client
let supabaseClient = null;

function initializeSupabase() {
  if (!window.supabase) {
    console.error("Supabase library is not loaded.");
    return null;
  }

  if (
    SUPABASE_CONFIG.url.startsWith("YOUR_") ||
    SUPABASE_CONFIG.anonKey.startsWith("YOUR_")
  ) {
    console.warn("Supabase configuration is not complete.");
    return null;
  }

  supabaseClient = window.supabase.createClient(
    SUPABASE_CONFIG.url,
    SUPABASE_CONFIG.anonKey
  );

  console.log("Supabase client initialized.");

  return supabaseClient;
}

window.PUBG_SUPABASE = {
  initialize: initializeSupabase,
  getClient: () => supabaseClient
};
