import { useEffect, useState } from "react";

import {
  getTasks,
  createTask,
  updateTask as updateTaskApi,
  deleteTask as deleteTaskApi,
  updateProject,
  deleteProject as deleteProjectApi,
  getUser,
  addProjectMember,
  removeProjectMember,
} from "../api/api";

function ProjectDetails({ project, onBack, onProjectUpdated }) {
  const [tasks, setTasks] = useState([]);

  const [tasksLoading, setTasksLoading] = useState(true);
  const [creatingTask, setCreatingTask] = useState(false);

  const [showTaskForm, setShowTaskForm] = useState(false);

  // =========================
  // MEMBERS
  // =========================

  const [memberEmail, setMemberEmail] = useState("");
  const [addingMember, setAddingMember] = useState(false);

  const currentUser = getUser();

  const ownerId =
    typeof project.user === "object"
      ? project.user?._id
      : project.user;

  const isOwner =
    currentUser?.id?.toString() === ownerId?.toString();

  const members = project.members || [];

  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Todo",
  });

  // =========================
  // GET TASKS
  // =========================

  const fetchTasks = async () => {
    try {
      setTasksLoading(true);

      const data = await getTasks(project._id);

      setTasks(data);

      return data;
    } catch (error) {
      console.error(error);
      return [];
    } finally {
      setTasksLoading(false);
    }
  };

  // =========================
  // INITIAL LOAD
  // =========================

  useEffect(() => {
    fetchTasks();
  }, [project._id]);

  // =========================
  // ADD MEMBER
  // =========================

  const handleAddMember = async (event) => {
    event.preventDefault();

    if (!memberEmail.trim()) {
      return;
    }

    try {
      setAddingMember(true);

      const data = await addProjectMember(
        project._id,
        memberEmail.trim()
      );

      setMemberEmail("");

      onProjectUpdated(data.project);

      alert("Member added successfully");
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setAddingMember(false);
    }
  };

  // =========================
  // REMOVE MEMBER
  // =========================

  const handleRemoveMember = async (userId) => {
    if (!window.confirm("Remove this member from the project?")) {
      return;
    }

    try {
      await removeProjectMember(
        project._id,
        userId
      );

      const updatedMembers = members.filter(
        (member) =>
          member._id.toString() !== userId.toString()
      );

      onProjectUpdated({
        ...project,
        members: updatedMembers,
      });
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // =========================
  // CREATE TASK
  // =========================

  const handleCreateTask = async (event) => {
    event.preventDefault();

    try {
      setCreatingTask(true);

      await createTask({
        project: project._id,
        title: taskForm.title.trim(),
        description: taskForm.description.trim(),
        priority: taskForm.priority,
        status: taskForm.status,
      });

      setTaskForm({
        title: "",
        description: "",
        priority: "Medium",
        status: "Todo",
      });

      setShowTaskForm(false);

      await fetchTasks();
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setCreatingTask(false);
    }
  };

  // =========================
  // UPDATE PROJECT STATUS
  // =========================

  const syncProjectStatus = async (projectTasks) => {
    let newStatus = "In Progress";

    if (
      projectTasks.length > 0 &&
      projectTasks.every(
        (task) => task.status === "Completed"
      )
    ) {
      newStatus = "Completed";
    }

    try {
      const updatedProject = await updateProject(
        project._id,
        {
          status: newStatus,
        }
      );

      onProjectUpdated(updatedProject);
    } catch (error) {
      console.error(error);
      alert("Failed to update project status");
    }
  };

  // =========================
  // UPDATE TASK
  // =========================

  const handleUpdateTask = async (
    taskId,
    status
  ) => {
    try {
      await updateTaskApi(taskId, {
        status,
      });

      const updatedTasks = await fetchTasks();

      await syncProjectStatus(updatedTasks);
    } catch (error) {
      console.error(error);
      alert("Could not update task");
    }
  };

  // =========================
  // DELETE TASK
  // =========================

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("Delete this task?")) {
      return;
    }

    try {
      await deleteTaskApi(taskId);

      await fetchTasks();
    } catch (error) {
      console.error(error);
      alert("Could not delete task");
    }
  };

  // =========================
  // UPDATE PROJECT PRIORITY / PIN
  // =========================

  const handleProjectUpdate = async (changes) => {
    try {
      const updatedProject = await updateProject(
        project._id,
        changes
      );

      onProjectUpdated(updatedProject);
    } catch (error) {
      console.error(error);
      alert("Could not update project");
    }
  };

  // =========================
  // DELETE PROJECT
  // =========================

  const handleDeleteProject = async () => {
    if (!window.confirm("Delete this project?")) {
      return;
    }

    try {
      await deleteProjectApi(project._id);

      onBack();
    } catch (error) {
      console.error(error);
      alert("Could not delete project");
    }
  };

  // =========================
  // TASK PROGRESS
  // =========================

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks / tasks.length) * 100
        );

  // =========================
  // UI
  // =========================

  return (
    <div className="app">

      {/* NAVBAR */}

      <header className="navbar">

        <div className="logo">
          Project<span>Flow</span>
        </div>

        <button
          className="secondaryButton"
          onClick={onBack}
        >
          ← Back
        </button>

      </header>


      <main className="detailsPage">

        {/* BREADCRUMB */}

        <div className="breadcrumb">
          Projects / {project.name}
        </div>


        {/* PROJECT HEADER */}

        <div className="detailsHero">

          <div>

            <span className="eyebrow">
              PROJECT DETAILS
            </span>

            <h1>
              {project.name}
            </h1>

            <p>
              {project.description}
            </p>

          </div>

        <div className="projectHeaderActions">

  <select
    className={`projectPriority ${
      project.priority?.toLowerCase()
    }`}
    value={project.priority || "Medium"}
    onChange={(event) =>
      handleProjectUpdate({
        priority: event.target.value,
      })
    }
  >
    <option value="Low">Low Priority</option>
    <option value="Medium">Medium Priority</option>
    <option value="High">High Priority</option>
  </select>

  <button
    type="button"
    className={`pinButton ${
      project.pinned ? "pinned" : ""
    }`}
    onClick={() =>
      handleProjectUpdate({
        pinned: !project.pinned,
      })
    }
    title={
      project.pinned
        ? "Unpin project"
        : "Pin project"
    }
    aria-label={
      project.pinned
        ? "Unpin project"
        : "Pin project"
    }
  >
    {project.pinned ? "★" : "☆"}
  </button>

  <span
    className={`status ${
      project.status === "Completed"
        ? "completed"
        : "progress"
    }`}
  >
    <span className="dot" />
    {project.status}
  </span>

</div>

        </div>


        {/* PROJECT MEMBERS */}

        <section className="detailsCard membersCard">

          <div className="sectionHeader">

            <div>

              <span className="eyebrow">
                COLLABORATION
              </span>

              <h2>
                Project members
              </h2>

              <p>
                People working on this project.
              </p>

            </div>

            <span className="count">
              {members.length + 1}{" "}
              {members.length + 1 === 1
                ? "person"
                : "people"}
            </span>

          </div>


          {/* OWNER */}

          <div className="memberList">

            <div className="memberItem">

              <div className="memberAvatar">
                {(
                  typeof project.user === "object"
                    ? project.user?.name
                    : "O"
                )
                  ?.charAt(0)
                  ?.toUpperCase() || "O"}
              </div>

              <div className="memberInfo">

                <strong>
                  {typeof project.user === "object"
                    ? project.user?.name
                    : "Project owner"}
                </strong>

                <span>
                  {typeof project.user === "object"
                    ? project.user?.email
                    : ""}
                </span>

              </div>

              <span className="memberRole">
                Owner
              </span>

            </div>


            {/* MEMBERS */}

            {members.map((member) => (

              <div
                className="memberItem"
                key={member._id}
              >

                <div className="memberAvatar">
                  {member.name
                    ?.charAt(0)
                    ?.toUpperCase() || "U"}
                </div>

                <div className="memberInfo">

                  <strong>
                    {member.name}
                  </strong>

                  <span>
                    {member.email}
                  </span>

                </div>

                <div className="memberActions">

                  <span className="memberRole">
                    Member
                  </span>

                  {isOwner && (
                    <button
                      className="taskDelete"
                      onClick={() =>
                        handleRemoveMember(
                          member._id
                        )
                      }
                    >
                      Remove
                    </button>
                  )}

                </div>

              </div>

            ))}

          </div>


          {/* ADD MEMBER */}

          {isOwner && (

            <form
              className="memberAddForm"
              onSubmit={handleAddMember}
            >

              <input
                type="email"
                placeholder="Enter member email"
                value={memberEmail}
                onChange={(event) =>
                  setMemberEmail(
                    event.target.value
                  )
                }
                required
              />

              <button
                type="submit"
                className="primaryButton"
                disabled={addingMember}
              >
                {addingMember
                  ? "Adding..."
                  : "+ Add member"}
              </button>

            </form>

          )}

        </section>


        {/* PROGRESS */}

        <div className="progressCard">

          <div className="progressHeader">

            <div>

              <span className="eyebrow">
                PROJECT PROGRESS
              </span>

              <h2>
                {progress}% complete
              </h2>

            </div>

            <strong>
              {completedTasks}/{tasks.length} tasks
            </strong>

          </div>

          <div className="progressTrack">

            <div
              className="progressBar"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>


        {/* TASK SECTION */}

        <section className="tasksSection">

          <div className="sectionHeader">

            <div>

              <span className="eyebrow">
                PROJECT WORK
              </span>

              <h2>
                Tasks
              </h2>

              <p>
                Manage everything that needs to be
                done.
              </p>

            </div>

            <button
              className="primaryButton"
              onClick={() =>
                setShowTaskForm(true)
              }
            >
              + Add Task
            </button>

          </div>


          {/* TASK LOADING */}

          {tasksLoading ? (

            <div className="stateBox">

              <div className="loader" />

              <p>
                Loading tasks...
              </p>

            </div>

          ) : tasks.length === 0 ? (

            /* EMPTY TASK STATE */

            <div className="stateBox">

              <div className="emptyIcon">
                ✓
              </div>

              <h3>
                No tasks yet
              </h3>

              <p>
                Add tasks to start tracking this
                project.
              </p>

              <button
                className="primaryButton"
                onClick={() =>
                  setShowTaskForm(true)
                }
              >
                + Create first task
              </button>

            </div>

          ) : (

            /* TASK LIST */

            <div className="taskList">

              {tasks.map((task) => (

                <div
                  className="taskCard"
                  key={task._id}
                >

                  <div className="taskMain">

                    <div className="taskIcon">
                      {task.status === "Completed"
                        ? "✓"
                        : "○"}
                    </div>

                    <div>

                      <h3>
                        {task.title}
                      </h3>

                      <p>
                        {task.description ||
                          "No description provided."}
                      </p>

                      <div className="taskMeta">

                        <span
                          className={`priority ${
                            task.priority.toLowerCase()
                          }`}
                        >
                          {task.priority}
                        </span>

                        <span>
                          Created{" "}
                          {new Date(
                            task.createdAt
                          ).toLocaleDateString()}
                        </span>

                      </div>

                    </div>

                  </div>


                  <div className="taskActions">

                    <select
                      value={task.status}
                      onChange={(event) =>
                        handleUpdateTask(
                          task._id,
                          event.target.value
                        )
                      }
                    >

                      <option value="Todo">
                        Todo
                      </option>

                      <option value="In Progress">
                        In Progress
                      </option>

                      <option value="Completed">
                        Completed
                      </option>

                    </select>

                    <button
                      className="taskDelete"
                      onClick={() =>
                        handleDeleteTask(
                          task._id
                        )
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>


        {/* PROJECT INFORMATION */}

        <div className="detailsGrid">

          <div className="detailsCard">

            <span className="eyebrow">
              INFORMATION
            </span>

            <h2>
              Project overview
            </h2>

            <div className="infoGrid">

              <div>

                <span>
                  Created
                </span>

                <strong>
                  {new Date(
                    project.createdAt
                  ).toLocaleDateString()}
                </strong>

              </div>

              <div>

                <span>
                  Last updated
                </span>

                <strong>
                  {new Date(
                    project.updatedAt
                  ).toLocaleDateString()}
                </strong>

              </div>

            </div>

          </div>


          <div className="detailsCard statusCard">

            <div className="largeIcon">
              ✓
            </div>

            <span className="eyebrow">
              CURRENT STATUS
            </span>

            <h2>
              {project.status}
            </h2>

            <p>
              This project is currently marked as{" "}
              <strong>
                {project.status}
              </strong>
              .
            </p>

            <div className="statusBox">

              <span className="dot" />

              {project.status}

            </div>

          </div>

        </div>


        {/* DELETE PROJECT */}

        {isOwner && (

          <div className="dangerZone">

            <div>

              <strong>
                Delete project
              </strong>

              <p>
                Permanently remove this project from
                your workspace.
              </p>

            </div>

            <button
              className="deleteButton"
              onClick={handleDeleteProject}
            >
              Delete
            </button>

          </div>

        )}

      </main>


      {/* ADD TASK MODAL */}

      {showTaskForm && (

        <div
          className="modalOverlay"
          onClick={() => {
            if (!creatingTask) {
              setShowTaskForm(false);
            }
          }}
        >

          <div
            className="modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="modalHeader">

              <div>

                <span className="eyebrow">
                  NEW TASK
                </span>

                <h2>
                  Create a task
                </h2>

              </div>

              <button
                type="button"
                className="closeButton"
                disabled={creatingTask}
                onClick={() =>
                  setShowTaskForm(false)
                }
              >
                ×
              </button>

            </div>


            <form onSubmit={handleCreateTask}>

              <label>

                Task title

                <input
                  type="text"
                  required
                  value={taskForm.title}
                  onChange={(event) =>
                    setTaskForm({
                      ...taskForm,
                      title: event.target.value,
                    })
                  }
                  placeholder="e.g. Build authentication"
                />

              </label>


              <label>

                Description

                <textarea
                  value={taskForm.description}
                  onChange={(event) =>
                    setTaskForm({
                      ...taskForm,
                      description:
                        event.target.value,
                    })
                  }
                  placeholder="Describe what needs to be done..."
                />

              </label>


              <div className="taskFormGrid">

                <label>

                  Priority

                  <select
                    value={taskForm.priority}
                    onChange={(event) =>
                      setTaskForm({
                        ...taskForm,
                        priority:
                          event.target.value,
                      })
                    }
                  >

                    <option value="Low">
                      Low
                    </option>

                    <option value="Medium">
                      Medium
                    </option>

                    <option value="High">
                      High
                    </option>

                  </select>

                </label>


                <label>

                  Status

                  <select
                    value={taskForm.status}
                    onChange={(event) =>
                      setTaskForm({
                        ...taskForm,
                        status:
                          event.target.value,
                      })
                    }
                  >

                    <option value="Todo">
                      Todo
                    </option>

                    <option value="In Progress">
                      In Progress
                    </option>

                    <option value="Completed">
                      Completed
                    </option>

                  </select>

                </label>

              </div>


              <div className="formActions">

                <button
                  type="button"
                  className="secondaryButton"
                  disabled={creatingTask}
                  onClick={() =>
                    setShowTaskForm(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primaryButton"
                  disabled={creatingTask}
                >
                  {creatingTask
                    ? "Creating..."
                    : "Create task"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default ProjectDetails;