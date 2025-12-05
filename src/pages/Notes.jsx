import { useEffect, useState } from "react";
import useNoteStore from "../store/noteStore";
import useTaskStore from "../store/taskStore";
import Navbar from "../components/Navbar";

function Notes() {
  const { notes, loading, fetchNotes, addNote, updateNote, deleteNote } =
    useNoteStore();
  const { tasks, fetchTasks } = useTaskStore();
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ task: "", content: "" });
  useEffect(() => {
    fetchNotes();
    fetchTasks();
  }, [fetchNotes, fetchTasks]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateNote(editId, form);
    } else {
      await addNote(form);
    }
    closeModal();
  };

  const handleEdit = (note) => {
    setForm({ task: note.task, content: note.content });
    setEditId(note.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await deleteNote(id);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setForm({ task: "", content: "" });
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h2>📝 Notes</h2>
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            + Add Note
          </button>
        </div>

        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Content</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4">Loading...</td>
                </tr>
              ) : notes.length === 0 ? (
                <tr>
                  <td colSpan="4">No notes found</td>
                </tr>
              ) : (
                notes.map((note) => (
                  <tr key={note.id}>
                    <td>
                      <strong>
                        {tasks.find((t) => t.id === note.task)?.title || "-"}
                      </strong>
                    </td>
                    <td>{note.content.substring(0, 100)}...</td>
                    <td>{new Date(note.created_at).toLocaleDateString()}</td>
                    <td className="actions">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleEdit(note)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(note.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3>{editId ? "Edit Note" : "Add Note"}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Task</label>
                  <select
                    value={form.task}
                    onChange={(e) => setForm({ ...form, task: e.target.value })}
                    required
                  >
                    <option value="">Select Task</option>
                    {tasks.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Content</label>
                  <textarea
                    value={form.content}
                    onChange={(e) =>
                      setForm({ ...form, content: e.target.value })
                    }
                    rows="5"
                    required
                  />
                </div>
                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Notes;
