
/* =================================
   PUBG TACTICS - GOLDEN EDITION
   Supabase Connection
================================= */

"use strict";

const SUPABASE_CONFIG = {
  url: "https://uavqstdspqpzvxtegvkd.supabase.co",
  anonKey: "sb_publishable_YIb22OUxY_4ZYOvKn4BNhQ_n4JdKQrN"
};

let supabaseClient = null;

function initializeSupabase() {
  if (supabaseClient) {
    return supabaseClient;
  }

  if (!window.supabase?.createClient) {
    throw new Error("Supabase library is not loaded.");
  }

  if (
    !SUPABASE_CONFIG.url ||
    !SUPABASE_CONFIG.anonKey
  ) {
    throw new Error("Supabase configuration is missing.");
  }

  supabaseClient = window.supabase.createClient(
    SUPABASE_CONFIG.url,
    SUPABASE_CONFIG.anonKey
  );

  console.log("PUBG TACTICS: Supabase connected.");

  return supabaseClient;
}

window.PUBG_SUPABASE = {
  initialize: initializeSupabase,

  getClient() {
    if (!supabaseClient) {
      throw new Error("Supabase has not been initialized.");
    }

    return supabaseClient;
  }
};
