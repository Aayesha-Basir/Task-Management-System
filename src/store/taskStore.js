import { create } from "zustand";
import API from "../api/axios";

const useTaskStore = create((set, get) => ({
  tasks: [],
  loading: false,

  fetchTasks: async (projectId = null) => {
    set({ loading: true });
    try {
      const url = projectId ? `/tasks/?project=${projectId}` : "/tasks/";
      const { data } = await API.get(url);
      set({ tasks: data, loading: false });
    } catch (error) {
      console.log(error);

      set({ loading: false });
    }
  },

  addTask: async (task) => {
    try {
      const { data } = await API.post("/tasks/", task);
      set({ tasks: [data, ...get().tasks] });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },

  updateTask: async (id, task) => {
    try {
      const { data } = await API.put(`/tasks/${id}/`, task);
      set({ tasks: get().tasks.map((t) => (t.id === id ? data : t)) });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },

  deleteTask: async (id) => {
    try {
      await API.delete(`/tasks/${id}/`);
      set({ tasks: get().tasks.filter((t) => t.id !== id) });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },
}));

export default useTaskStore;
