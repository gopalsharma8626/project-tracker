import { createContext, useState, useEffect, useMemo } from "react";
import { defaultUsers } from "../data/defaultData";
import { getData, setData } from "../utils/storage";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  // ---------------- USERS ----------------
  const [users] = useState(defaultUsers);
  const [activeUser, setActiveUser] = useState(defaultUsers[0]);

  // ---------------- STORAGE DATA ----------------
  const [projects, setProjects] = useState(() => getData("projects") || []);
  const [tasks, setTasks] = useState(() => getData("tasks") || []);

  // ---------------- UI STATES ----------------
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [editingProject, setEditingProject] = useState(null);

  // ---------------- SAVE TO LOCAL STORAGE ----------------
  useEffect(() => {
    setData("projects", projects);
  }, [projects]);

  useEffect(() => {
    setData("tasks", tasks);
  }, [tasks]);

  // ---------------- FILTER PROJECTS BY ACTIVE USER ----------------
  const userProjects = useMemo(() => {
    return projects.filter(
      (project) => String(project.createdBy) === String(activeUser.id)
    );
  }, [projects, activeUser]);

  // ---------------- RESET WHEN USER CHANGES ----------------
  useEffect(() => {
    setSelectedProject(null);
    setEditingProject(null);
    setShowProjectForm(false);
  }, [activeUser]);

  // ---------------- AUTO FIX SELECTED PROJECT ----------------
  // If selected project doesn't belong to active user → reset it
  useEffect(() => {
    if (
      selectedProject &&
      String(selectedProject.createdBy) !== String(activeUser.id)
    ) {
      setSelectedProject(null);
    }
  }, [activeUser, selectedProject]);

  return (
    <AppContext.Provider
      value={{
        users,
        activeUser,
        setActiveUser,

        projects,
        setProjects,
        userProjects, // 🔥 use this everywhere instead of projects

        tasks,
        setTasks,

        selectedProject,
        setSelectedProject,

        showProjectForm,
        setShowProjectForm,

        editingProject,
        setEditingProject,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
