
 // PUBG TACTICS - Database Manager

window.PUBG_DATABASE = {
  async getClient() {
    if (!window.PUBG_SUPABASE) {
      throw new Error("Supabase is not initialized");
    }

    return window.PUBG_SUPABASE.getClient();
  },

  async getProfile(userId) {
    const supabase = await this.getClient();

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async updateProfile(userId, updates) {
    const supabase = await this.getClient();

    const { data, error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getPosts(limit = 20) {
    const supabase = await this.getClient();

    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  },

  async createPost(userId, content) {
    if (!content || content.trim().length === 0) {
      throw new Error("Post content cannot be empty");
    }

    if (content.length > 2000) {
      throw new Error("Post is too long");
    }

    const supabase = await this.getClient();

    const { data, error } = await supabase
      .from("posts")
      .insert({
        user_id: userId,
        content: content.trim()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};
