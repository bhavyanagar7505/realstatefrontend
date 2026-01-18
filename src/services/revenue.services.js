import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

export const sellUnit = async (data) => {
  const res = await fetch(`${API_BASE_URL}/admin/revenue/sell-unit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(data)
  });

  const text = await res.text();
  if (!res.ok) throw new Error(text);
  return JSON.parse(text);
};
