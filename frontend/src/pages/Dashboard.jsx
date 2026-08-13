import { useEffect, useState } from "react";

import { getProjects, createProject } from "../api/api";

import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import CreateProjectModal from "../components/CreateProjectModal";

function Dashboard({
  user,
  onLogout,
  onOpenProject,
  onOpenProfile,
}) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showProjectForm, setShowProjectForm] =
    useState(false);

  const [showUserMenu, setShowUserMenu] =
    useState(false);

  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    status: "In Progress",
  });

  // =========================
  // GET PROJECTS
  // =========================

  const fetchProjects = async () => {
    try {
      setLoading(true);

      const data = await getProjects();

const sortedProjects = [...data].sort((a, b) => {
  if (a.pinned && !b.pinned) return -1;
  if (!a.pinned && b.pinned) return 1;

  return new Date(b.createdAt) - new Date(a.createdAt);
});

setProjects(sortedProjects);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // CREATE PROJECT
  // =========================

  const handleCreateProject = async (event) => {
    event.preventDefault();

    try {
      await createProject(projectForm);

      setProjectForm({
        name: "",
        description: "",
        status: "In Progress",
      });

      setShowProjectForm(false);

      await fetchProjects();
    } catch (error) {
      console.error(error);
      alert("Could not create project");
    }
  };

  // =========================
  // INITIAL LOAD
  // =========================

  useEffect(() => {
    fetchProjects();
  }, []);

  // =========================
  // STATS
  // =========================

  const totalProjects = projects.length;

  const completedProjects = projects.filter(
    (project) =>
      project.status === "Completed",
  ).length;

  const activeProjects = projects.filter(
    (project) =>
      project.status === "In Progress",
  ).length;

  // =========================
  // UI
  // =========================

  return (
    <div className="app">

      {/* =========================
          NAVBAR
      ========================= */}

      <header className="navbar">

        <div className="logo">
          Project<span>Flow</span>
        </div>

        <div className="navbarActions">

          {/* NEW PROJECT */}

          <button
            className="primaryButton"
            onClick={() =>
              setShowProjectForm(true)
            }
          >
            + New Project
          </button>

          {/* USER MENU */}

          <div className="userMenu">

            <button
              className="userProfileButton"
              onClick={() =>
                setShowUserMenu(
                  !showUserMenu
                )
              }
            >

              <div className="userAvatar">
                {user?.name
                  ?.charAt(0)
                  ?.toUpperCase() || "U"}
              </div>

              <div className="userDetails">
                <strong>
                  {user?.name || "User"}
                </strong>

                <span>
                  Account
                </span>
              </div>

              <span className="profileArrow">
                {showUserMenu ? "↑" : "↓"}
              </span>

            </button>


            {/* DROPDOWN */}

            {showUserMenu && (
              <div className="userDropdown">

                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenProfile();
                  }}
                >
                  <span>👤</span>
                  Profile
                </button>

                <button
                  className="dropdownLogout"
                  onClick={() => {
                    setShowUserMenu(false);
                    onLogout();
                  }}
                >
                  <span>↪</span>
                  Log out
                </button>

              </div>
            )}

          </div>

        </div>

      </header>


      <main className="dashboard">

        {/* =========================
            HERO
        ========================= */}

        <section className="hero">

          <div className="heroText">

            <span className="eyebrow">
              YOUR WORKSPACE
            </span>

            <h1>
              Manage projects.
              <br />
              <span>
                Build something great.
              </span>
            </h1>

            <p>
              Organize your work, track
              progress, and keep everything
              moving forward.
            </p>

          </div>


          <div className="heroShape">

            <div />
            <div />
            <div />

          </div>

        </section>


        {/* =========================
            STATS
        ========================= */}

        <section className="stats">

          <StatCard
            icon="◈"
            title="Total projects"
            value={totalProjects}
            description="Across your workspace"
            variant="purple"
          />

          <StatCard
            icon="↗"
            title="In progress"
            value={activeProjects}
            description="Currently active"
            variant="blue"
          />

          <StatCard
            icon="✓"
            title="Completed"
            value={completedProjects}
            description="Successfully finished"
            variant="green"
          />

        </section>


        {/* =========================
            PROJECTS
        ========================= */}

        <section className="projectsSection">

          <div className="sectionHeader">

            <div>

              <span className="eyebrow">
                WORKSPACE
              </span>

              <h2>
                Your projects
              </h2>

              <p>
                Everything you're currently
                working on.
              </p>

            </div>


            <span className="count">

              {totalProjects}{" "}

              {totalProjects === 1
                ? "project"
                : "projects"}

            </span>

          </div>


          {/* =========================
              LOADING
          ========================= */}

          {loading ? (

            <div className="stateBox">

              <div className="loader" />

              <p>
                Loading projects...
              </p>

            </div>

          ) : projects.length === 0 ? (

            /* =========================
               EMPTY STATE
            ========================= */

            <div className="stateBox">

              <div className="emptyIcon">
                ◇
              </div>

              <h3>
                No projects yet
              </h3>

              <p>
                Create your first project
                to get started.
              </p>

              <button
                className="primaryButton"
                onClick={() =>
                  setShowProjectForm(true)
                }
              >
                + Create project
              </button>

            </div>

          ) : (

            /* =========================
               PROJECT LIST
            ========================= */

            <div className="projectGrid">

              {projects.map(
                (project, index) => (

                  <ProjectCard
                    key={project._id}
                    project={project}
                    index={index}
                    onOpenProject={
                      onOpenProject
                    }
                  />

                )
              )}

            </div>

          )}

        </section>

      </main>


      {/* =========================
          FOOTER
      ========================= */}

      <footer>

        <strong>
          Project<span>Flow</span>
        </strong>

        <span>
          Project management made simple.
        </span>

      </footer>


      {/* =========================
          CREATE PROJECT MODAL
      ========================= */}

      {showProjectForm && (

        <CreateProjectModal
          projectForm={projectForm}
          setProjectForm={setProjectForm}
          onSubmit={handleCreateProject}
          onClose={() =>
            setShowProjectForm(false)
          }
        />

      )}

    </div>
  );
}

export default Dashboard;