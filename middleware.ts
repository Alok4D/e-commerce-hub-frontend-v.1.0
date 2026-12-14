import { NextRequest, NextResponse } from "next/server";

const AUTH_ROUTES = new Set([
  "/login",
  "/register",
  "/forgot-password",
  "/verify-otp",
  "/reset-password",
]);

const STRICT_ADMIN_AUTH = process.env.NEXT_PUBLIC_STRICT_ADMIN_AUTH !== "false";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;
  const userRole = request.cookies.get("userRole")?.value;

  // 1. Admin Dashboard guard: strictly requires authenticated admin
  if (pathname.startsWith("/dashboard")) {
    if (!STRICT_ADMIN_AUTH) {
      return NextResponse.next();
    }
    if (!accessToken) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (userRole !== "admin") {
      return NextResponse.redirect(new URL("/my-account", request.url));
    }
    return NextResponse.next();
  }

  // 2. Customer My Account guard: requires authentication
  if (pathname.startsWith("/my-account")) {
    if (!accessToken) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // 3. Auth routes: already-authenticated users go directly to their dashboard
  if (AUTH_ROUTES.has(pathname) && accessToken) {
    if (userRole === "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.redirect(new URL("/my-account", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/my-account/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/verify-otp",
    "/reset-password",
  ],
};
