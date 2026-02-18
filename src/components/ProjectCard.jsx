import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";
import "./ProjectCard.css";

const ProjectCard = () => {
  const { tasks, selectedProject, setSelectedProject, users } =
    useContext(AppContext);

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [userFilter, setUserFilter] = useState("");
  const [search, setSearch] = useState("");

  if (!selectedProject) return null;

  const projectTasks = tasks.filter(
    (task) => task.projectId === selectedProject.id
  );

  const filteredTasks = projectTasks
    .filter((task) =>
      statusFilter ? task.status === statusFilter : true
    )
    .filter((task) =>
      userFilter ? String(task.assignedTo) === String(userFilter) : true
    )
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

  const totalTasks = projectTasks.length;
  const completedTasks = projectTasks.filter(
    (t) => t.status === "Done"
  ).length;
  const pendingTasks = totalTasks - completedTasks;

  const creator = users.find(
    (u) => u.id === selectedProject.createdBy
  );

  return (
    <div className="project-wrapper">


      <div className="project-header-card premium-card">
        <div className="header-top">
          <h2 className="section-heading">Project Overview</h2>

          <button
            className="back-btn"
            onClick={() => setSelectedProject(null)}
          >
            ← Back
          </button>
        </div>

        <div className="project-table-wrapper">
          <table className="project-table premium-table">
            <thead>
              <tr>
                <th>Project Title</th>
                <th>Description</th>
                <th>Created On</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td title={selectedProject.title}>
                  {selectedProject.title}
                </td>

                <td
                  title={
                    selectedProject.description || "No description provided"
                  }
                >
                  {selectedProject.description || "No description provided"}
                </td>

                <td
                  title={new Date(selectedProject.createdAt).toLocaleDateString()}
                >
                  {new Date(selectedProject.createdAt).toLocaleDateString()}
                </td>

              </tr>
            </tbody>
          </table>
        </div>
      </div>


      {/* SUMMARY SECTION */}
      <div className="summary-section">
        <div className="summary-card">
          <p>Total Tasks</p>
          <h3>{totalTasks}</h3>
        </div>

        <div className="summary-card">
          <p>Completed</p>
          <h3>{completedTasks}</h3>
        </div>

        <div className="summary-card">
          <p>Pending</p>
          <h3>{pendingTasks}</h3>
        </div>
      </div>

      {/* TASK CONTROLS */}
      <div className="task-controls">
        <button
          className="add-task-btn"
          onClick={() => {
            setEditingTask(null);
            setShowTaskForm(true);
          }}
        >
          + Add Task
        </button>

        <div className="filters">
          <input
            type="text"
            placeholder="Search task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
          >
            <option value="">All Users</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* TASK LIST */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-tasks">No tasks found</div>
        ) : (
          <table className="task-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={(task) => {
                    setEditingTask(task);
                    setShowTaskForm(true);
                  }}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL */}
      {showTaskForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <TaskForm
              editingTask={editingTask}
              closeForm={() => {
                setShowTaskForm(false);
                setEditingTask(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
