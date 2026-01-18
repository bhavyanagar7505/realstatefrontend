import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

export const getSettlementSummary = async (projectId) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/settlements/${projectId}`,
    { headers: headers() }
  );
  return res.json();
};

export const addSettlement = async (projectId, data) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/settlements/${projectId}`,
    {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(data)
    }
  );
  return res.json();
};
