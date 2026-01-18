import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

export const generateBifurcation = async (projectId) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/bifurcation/${projectId}/generate`,
    { method: "POST", headers: headers() }
  );
  return res.json();
};

export const getBifurcation = async (projectId) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/bifurcation/${projectId}`,
    { headers: headers() }
  );
  return res.json();
};

export const lockBifurcation = async (projectId) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/bifurcation/${projectId}/lock`,
    { method: "POST", headers: headers() }
  );
  return res.json();
};
