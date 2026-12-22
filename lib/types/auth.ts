export type UserRole = "user" | "vendor" | "admin";
export type UserStatus = "active" | "blocked";
export type AuthProviderType = "local" | "google";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  gender?: "Male" | "Female" | "Other";
  dateOfBirth?: string;
  memberTier?: string;
  points?: number;
  ordersCount?: number;
  totalSpent?: number;
  role: UserRole;
  authProvider?: AuthProviderType;
  status?: UserStatus;
  isEmailVerified?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthState {
  user: IUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthTokenData {
  accessToken: string;
  user: IUser;
}

export interface RegisterRequest {
  name?: string;
  fullName?: string;
  email: string;
  password: string;
}

export interface VendorRegisterRequest {
  name?: string;
  fullName?: string;
  email: string;
  password: string;
  shopName: string;
  businessPhone?: string;
  businessAddress?: string;
  description?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface GoogleLoginRequest {
  idToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface ResetPasswordRequest {
  email: string;
  otp: string;
  newPassword: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface UpdateProfileRequest {
  name?: string;
  phone?: string;
  avatar?: string;
  gender?: "Male" | "Female" | "Other";
  dateOfBirth?: string;
}
