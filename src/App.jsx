import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProjectCard from "./components/ProjectCard";
import ProjectForm from "./components/ProjectForm";
import "./App.css";

function App() {
  const { selectedProject, showProjectForm } = useContext(AppContext);

  return (
    <div className="app-container">
      <Navbar />

      <div className="app-body">
        <Sidebar />

        <main className="main-content">
          {showProjectForm ? (
            <ProjectForm />
          ) : selectedProject ? (
            <ProjectCard />
          ) : (
            <div className="empty-state">
              <h2>Welcome </h2>
              <p>Select a project from sidebar or create a new one.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
