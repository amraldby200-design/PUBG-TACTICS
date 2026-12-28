
 // PUBG TACTICS - Authentication Manager

window.PUBG_AUTH = {
  async getClient() {
    if (!window.PUBG_SUPABASE) {
      throw new Error("Supabase is not initialized");
    }

    return window.PUBG_SUPABASE.getClient();
  },

  async signUp(email, password, username) {
    const supabase = await this.getClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: username,
          display_name: username
        }
      }
    });

    if (error) throw error;
    return data;
  },

  async signIn(email, password) {
    const supabase = await this.getClient();

    const { data, error } = await supabase.auth.signInWithPassword({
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
  }
};

