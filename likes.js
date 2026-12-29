"use strict";

window.PUBG_LIKES = {
  async getClient() {
    if (!window.PUBG_SUPABASE) {
      throw new Error("Supabase is not initialized.");
    }

    return window.PUBG_SUPABASE.getClient();
  },

  async toggle(postId) {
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

    const { data: existing, error: selectError } = await supabase
      .from("likes")
      .select("id")
      .eq("post_id", postId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (selectError) throw selectError;

    if (existing) {
      const { error } = await supabase
        .from("likes")
        .delete()
        .eq("id", existing.id)
        .eq("user_id", user.id);

      if (error) throw error;

      return { liked: false };
    }

    const { error } = await supabase
      .from("likes")
      .insert({
        post_id: postId,
        user_id: user.id
      });

    if (error) throw error;

    return { liked: true };
  },

  async getCount(postId) {
    if (!postId) {
      throw new Error("Post ID is required.");
    }

    const supabase = await this.getClient();

    const { count, error } = await supabase
      .from("likes")
      .select("*", { count: "exact", head: true })
      .eq("post_id", postId);

    if (error) throw error;

    return count || 0;
  },

  async isLiked(postId) {
    if (!postId) return false;

    const supabase = await this.getClient();

    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError) throw userError;

    if (!user) return false;

    const { data, error } = await supabase
      .from("likes")
      .select("id")
      .eq("post_id", postId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) throw error;

    return Boolean(data);
  }
};
