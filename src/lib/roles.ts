export function getRoleHome(role?: string | null) {
  if (role === "ADMIN" || role === "SUPER_ADMIN") {
    return "/admin";
  }

  if (role === "TEACHER") {
    return "/teacher";
  }

  return "/dashboard";
}
