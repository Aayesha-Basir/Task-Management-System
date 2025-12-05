import { create } from "zustand";
import API from "../api/axios";

const useProjectStore = create((set, get) => ({
  projects: [],
  loading: false,
  error: null,

  fetchProjects: async () => {
    set({ loading: true });
    try {
      const { data } = await API.get("/projects/");
      set({ projects: data, loading: false });
    } catch (error) {
      console.log(error);

      set({ error: "Failed to fetch projects", loading: false });
    }
  },

  addProject: async (project) => {
    try {
      const { data } = await API.post("/projects/", project);
      set({ projects: [data, ...get().projects] });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },

  updateProject: async (id, project) => {
    try {
      const { data } = await API.put(`/projects/${id}/`, project);
      set({ projects: get().projects.map((p) => (p.id === id ? data : p)) });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },

  deleteProject: async (id) => {
    try {
      await API.delete(`/projects/${id}/`);
      set({ projects: get().projects.filter((p) => p.id !== id) });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },
}));

export default useProjectStore;
