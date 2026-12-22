/**
 * Resolve post-login destination safely from an optional `?redirect=` param,
 * preventing open redirects and enforcing role dashboard boundaries.
 */
export function getPostLoginRedirect(
  role?: string,
  explicitRedirect?: string | null
): string {
  const raw =
    explicitRedirect ??
    (typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("redirect")
      : null);

  if (raw && raw.startsWith("/") && !raw.startsWith("//")) {
    if (raw.startsWith("/dashboard") && role !== "admin") {
      return role === "vendor" ? "/vendor-dashboard" : "/my-account";
    }
    if (
      raw.startsWith("/vendor-dashboard") &&
      role !== "vendor" &&
      role !== "admin"
    ) {
      return "/my-account";
    }
    return raw;
  }

  if (role === "admin") return "/dashboard";
  if (role === "vendor") return "/vendor-dashboard";
  return "/";
}
