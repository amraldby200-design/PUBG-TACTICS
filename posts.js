
"use strict";

window.PUBG_POSTS = {
  async getClient() {
    if (!window.PUBG_SUPABASE) {
      throw new Error("Supabase is not initialized.");
    }

    return window.PUBG_SUPABASE.getClient();
  },

  async getFeed(limit = 20) {
    const supabase = await this.getClient();

    const safeLimit = Math.min(
      Math.max(Number(limit) || 20, 1),
      50
    );

    const { data, error } = await supabase
      .from("posts")
      .select(`
        *,
        profiles (
          username,
          display_name,
          avatar_url
        )
      `)
      .order("created_at", { ascending: false })
      .limit(safeLimit);

    if (error) throw error;

    return data || [];
  },

  async create(content) {
    const supabase = await this.getClient();

    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError) throw userError;

    if (!user) {
      throw new Error("Please sign in first.");
    }

    if (typeof content !== "string") {
      throw new Error("Invalid post content.");
    }

    const cleanContent = content.trim();

    if (!cleanContent) {
      throw new Error("Post content cannot be empty.");
    }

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
  },

  async delete(postId) {
    if (!postId) {
      throw new Error("Post ID is required.");
    }

    const supabase = await this.getClient();

    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError) throw userError;

    if (!user) {
      throw new Error("Please sign in first.");
    }

    const { error } = await supabase
      .from("posts")
      .delete()
      .eq("id", postId)
      .eq("user_id", user.id);

    if (error) throw error;

    return true;
  }
};
