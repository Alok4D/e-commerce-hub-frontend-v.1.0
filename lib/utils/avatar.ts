export const DEFAULT_USER_AVATAR =
  "https://img.magnific.com/free-vector/user-circles-set_78370-4704.jpg?semt=ais_hybrid&w=740&q=80";

export const DEFAULT_ADMIN_AVATAR =
  "https://png.pngtree.com/png-vector/20220719/ourmid/pngtree-circle-icon---businessman-icon-color-circle-flat-round-sign-photo-image_38037518.jpg";

export function getResolvedAvatar(
  avatar?: string | null,
  role?: string | null
): string {
  const trimmed = (avatar || "").trim();
  if (trimmed) return trimmed;
  return role === "admin" ? DEFAULT_ADMIN_AVATAR : DEFAULT_USER_AVATAR;
}

export function getUserInitials(name?: string): string {
  const parts = (name || "User").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
