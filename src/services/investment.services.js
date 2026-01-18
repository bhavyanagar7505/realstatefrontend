import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

/* ================= ADD INVESTMENT ================= */
export const addInvestment = async (data) => {
  const res = await fetch(`${API_BASE_URL}/admin/investments`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data)
  });
  return res.json();
};

/* ================= GET BY PROJECT ================= */
export const getInvestmentsByProject = async (projectId) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/investments/project/${projectId}`,
    { headers: headers() }
  );
  return res.json();
};

/* ================= LOCK ================= */
export const lockProjectInvestments = async (projectId) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/investments/project/${projectId}/lock`,
    {
      method: "POST",
      headers: headers()
    }
  );
  return res.json();
};
