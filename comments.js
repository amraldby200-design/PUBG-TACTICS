// PUBG TACTICS - Comments Manager

window.PUBG_COMMENTS = {
  async getClient() {
    if (!window.PUBG_SUPABASE) {
      throw new Error("Supabase is not initialized");
    }

    return window.PUBG_SUPABASE.getClient();
  },

  async getForPost(postId) {
    const supabase = await this.getClient();

    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (error) throw error;
    return data;
  },

  async create(postId, content) {
    const supabase = await this.getClient();

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError) throw userError;
    if (!user) throw new Error("Please sign in first");

    if (!content || !content.trim()) {
      throw new Error("Comment cannot be empty");
    }

    const { data, error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        user_id: user.id,
        content: content.trim()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async delete(commentId) {
    const supabase = await this.getClient();

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError) throw userError;
    if (!user) throw new Error("Please sign in first");

    const { error } = await supabase
      .from("comments")
      .delete()
      .eq("id", commentId)
      .eq("user_id", user.id);

    if (error) throw error;
    return true;
  }
};
