function CreateProjectModal({
  projectForm,
  setProjectForm,
  onSubmit,
  onClose,
}) {
  return (
    <div
      className="modalOverlay"
      onClick={onClose}
    >
      <div
        className="modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modalHeader">
          <div>
            <span className="eyebrow">
              NEW PROJECT
            </span>

            <h2>Create a project</h2>
          </div>

          <button
            type="button"
            className="closeButton"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <label>
            Project name

            <input
              type="text"
              required
              value={projectForm.name}
              onChange={(event) =>
                setProjectForm({
                  ...projectForm,
                  name: event.target.value,
                })
              }
              placeholder="e.g. Portfolio Website"
            />
          </label>

          <label>
            Description

            <textarea
              required
              value={projectForm.description}
              onChange={(event) =>
                setProjectForm({
                  ...projectForm,
                  description: event.target.value,
                })
              }
              placeholder="What is this project about?"
            />
          </label>

          <label>
            Status

            <select
              value={projectForm.status}
              onChange={(event) =>
                setProjectForm({
                  ...projectForm,
                  status: event.target.value,
                })
              }
            >
              <option value="In Progress">
                In Progress
              </option>

              <option value="Completed">
                Completed
              </option>
            </select>
          </label>

          <div className="formActions">
            <button
              type="button"
              className="secondaryButton"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primaryButton"
            >
              Create project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateProjectModal;