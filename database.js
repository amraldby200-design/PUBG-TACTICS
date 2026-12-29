window.DB = {
  getClient() {
    if (!window.supabaseClient) {
      throw new Error('لم يتم تهيئة Supabase Client. تأكد من config.js و supabase.js');
    }
    return window.supabaseClient;
  },

  async getCurrentProfile() {
    const sb = this.getClient();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return null;

    const { data, error } = await sb
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) return null;
    return data;
  },

  async fetchPosts(limit = 30) {
    const sb = this.getClient();
    const { data, error } = await sb
      .from('posts')
      .select(`
        id,
        content,
        media_url,
        media_type,
        views_count,
        created_at,
        user_id,
        profiles:user_id (username, display_name, avatar_url)
      `)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data || [];
  },

  async createPost({ content, mediaUrl = null, mediaType = null }) {
    const sb = this.getClient();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) throw new Error('يجب تسجيل الدخول أولاً.');

    const { data, error } = await sb
      .from('posts')
      .insert([{
        user_id: user.id,
        content,
        media_url: mediaUrl,
        media_type: mediaType
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deletePost(postId) {
    const sb = this.getClient();
    const { error } = await sb.from('posts').delete().eq('id', postId);
    if (error) throw error;
  }
};
