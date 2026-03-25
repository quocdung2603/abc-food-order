import api from '@frontend/api-client';

export const authService = {
  signUp: async (
    username: string,
    password: string,
    lastName: string,
    firstName: string,
  ) => {
    const res = await api.post(
      '/auth/signup',
      { username, password, lastName, firstName },
      { withCredentials: true },
    );
    return res.data;
  },

  signIn: async (username: string, password: string) => {
    const res = await api.post(
      '/auth/signin',
      { username, password },
      { withCredentials: true },
    );

    return res.data;
  },

  signOut: async () => {
    return api.post('/auth/signout', {}, { withCredentials: true });
  },

  refresh: async () => {
    const res = await api.post('/auth/refresh', { withCredentials: true });
    return res.data.accessToken;
  },

  fetchMe: async () => {
    const res = await api.get("/user/me", {withCredentials: true});
    return res.data.user;
  }
};
