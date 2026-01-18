import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

/* ================= ITEMS ================= */
export const getInventoryItems = async () => {
  const res = await fetch(
    `${API_BASE_URL}/admin/inventory/items`,
    { headers: headers() }
  );
  return res.json();
};

export const createInventoryItem = async (data) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/inventory/items`,
    {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(data)
    }
  );
  return res.json();
};

/* ================= USAGE ================= */
export const addInventoryUsage = async (data) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/inventory/usage`,
    {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(data)
    }
  );
  return res.json();
};

export const getProjectInventory = async (projectId) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/inventory/project/${projectId}`,
    { headers: headers() }
  );
  return res.json();
};
