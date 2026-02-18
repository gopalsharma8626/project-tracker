import { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import "./ProjectForm.css";

const ProjectForm = () => {
  const {
    projects,
    setProjects,
    activeUser,
    setShowProjectForm,
    editingProject,
    setEditingProject,
    setSelectedProject,
  } = useContext(AppContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  // 🔥 Load editing data
  useEffect(() => {
    if (editingProject) {
      setTitle(editingProject.title || "");
      setDescription(editingProject.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingProject]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setError("");
    setEditingProject(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Project title is required");
      return;
    }

    if (editingProject) {
      // 🔥 UPDATE PROJECT
      const updatedProjects = projects.map((project) =>
        project.id === editingProject.id
          ? {
              ...project,
              title: title.trim(),
              description: description.trim(),
              updatedAt: new Date().toISOString(),
            }
          : project
      );

      setProjects(updatedProjects);

      setSelectedProject({
        ...editingProject,
        title: title.trim(),
        description: description.trim(),
      });
    } else {
      // 🔥 CREATE PROJECT
      const newProject = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        createdAt: new Date().toISOString(),
        createdBy: activeUser.id,
      };

      setProjects((prev) => [...prev, newProject]);
      setSelectedProject(newProject);
    }

    // Close form
    setShowProjectForm(false);
    resetForm();
  };

  const handleCancel = () => {
    setShowProjectForm(false);
    resetForm();
  };

  return (
    <div className="project-form-wrapper">
      <div className="project-form-card">
        <div className="form-header">
          <h2>{editingProject ? "Edit Project" : "Create New Project"}</h2>
          <p>
            {editingProject
              ? "Update your project details"
              : "Add details for your new project"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="form-body">
          <div className="form-group">
            <label>Project Title</label>
            <input
              type="text"
              placeholder="Enter project title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError("");
              }}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Write short description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button type="submit" className="submit-btn">
              {editingProject ? "Update Project" : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
