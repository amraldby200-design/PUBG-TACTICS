
/* =================================
   PUBG TACTICS - GOLDEN EDITION
   Database Manager
================================= */

"use strict";

window.PUBG_DATABASE = {

  async getClient() {
    return window.PUBG_SUPABASE.getClient();
  },

  async getProfile(userId) {
    if (!userId) throw new Error("User ID is required.");

    const supabase = await this.getClient();

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle();

    if (error) throw error;

    return data;
  },

  async getMyProfile() {
    const supabase = await this.getClient();

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError) throw userError;
    if (!user) throw new Error("Please sign in first.");

    return this.getProfile(user.id);
  },

  async updateProfile(updates) {
    const supabase = await this.getClient();

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError) throw userError;
    if (!user) throw new Error("Please sign in first.");

    const allowedFields = [
      "display_name",
      "bio",
      "avatar_url",
      "cover_url"
    ];

    const safeUpdates = {};

    for (const field of allowedFields) {
      if (Object.hasOwn(updates, field)) {
        safeUpdates[field] = updates[field];
      }
    }

    if (Object.keys(safeUpdates).length === 0) {
      throw new Error("No valid profile changes provided.");
    }

    const { data, error } = await supabase
      .from("profiles")
      .update(safeUpdates)
      .eq("id", user.id)
      .select()
      .single();

    if (error) throw error;

    return data;
  },

  async getPosts(limit = 20) {
    const supabase = await this.getClient();

    const safeLimit = Math.min(
      Math.max(Number(limit) || 20, 1),
      50
    );

    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(safeLimit);

    if (error) throw error;

    return data;
  },

  async createPost(content) {
    const supabase = await this.getClient();

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError) throw userError;
    if (!user) throw new Error("Please sign in first.");

    if (typeof content !== "string" || !content.trim()) {
      throw new Error("Post content cannot be empty.");
    }

    const cleanContent = content.trim();

    if (cleanContent.length > 2000) {
      throw new Error("Post is too long.");
    }

    const { data, error } = await supabase
      .from("posts")
      .insert({
        user_id: user.id,
        content: cleanContent
      })
      .select()
      .single();

    if (error) throw error;

    return data;
  }

};
