import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
import { logOut, setUser } from "@/lib/feature/auth/authSlice";
import type { ApiResponse, AuthTokenData } from "@/lib/types/auth";

export const getBaseUrl = (): string => {
  const envUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
  const normalized = envUrl.replace(/\/+$/, "");
  if (normalized.endsWith("/api/v1")) return normalized;
  if (normalized.endsWith("/api")) return `${normalized}/v1`;
  return `${normalized}/api/v1`;
};

const rawBaseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as { auth?: { token?: string | null } };
    const token =
      state.auth?.token ||
      Cookies.get("accessToken") ||
      (typeof window !== "undefined"
        ? localStorage.getItem("accessToken")
        : null);

    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const AUTH_SKIP_REFRESH_PATHS = new Set([
  "/auth/login",
  "/auth/register",
  "/auth/vendor-register",
  "/auth/google",
  "/auth/refresh-token",
  "/auth/forgot-password",
  "/auth/verify-otp",
  "/auth/resend-otp",
  "/auth/reset-password",
]);

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const reqUrl = typeof args === "string" ? args : args.url;
  const shouldAttemptRefresh =
    result.error &&
    result.error.status === 401 &&
    !AUTH_SKIP_REFRESH_PATHS.has(reqUrl);

  if (shouldAttemptRefresh) {
    const refreshResult = await rawBaseQuery(
      {
        url: "/auth/refresh-token",
        method: "POST",
        body: {},
      },
      api,
      extraOptions
    );

    const refreshPayload = refreshResult.data as
      | ApiResponse<AuthTokenData>
      | undefined;

    if (refreshPayload?.success && refreshPayload.data?.accessToken) {
      const state = api.getState() as { auth?: { user?: AuthTokenData["user"] | null } };
      const nextUser = refreshPayload.data.user || state.auth?.user;
      if (nextUser) {
        api.dispatch(
          setUser({
            user: nextUser,
            token: refreshPayload.data.accessToken,
          })
        );
      }
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logOut());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Auth",
    "Users",
    "Vendors",
    "Payouts",
    "Categories",
    "Brands",
    "Products",
    "Storefront",
    "Cart",
    "Wishlist",
    "Orders",
    "Addresses",
    "Coupons",
    "Reviews",
    "Blogs",
    "Contact",
    "Dashboard",
  ],
  endpoints: () => ({}),
});
