import { useEffect, useState } from "react";
import useTaskStore from "../store/taskStore";
import useProjectStore from "../store/projectStore";
import Navbar from "../components/Navbar";

function Tasks() {
  const { tasks, loading, fetchTasks, addTask, updateTask, deleteTask } =
    useTaskStore();
  const { projects, fetchProjects } = useProjectStore();
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    project: "",
    priority: "medium",
    status: "pending",
  });

  useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, [fetchTasks, fetchProjects]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateTask(editId, form);
    } else {
      await addTask(form);
    }
    closeModal();
  };

  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description,
      project: task.project,
      priority: task.priority,
      status: task.status,
    });
    setEditId(task.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await deleteTask(id);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setForm({
      title: "",
      description: "",
      project: "",
      priority: "medium",
      status: "pending",
    });
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h2>✅ Tasks</h2>
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            + Add Task
          </button>
        </div>

        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Project</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">Loading...</td>
                </tr>
              ) : tasks.length === 0 ? (
                <tr>
                  <td colSpan="6">No tasks found</td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <strong>{task.title}</strong>
                    </td>
                    <td>
                      {projects.find((p) => p.id === task.project)?.name || "-"}
                    </td>
                    <td>
                      <span className={`badge badge-${task.priority}`}>
                        {task.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-${task.status}`}>
                        {task.status}
                      </span>
                    </td>
                    <td>{task.notes_count}</td>
                    <td className="actions">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleEdit(task)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(task.id)}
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
              <h3>{editId ? "Edit Task" : "Add Task"}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Project</label>
                  <select
                    value={form.project}
                    onChange={(e) =>
                      setForm({ ...form, project: e.target.value })
                    }
                    required
                  >
                    <option value="">Select Project</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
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

export default Tasks;
