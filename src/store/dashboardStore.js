import { create } from "zustand";
import API from "../api/axios";

const useDashboardStore = create((set) => ({
  stats: null,
  loading: false,

  fetchStats: async () => {
    set({ loading: true });
    try {
      const { data } = await API.get("/dashboard/");
      set({ stats: data, loading: false });
    } catch (error) {
      console.log(error);

      set({ loading: false });
    }
  },
}));

export default useDashboardStore;
