import { create } from "zustand";
import API from "../api/axios";

const useNoteStore = create((set, get) => ({
  notes: [],
  loading: false,

  fetchNotes: async (taskId = null) => {
    set({ loading: true });
    try {
      const url = taskId ? `/notes/?task=${taskId}` : "/notes/";
      const { data } = await API.get(url);
      set({ notes: data, loading: false });
    } catch (error) {
      console.log(error);

      set({ loading: false });
    }
  },

  addNote: async (note) => {
    try {
      const { data } = await API.post("/notes/", note);
      set({ notes: [data, ...get().notes] });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },

  updateNote: async (id, note) => {
    try {
      const { data } = await API.put(`/notes/${id}/`, note);
      set({ notes: get().notes.map((n) => (n.id === id ? data : n)) });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },

  deleteNote: async (id) => {
    try {
      await API.delete(`/notes/${id}/`);
      set({ notes: get().notes.filter((n) => n.id !== id) });
      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  },
}));

export default useNoteStore;
