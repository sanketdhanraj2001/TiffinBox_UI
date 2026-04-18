export type UserRole = 'SuperAdmin' | 'VendorAdmin' | 'DeliveryAgent' | 'Customer';

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  landmark?: string;
}

export interface User {
  id: string;
  userName: string;
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: UserRole;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  profilePictureUrl?: string;
  address?: Address;
  vendorId?: string;
  deliveryAgentId?: string;
  walletBalance: number;
  createdAt: string;
  lastLoginAt?: string;
}

export interface LoginRequest {
  emailOrUserName: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  user: User;
  tokenType: string;
  expiresIn: number;
}

export interface RegisterRequest {
  userName: string;
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  password: string;
  role: UserRole;
  address?: Address;
}

export interface RegisterResponse {
  userId: string;
  email: string;
  message: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface SendMobileOtpRequest {
  phoneNumber: string;
}

export interface VerifyMobileOtpRequest {
  phoneNumber: string;
  otp: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  token: string;
  newPassword: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  address?: Address;
  profilePictureUrl?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message: string;
  errors?: string[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}