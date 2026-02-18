import { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import "./TaskForm.css";

const TaskForm = ({ editingTask, closeForm }) => {
  const { setTasks, selectedProject, users } =
    useContext(AppContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
 const [assignedTo, setAssignedTo] = useState(
  users?.length ? users[0].id : ""
);

  const [status, setStatus] = useState("Todo");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
      setAssignedTo(editingTask.assignedTo || "");
      setStatus(editingTask.status || "Todo");
      setDueDate(editingTask.dueDate || "");
    }
  }, [editingTask]);
  useEffect(() => {
  if (!editingTask && users?.length > 0) {
    setAssignedTo(users[0].id);
  }
}, [users, editingTask]);


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;
    if (!selectedProject) return; // safety check
    if (!assignedTo) {
  alert("Please assign the task");
  return;
}


    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                title: title.trim(),
                description: description.trim(),
                assignedTo,
                status,
                dueDate,
              }
            : task
        )
      );
    } else {
      const newTask = {
        id: Date.now().toString(),
        projectId: selectedProject.id,
        title: title.trim(),
        description: description.trim(),
        assignedTo,
        status,
        dueDate,
        createdAt: new Date().toISOString(),
      };

      setTasks((prev) => [...prev, newTask]);
    }
    console.log("Submit clicked");

    closeForm();
  };

  return (
    <div className="task-form">
      <h2>{editingTask ? "Edit Task" : "Create New Task"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          required
        >
          <option value="">Assign To</option>
          {users?.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name} ({user.role})
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            {editingTask ? "Update Task" : "Add Task"}
          </button>

          <button
            type="button"
            onClick={closeForm}
            className="cancel-btn"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
