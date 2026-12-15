/**
 * Resolve post-login destination safely from an optional `?redirect=` param,
 * preventing open redirects and keeping non-admins out of `/dashboard`.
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
      return "/my-account";
    }
    return raw;
  }

  return role === "admin" ? "/dashboard" : "/";
}
