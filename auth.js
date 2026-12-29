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

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof username !== "string"
    ) {
      throw new Error("Invalid registration information.");
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanUsername = username.trim().toLowerCase();

    if (!cleanEmail || !password || !cleanUsername) {
      throw new Error("All fields are required.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error("Invalid email address.");
    }

    if (!/^[a-z0-9_]{3,20}$/.test(cleanUsername)) {
      throw new Error("Username must be 3-20 characters.");
    }

    if (password.length < 8) {
      throw new Error("Password must be at least 8 characters.");
    }

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: {
          username: cleanUsername,
          display_name: cleanUsername
        }
      }
    });

    if (error) throw error;

    return data;
  },

  async signIn(email, password) {
    const supabase = await this.getClient();

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      throw new Error("Email and password are required.");
    }

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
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

    return data.user || null;
  },

  async getSession() {
    const supabase = await this.getClient();

    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    return data.session || null;
  },

  async isLoggedIn() {
    const user = await this.getUser();

    return Boolean(user);
  }

};
