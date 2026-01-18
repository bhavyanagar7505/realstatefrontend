import { getToken } from "./token.utils";
import { jwtDecode } from "jwt-decode";

/**
 * Check if user is logged in
 */
export const isAuthenticated = () => {
  return !!getToken();
};

/**
 * Get full user object from JWT
 */
export const getUserFromToken = () => {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
};

/**
 * Get role from JWT
 */
export const getUserRole = () => {
  const user = getUserFromToken();
  return user?.role || null;
};

/**
 * Permission check (RBAC)
 * Permissions format: MODULE:ACTION
 * Example: PROJECTS:VIEW
 */
export const hasPermission = (moduleName) => {
  const user = getUserFromToken();

  if (user?.role === "SUPER_ADMIN") return true;

  const permissions = user?.permissions;

  if (!Array.isArray(permissions)) return false;


  return permissions.some((permission) =>
    permission.startsWith(`${moduleName}:`)
  );
};

export const canView = (moduleName) => {
  const user = getUserFromToken();

  if (user?.role === "SUPER_ADMIN") return true;

  const permissions = user?.permissions;

  if (!Array.isArray(permissions)) return false;

  return permissions.includes(`${moduleName}:VIEW`);
};
