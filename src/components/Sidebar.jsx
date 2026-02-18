import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import "./Sidebar.css";

const Sidebar = () => {
    const {
        projects,
        setProjects,
        selectedProject,
        setSelectedProject,
        setShowProjectForm,
        setEditingProject,
        tasks,
        setTasks,
        activeUser,
    } = useContext(AppContext);


    const userProjects = projects.filter(
        (project) => project.createdBy === activeUser.id
    );


    useEffect(() => {
        if (
            selectedProject &&
            selectedProject.createdBy !== activeUser.id
        ) {
            setSelectedProject(null);
        }
    }, [activeUser]);



    const handleCreate = () => {
        setSelectedProject(null);
        setEditingProject(null);
        setShowProjectForm(true);
    };

    const handleSelectProject = (project) => {
        setSelectedProject(project);
        setShowProjectForm(false);
        setEditingProject(null);
    };

    const handleEdit = (e, project) => {
        e.stopPropagation();
        setEditingProject(project);
        setShowProjectForm(true);
    };

    const handleDelete = (e, projectId) => {
        e.stopPropagation();

        const confirmDelete = window.confirm(
            "Delete this project?"
        );
        if (!confirmDelete) return;

        // Remove project
        const updatedProjects = projects.filter(
            (p) => p.id !== projectId
        );
        setProjects(updatedProjects);

        // Remove related tasks
        const updatedTasks = tasks.filter(
            (t) => t.projectId !== projectId
        );
        setTasks(updatedTasks);

        setSelectedProject(null);
    };

    const formatProjectName = (name) => {
        if (!name) return "";
        const words = name.split(" ");
        let limitedByWords = words.slice(0, 2).join(" ");

        if (limitedByWords.length > 20) {
            limitedByWords = limitedByWords.slice(0, 50);
        }


        if (name.length > limitedByWords.length) {
            return limitedByWords + "...";
        }

        return limitedByWords;
    };


    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h3>Projects</h3>
                <button className="create-btn" onClick={handleCreate}>
                    + New
                </button>
            </div>

            <div className="project-list">
                {userProjects.length === 0 ? (
                    <p className="empty-text">No projects yet</p>
                ) : (
                    userProjects.map((project) => (
                        <div
                            key={project.id}
                            className={`project-item ${selectedProject?.id === project.id
                                    ? "active"
                                    : ""
                                }`}
                            onClick={() => handleSelectProject(project)}
                        >
                            <div className="project-info">
                               
                                <span  className="project-name" title={project.title}>
                                    {formatProjectName(project.title)}
                                </span>

                                <span className="project-date">
                                    {new Date(
                                        project.createdAt
                                    ).toLocaleDateString()}
                                </span>
                            </div>

                            <div className="project-actions">
                                <button
                                    className="edit-btn"
                                    onClick={(e) =>
                                        handleEdit(e, project)
                                    }
                                >
                                    ✏
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={(e) =>
                                        handleDelete(e, project.id)
                                    }
                                >
                                    🗑
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
