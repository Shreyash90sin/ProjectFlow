import { useState } from "react";
import "./App.css";

import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import ProjectDetails from "./pages/ProjectDetails";

import { logoutUser } from "./api/api";
import Profile from "./pages/Profile";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("user") || "null"
      );
    } catch {
      return null;
    }
  });

  const [selectedProject, setSelectedProject] =
    useState(null);
    const [showProfile, setShowProfile] = useState(false);

  // =========================
  // LOGIN
  // =========================

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setToken(localStorage.getItem("token"));
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    logoutUser();

    setToken(null);
    setUser(null);
    setSelectedProject(null);
  };

  // =========================
  // AUTH
  // =========================

  if (!token) {
    return (
      <Auth
        onLogin={handleLogin}
      />
    );
  }

  // =========================
  // PROJECT DETAILS
  // =========================
if (showProfile) {
  return (
    <Profile
      user={user}
      onBack={() => setShowProfile(false)}
    />
  );
}
  if (selectedProject) {
    return (
      <ProjectDetails
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
        onProjectUpdated={(updatedProject) => {
          setSelectedProject(updatedProject);
        }}
      />
    );
  }

  // =========================
  // DASHBOARD
  // =========================

  return (
    <Dashboard
  user={user}
  onLogout={handleLogout}
  onOpenProject={(project) =>
    setSelectedProject(project)
  }
  onOpenProfile={() => setShowProfile(true)}
/>
  );
}

export default App;