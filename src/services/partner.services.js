import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

/* ================= HEADERS ================= */
const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

/* ================= GET PARTNERS ================= */
export const getPartners = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/partners`, {
    headers: headers()
  });
  return res.json();
};

/* ================= CREATE PARTNER ================= */
export const createPartner = async (data) => {
  const res = await fetch(`${API_BASE_URL}/admin/partners`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data)
  });
  return res.json();
};

/* ================= UPDATE PARTNER ================= */
export const updatePartner = async (id, data) => {
  const res = await fetch(`${API_BASE_URL}/admin/partners/${id}`, {
    method: "PUT",
    headers: headers(),
    body: JSON.stringify(data)
  });
  return res.json();
};

/* ================= UPDATE STATUS ================= */
export const updatePartnerStatus = async (id, status) => {
  const res = await fetch(`${API_BASE_URL}/admin/partners/${id}/status`, {
    method: "PATCH",
    headers: headers(),
    body: JSON.stringify({ status })
  });
  return res.json();
};

/* ================= ASSIGN TO PROJECT ================= */
export const assignPartnerToProject = async (partnerId, data) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/partners/${partnerId}/projects`,
    {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(data)
    }
  );
  return res.json();
};
