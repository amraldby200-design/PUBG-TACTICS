
/* =================================
   PUBG TACTICS - GOLDEN EDITION
   Authentication Manager
================================= */

"use strict";

window.PUBG_AUTH = {

  async getClient() {
    if (!window.PUBG_SUPABASE) {
      throw new Error("Supabase is not initialized.");
    }

    return window.PUBG_SUPABASE.getClient();
  },

  async signUp(email, password, username) {
    const supabase = await this.getClient();

    if (!email || !password || !username) {
      throw new Error("All fields are required.");
    }

    username = username.trim().toLowerCase();

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      throw new Error("Username must be 3-20 characters.");
    }

    if (password.length < 8) {
      throw new Error("Password must be at least 8 characters.");
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
          display_name: username
        }
      }
    });

    if (error) throw error;

    return data;
  },

  async signIn(email, password) {
    const supabase = await this.getClient();

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password
      });

    if (error) throw error;

    return data;
  },

  async signOut() {
    const supabase = await this.getClient();

    const { error } = await supabase.auth.signOut();

    if (error) throw error;

    return true;
  },

  async getUser() {
    const supabase = await this.getClient();

    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;

    return data.user;
  },

  async getSession() {
    const supabase = await this.getClient();

    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    return data.session;
  },

  async isLoggedIn() {
    const session = await this.getSession();
    return Boolean(session);
  }

};
