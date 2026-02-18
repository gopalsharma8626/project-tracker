import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./task.css";

const TaskCard = ({ task, onEdit }) => {
  const { users, tasks, setTasks } = useContext(AppContext);

  const assignedUser = users.find(
    (user) => String(user.id) === String(task.assignedTo)
  );

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (!confirmDelete) return;

    const updatedTasks = tasks.filter((t) => t.id !== task.id);
    setTasks(updatedTasks);
  };

  return (
    <tr className="task-row">
      <td className="task-title">{task.title}</td>

      <td className="task-desc">
        {task.description || "—"}
      </td>

      {/* ✅ STATUS AS BADGE (NO DROPDOWN) */}
      <td>
        <span className={`status-badge ${task.status.replace(" ", "-").toLowerCase()}`}>
          {task.status}
        </span>
      </td>

      <td className="task-actions">
        <button
          className="edit-btn"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={handleDelete}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default TaskCard;
