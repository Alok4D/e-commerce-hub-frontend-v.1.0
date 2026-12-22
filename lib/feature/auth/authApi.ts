import { baseApi } from "@/lib/api/baseApi";
import type {
  ApiResponse,
  AuthTokenData,
  ChangePasswordRequest,
  ForgotPasswordRequest,
  GoogleLoginRequest,
  IUser,
  LoginRequest,
  RegisterRequest,
  VendorRegisterRequest,
  ResetPasswordRequest,
  UpdateProfileRequest,
  VerifyOtpRequest,
} from "@/lib/types/auth";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<ApiResponse<AuthTokenData>, RegisterRequest>({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
      invalidatesTags: ["Auth", "Users"],
    }),

    vendorRegister: builder.mutation<
      ApiResponse<AuthTokenData>,
      VendorRegisterRequest
    >({
      query: (vendorData) => ({
        url: "/auth/vendor-register",
        method: "POST",
        body: vendorData,
      }),
      invalidatesTags: ["Auth", "Users", "Vendors"],
    }),

    login: builder.mutation<ApiResponse<AuthTokenData>, LoginRequest>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Auth", "Users"],
    }),

    googleLogin: builder.mutation<
      ApiResponse<AuthTokenData>,
      GoogleLoginRequest
    >({
      query: (payload) => ({
        url: "/auth/google",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Auth", "Users"],
    }),

    forgotPassword: builder.mutation<ApiResponse<null>, ForgotPasswordRequest>({
      query: (payload) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: payload,
      }),
    }),

    resendOtp: builder.mutation<ApiResponse<null>, ForgotPasswordRequest>({
      query: (payload) => ({
        url: "/auth/resend-otp",
        method: "POST",
        body: payload,
      }),
    }),

    verifyOtp: builder.mutation<
      ApiResponse<{ verified: boolean; email: string }>,
      VerifyOtpRequest
    >({
      query: (payload) => ({
        url: "/auth/verify-otp",
        method: "POST",
        body: payload,
      }),
    }),

    resetPassword: builder.mutation<ApiResponse<null>, ResetPasswordRequest>({
      query: (payload) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: payload,
      }),
    }),

    changePassword: builder.mutation<ApiResponse<null>, ChangePasswordRequest>({
      query: (payload) => ({
        url: "/auth/change-password",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Auth"],
    }),

    refreshToken: builder.mutation<
      ApiResponse<AuthTokenData>,
      { refreshToken?: string } | void
    >({
      query: (payload) => ({
        url: "/auth/refresh-token",
        method: "POST",
        body: payload || {},
      }),
    }),

    logoutApi: builder.mutation<ApiResponse<null>, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth", "Users"],
    }),

    getMe: builder.query<ApiResponse<IUser>, void>({
      query: () => ({
        url: "/users/me",
        method: "GET",
      }),
      providesTags: ["Auth"],
    }),

    updateProfile: builder.mutation<ApiResponse<IUser>, UpdateProfileRequest>({
      query: (payload) => ({
        url: "/users/me",
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: ["Auth", "Users"],
    }),

    logoutAllDevices: builder.mutation<ApiResponse<null>, void>({
      query: () => ({
        url: "/users/logout-all",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),

    deleteMyAccount: builder.mutation<ApiResponse<null>, void>({
      query: () => ({
        url: "/users/me",
        method: "DELETE",
      }),
      invalidatesTags: ["Auth", "Users"],
    }),

    getAllUsersAdmin: builder.query<
      ApiResponse<IUser[]> & { meta?: { total: number } },
      { searchTerm?: string; limit?: number } | void
    >({
      query: (params) => ({
        url: "/users",
        method: "GET",
        params: params || { limit: 100 },
      }),
      providesTags: ["Users"],
    }),

    changeUserStatusAdmin: builder.mutation<
      ApiResponse<IUser>,
      { id: string; status: "active" | "blocked" }
    >({
      query: ({ id, status }) => ({
        url: `/users/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Users"],
    }),

    changeUserRoleAdmin: builder.mutation<
      ApiResponse<IUser>,
      { id: string; role: "user" | "vendor" | "admin" }
    >({
      query: ({ id, role }) => ({
        url: `/users/${id}/role`,
        method: "PATCH",
        body: { role },
      }),
      invalidatesTags: ["Users"],
    }),
  }),
});

export const {
  useRegisterMutation,
  useVendorRegisterMutation,
  useLoginMutation,
  useGoogleLoginMutation,
  useForgotPasswordMutation,
  useResendOtpMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useRefreshTokenMutation,
  useLogoutApiMutation,
  useGetMeQuery,
  useUpdateProfileMutation,
  useLogoutAllDevicesMutation,
  useDeleteMyAccountMutation,
  useGetAllUsersAdminQuery,
  useChangeUserStatusAdminMutation,
  useChangeUserRoleAdminMutation,
} = authApi;
