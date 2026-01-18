import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`
});

/* CREATE BILL */
export const createBill = async (data) => {
  const res = await fetch(`${API_BASE_URL}/admin/billing`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data)
  });
  return res.json();
};

/* GET BY PROJECT */
export const getBillsByProject = async (projectId) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/billing/project/${projectId}`,
    { headers: headers() }
  );
  return res.json();
};

/* UPDATE STATUS */
export const updateBillStatus = async (billId, status) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/billing/${billId}/status`,
    {
      method: "PATCH",
      headers: headers(),
      body: JSON.stringify({ status })
    }
  );
  return res.json();
};
export const payBill = async (billId, data) => {
  const res = await fetch(
    `${API_BASE_URL}/admin/billing/${billId}/pay`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    }
  );

  const text = await res.text();
  if (!res.ok) throw new Error(text);
  return JSON.parse(text);
};
