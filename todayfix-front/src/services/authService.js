import { login, register, getCurrentUser, logout } from '../api/authApi.js';

export const authService = {
  login: async (email, password) => {
    return await login(email, password);
  },
  register: async (data) => {
    return await register(data);
  },
  getCurrentUser: () => {
    return getCurrentUser();
  },
  logout: () => {
    logout();
  }
};
