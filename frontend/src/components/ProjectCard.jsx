function ProjectCard({ project, index, onOpenProject }) {
  const isCompleted = project.status === "Completed";
  const priority = project.priority || "Medium";

  return (
    <article
      className={`projectCard ${
        project.pinned ? "pinnedProject" : ""
      }`}
      style={{
        animationDelay: `${index * 80}ms`,
      }}
    >
      <div className="projectTop">
        <div className="projectIcon">
          {project.name?.charAt(0)?.toUpperCase() || "P"}
        </div>

        <div className="projectCardActions">
          {project.pinned && (
            <span
              className="projectPin"
              title="Pinned project"
              aria-label="Pinned project"
            >
              ★
            </span>
          )}

          <span
            className={`projectPriorityBadge ${priority.toLowerCase()}`}
          >
            {priority}
          </span>

          <span
            className={`status ${
              isCompleted ? "completed" : "progress"
            }`}
          >
            <span className="dot" />
            {project.status}
          </span>
        </div>
      </div>

      <div className="projectBody">
        <h3>{project.name}</h3>

        <p>
          {project.description ||
            "No description provided."}
        </p>
      </div>

      <div className="projectFooter">
        <span>
          Created{" "}
          {new Date(
            project.createdAt
          ).toLocaleDateString()}
        </span>

        <button
          className="viewButton"
          onClick={() => onOpenProject(project)}
        >
          View project
          <span>→</span>
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;