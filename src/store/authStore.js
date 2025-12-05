import { create } from "zustand";
import API from "../api/axios";

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token"),
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null,

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const { data } = await API.post("/auth/login/", credentials);
      localStorage.setItem("token", data.access);
      set({
        user: data.user,
        token: data.access,
        isAuthenticated: true,
        loading: false,
      });
      return true;
    } catch (error) {
      set({
        error: error.response?.data?.error || "Login failed",
        loading: false,
      });
      return false;
    }
  },

  register: async (userData) => {
    set({ loading: true, error: null });
    try {
      const { data } = await API.post("/auth/register/", userData);
      localStorage.setItem("token", data.access);
      set({
        user: data.user,
        token: data.access,
        isAuthenticated: true,
        loading: false,
      });
      return true;
    } catch (error) {
      set({
        error: error.response?.data || "Registration failed",
        loading: false,
      });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null, isAuthenticated: false });
  },

  getUser: async () => {
    try {
      const { data } = await API.get("/auth/user/");
      set({ user: data });
    } catch (error) {
      console.error("Failed to get user", error);
    }
  },
}));

export default useAuthStore;
