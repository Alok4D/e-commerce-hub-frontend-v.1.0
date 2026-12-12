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
  }),
});

export const {
  useRegisterMutation,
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
} = authApi;
