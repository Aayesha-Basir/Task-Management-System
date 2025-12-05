import { Link, useLocation } from "react-router-dom";
import useAuthStore from "../store/authStore";

function Navbar() {
  const { logout, user } = useAuthStore();
  const location = useLocation();

  return (
    <nav className="navbar">
      <h1>📋 Task Manager</h1>
      <div className="nav-links">
        <Link
          to="/dashboard"
          className={location.pathname === "/dashboard" ? "active" : ""}
        >
          Dashboard
        </Link>
        <Link
          to="/projects"
          className={location.pathname === "/projects" ? "active" : ""}
        >
          Projects
        </Link>
        <Link
          to="/tasks"
          className={location.pathname === "/tasks" ? "active" : ""}
        >
          Tasks
        </Link>
        <Link
          to="/notes"
          className={location.pathname === "/notes" ? "active" : ""}
        >
          Notes
        </Link>
        <span>👤 {user?.username}</span>
        <button className="btn btn-secondary btn-sm" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
