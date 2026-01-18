import { API_BASE_URL } from "/src/config/api.config";
import { getToken } from "/src/utils/token.utils";

/* ================= HEADERS ================= */
const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

/* ================= UNIT TYPES ================= */

export const getUnitTypes = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/units/types`, {
    headers: headers()
  });

  const text = await res.text();

  if (!res.ok) {
    throw new Error(text || "Failed to load unit types");
  }

  return JSON.parse(text);
};

export const createUnitType = async (name) => {
  const res = await fetch(`${API_BASE_URL}/admin/units/types`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ name })
  });

  const text = await res.text();

  if (!res.ok) {
    throw new Error(text || "Failed to create unit type");
  }

  return JSON.parse(text);
};

/* ================= UNITS ================= */

/**
 * ✅ Correct backend route
 * GET /admin/units/:projectId
 */
export const getUnitsByProject = async (projectId) => {
  if (!projectId) {
    throw new Error("Project ID is required");
  }

  const res = await fetch(
    `${API_BASE_URL}/admin/units/${projectId}`,
    { headers: headers() }
  );

  const text = await res.text();

  if (!res.ok) {
    throw new Error(text || "Failed to load units");
  }

  return JSON.parse(text);
};

export const createUnit = async (data) => {
  const res = await fetch(`${API_BASE_URL}/admin/units`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data)
  });

  const text = await res.text();

  if (!res.ok) {
    throw new Error(text || "Failed to create unit");
  }

  return JSON.parse(text);
};

export const updateUnit = async (id, data) => {
  const res = await fetch(`${API_BASE_URL}/admin/units/${id}`, {
    method: "PUT",
    headers: headers(),
    body: JSON.stringify(data)
  });

  const text = await res.text();

  if (!res.ok) {
    throw new Error(text || "Failed to update unit");
  }

  return JSON.parse(text);
};
