
"use strict";

window.PUBG_COMMENTS = {
  async getClient() {
    if (!window.PUBG_SUPABASE) {
      throw new Error("Supabase is not initialized.");
    }

    return window.PUBG_SUPABASE.getClient();
  },

  async getForPost(postId) {
    if (!postId) {
      throw new Error("Post ID is required.");
    }

    const supabase = await this.getClient();

    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (error) throw error;

    return data || [];
  },

  async create(postId, content) {
    if (!postId) {
      throw new Error("Post ID is required.");
    }

    if (typeof content !== "string") {
      throw new Error("Invalid comment content.");
    }

    const cleanContent = content.trim();

    if (!cleanContent) {
      throw new Error("Comment cannot be empty.");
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

    const { data, error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        user_id: user.id,
        content: cleanContent
      })
      .select()
      .single();

    if (error) throw error;

    return data;
  },

  async delete(commentId) {
    if (!commentId) {
      throw new Error("Comment ID is required.");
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
      .from("comments")
      .delete()
      .eq("id", commentId)
      .eq("user_id", user.id);

    if (error) throw error;

    return true;
  }
};
