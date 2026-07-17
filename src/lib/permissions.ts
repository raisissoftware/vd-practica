// src/lib/permissions.ts
// Centralized permission helpers for role-based access control

/** The email address that always gets SUPER_ADMIN privileges */
export const SUPER_ADMIN_EMAIL = "andieb2904@gmail.com";

/** Admin role names recognized by the system */
const ADMIN_ROLES = ["ADMIN", "SUPER_ADMIN"];

/**
 * Returns true if the given role name grants admin-level access
 * (ADMIN or SUPER_ADMIN).
 */
export function isAdminRole(roleName: string | undefined | null): boolean {
  if (!roleName) return false;
  return ADMIN_ROLES.includes(roleName);
}

/**
 * Returns true only for the SUPER_ADMIN role.
 */
export function isSuperAdminRole(roleName: string | undefined | null): boolean {
  return roleName === "SUPER_ADMIN";
}
