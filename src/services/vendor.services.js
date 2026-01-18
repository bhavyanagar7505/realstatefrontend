import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

/* ================= CREATE ================= */
export const createVendor = async (data) => {
  const res = await fetch(`${API_BASE_URL}/admin/vendors`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data)
  });
  return res.json();
};

/* ================= LIST ================= */
export const getVendors = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/vendors`, {
    headers: headers()
  });
  return res.json();
};
