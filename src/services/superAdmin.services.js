import { API_BASE_URL } from "../config/api.config";
import { getToken } from "../utils/token.utils";

const authHeader = () => ({
  Authorization: `Bearer ${getToken()}`
});

/* =========================
   SUPER ADMIN PROFILE
========================= */
export const getSuperAdminProfile = async () => {
  const res = await fetch(`${API_BASE_URL}/super-admin/profile`, {
    headers: authHeader()
  });

  if (!res.ok) throw await res.json();
  return res.json();
};

/* =========================
   DASHBOARD
========================= */
export const getDashboardStats = async () => {
  const res = await fetch(`${API_BASE_URL}/super-admin/dashboard/stats`, {
    headers: authHeader()
  });

  if (!res.ok) throw await res.json();
  return res.json();
};

/* =========================
   ADMINS (DASHBOARD PREVIEW)
========================= */
export const getAdmins = async () => {
  const res = await fetch(`${API_BASE_URL}/super-admin/admins`, {
    headers: authHeader()
  });

  if (!res.ok) throw await res.json();
  return res.json();
};

/* =========================
   ADMINS (PAGINATED)
========================= */
export const getAdminsPaginated = async (page = 1, limit = 10) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/admins/all?page=${page}&limit=${limit}`,
    { headers: authHeader() }
  );

  if (!res.ok) throw await res.json();
  return res.json();
};

export const createAdmin = async (data) => {
  const res = await fetch(`${API_BASE_URL}/super-admin/admins`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader()
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) throw await res.json();
  return res.json();
};

/* =========================
   ROLES
========================= */
export const getActiveRoles = async () => {
  const res = await fetch(`${API_BASE_URL}/super-admin/roles/active`, {
    headers: authHeader()
  });

  if (!res.ok) throw await res.json();
  return res.json();
};

export const getRolesPaginated = async (page = 1, limit = 10) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/roles/all?page=${page}&limit=${limit}`,
    { headers: authHeader() }
  );

  if (!res.ok) throw await res.json();
  return res.json();
};

export const createRole = async (data) => {
  const res = await fetch(`${API_BASE_URL}/super-admin/roles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader()
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) throw await res.json();
  return res.json();
};

export const updateAdmin = async (id, data) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/admins/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    }
  );

  return res.json();
};

export const deleteAdmin = async (id) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/admins/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  return res.json();
};

export const updateAdminStatus = async (id, status) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/admins/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ status })
    }
  );

  return res.json();
};

export const deleteRole = async (id) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/roles/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );
  return res.json();
};

export const updateRole = async (id, data) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/roles/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    }
  );
  return res.json();
};

export const updateSuperAdminProfile = async (data) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/profile`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    }
  );
  return res.json();
};

export const changeSuperAdminPassword = async (data) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/profile/password`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    }
  );
  return res.json();
};

export const assignAdminPermissions = async (adminId, permissions) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/admins/${adminId}/permissions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ permissions })
    }
  );

  return res.json();
};

export const getAdminPermissions = async (adminId) => {
  const res = await fetch(
    `${API_BASE_URL}/super-admin/admins/${adminId}/permissions`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  return res.json();
};
