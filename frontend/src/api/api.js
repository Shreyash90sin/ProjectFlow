const BASE_URL = "https://projectflow-backend-esw0.onrender.com/api";

// =========================
// AUTH HELPERS
// =========================

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};


// =========================
// REQUEST HELPER
// =========================

const request = async (url, options = {}) => {
  const token = getToken();

  const headers = {
    ...(options.body
      ? {
          "Content-Type": "application/json",
        }
      : {}),
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};


// =========================
// AUTH
// =========================

export const registerUser = async (userData) => {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

export const loginUser = async (userData) => {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};


// =========================
// PROJECTS
// =========================

export const getProjects = async () => {
  return request("/projects");
};

export const getProject = async (projectId) => {
  return request(`/projects/${projectId}`);
};

export const createProject = async (projectData) => {
  return request("/projects", {
    method: "POST",
    body: JSON.stringify(projectData),
  });
};

export const updateProject = async (projectId, projectData) => {
  return request(`/projects/${projectId}`, {
    method: "PUT",
    body: JSON.stringify(projectData),
  });
};

export const deleteProject = async (projectId) => {
  return request(`/projects/${projectId}`, {
    method: "DELETE",
  });
};


// =========================
// TASKS
// =========================

export const getTasks = async (projectId) => {
  return request(`/tasks/project/${projectId}`);
};

export const createTask = async (taskData) => {
  return request("/tasks", {
    method: "POST",
    body: JSON.stringify(taskData),
  });
};

export const updateTask = async (taskId, taskData) => {
  return request(`/tasks/${taskId}`, {
    method: "PUT",
    body: JSON.stringify(taskData),
  });
};

export const deleteTask = async (taskId) => {
  return request(`/tasks/${taskId}`, {
    method: "DELETE",
  });
};
// =========================
// ACCOUNT
// =========================

export const changePassword = async (
  currentPassword,
  newPassword
) => {
  return request("/auth/change-password", {
    method: "PUT",
    body: JSON.stringify({
      currentPassword,
      newPassword,
    }),
  });
};
// =========================
// PASSWORD RESET
// =========================

export const forgotPassword = async (email) => {
  return request("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
};

export const resetPassword = async (token, newPassword) => {
  return request("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({
      token,
      newPassword,
    }),
  });
};
// =========================
// PROJECT MEMBERS
// =========================

export const addProjectMember = async (projectId, email) => {
  return request(`/projects/${projectId}/members`, {
    method: "POST",
    body: JSON.stringify({
      email,
    }),
  });
};

export const removeProjectMember = async (projectId, userId) => {
  return request(
    `/projects/${projectId}/members/${userId}`,
    {
      method: "DELETE",
    }
  );
};