import { API_BASE_URL } from "/src/config/api.config.js";
import { getToken } from "/src/utils/token.utils.js";

/* =========================
   COMMON HEADERS
========================= */
const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

/* =========================
   SAFE RESPONSE HANDLER (PRODUCTION GRADE)
========================= */
const handleResponse = async (res) => {
  // 204 No Content
  if (res.status === 204) return null;

  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const message =
      data?.message ||
      data?.error ||
      "Something went wrong";
    throw new Error(message);
  }

  return data;
};

/* =========================
   ADMIN DASHBOARD
========================= */
export const getAdminDashboardStats = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/dashboard/stats`, {
    headers: headers()
  });

  return handleResponse(res);
};

/* =========================
   ADMIN PROFILE
========================= */
export const getAdminProfile = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/profile`, {
    headers: headers()
  });

  return handleResponse(res);
};

/* =========================
   PROJECTS
========================= */
export const getProjectsPaginated = async (page = 1, limit = 10) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/projects?page=${page}&limit=${limit}`,
    { headers: headers() }
  );

  return handleResponse(res);
};

export const getProjects = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/projects`, {
    headers: headers()
  });

  return handleResponse(res);
};

export const getProjectById = async (id) => {
  const res = await fetch(`${API_BASE_URL}/admin/projects/${id}`, {
    headers: headers()
  });

  return handleResponse(res);
};

export const createProject = async (data) => {
  const res = await fetch(`${API_BASE_URL}/admin/projects`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data)
  });

  return handleResponse(res);
};

export const updateProject = async (id, data) => {
  const res = await fetch(`${API_BASE_URL}/admin/projects/${id}`, {
    method: "PUT",
    headers: headers(),
    body: JSON.stringify(data)
  });

  return handleResponse(res);
};

export const deleteProject = async (id) => {
  const res = await fetch(`${API_BASE_URL}/admin/projects/${id}`, {
    method: "DELETE",
    headers: headers()
  });

  return handleResponse(res);
};

/* =========================
   PROJECT FIELDS
========================= */
export const getProjectFields = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/projects/fields`, {
    headers: headers()
  });

  return handleResponse(res);
};

export const createProjectField = async (data) => {
  const res = await fetch(`${API_BASE_URL}/admin/projects/fields`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data)
  });

  return handleResponse(res);
};
