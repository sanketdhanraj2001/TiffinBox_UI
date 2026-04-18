import { apiClient } from '../api/axios.config';
import { tokenService } from './token.service';
import { storageService } from './storage.service';
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  VerifyOtpRequest,
  SendMobileOtpRequest,
  VerifyMobileOtpRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  UpdateProfileRequest,
  User,
  ApiResponse,
} from '../types/auth.types';
import { envConfig } from '../config/env.config';

class AuthService {
  private static instance: AuthService;

  private constructor() {}

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  async login(request: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login', request);
    
    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken, user } = response.data.data;
      tokenService.setTokens(accessToken, refreshToken);
      storageService.setUser(user);
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Login failed');
  }

  async register(request: RegisterRequest): Promise<RegisterResponse> {
    const response = await apiClient.post<ApiResponse<RegisterResponse>>('/auth/register', request);
    
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    
    return response.data.data!;
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      tokenService.clearAll();
    }
  }

  async refreshToken(): Promise<string> {
    const refreshToken = tokenService.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<ApiResponse<{ accessToken: string; refreshToken: string; expiresAt: string }>>(
      '/auth/refresh-token',
      { refreshToken }
    );

    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken: newRefreshToken } = response.data.data;
      tokenService.setTokens(accessToken, newRefreshToken);
      return accessToken;
    }

    throw new Error('Token refresh failed');
  }

  async verifyEmailOtp(request: VerifyOtpRequest): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/verify-email-otp', request);
    
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    
    return response.data.data || false;
  }

  async sendEmailOtp(email: string): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/send-email-otp', { email });
    return response.data.success;
  }

  async resendEmailOtp(email: string): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/resend-email-otp', { email });
    return response.data.success;
  }

  async sendMobileOtp(phoneNumber: string): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/send-mobile-otp', { phoneNumber });
    return response.data.success;
  }

  async verifyMobileOtp(request: VerifyMobileOtpRequest): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/verify-mobile-otp', request);
    
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    
    return response.data.data || false;
  }

  async resendMobileOtp(phoneNumber: string): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/resend-mobile-otp', { phoneNumber });
    return response.data.success;
  }

  async forgotPassword(email: string): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/forgot-password', { email });
    return response.data.success;
  }

  async resetPassword(request: ResetPasswordRequest): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/reset-password', request);
    
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    
    return response.data.data || false;
  }

  async changePassword(request: ChangePasswordRequest): Promise<boolean> {
    const response = await apiClient.post<ApiResponse<boolean>>('/auth/change-password', request);
    
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    
    return response.data.data || false;
  }

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>('/auth/me');
    
    if (response.data.success && response.data.data) {
      storageService.setUser(response.data.data);
      return response.data.data;
    }
    
    throw new Error('Failed to get current user');
  }

  async updateProfile(request: UpdateProfileRequest): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>('/auth/profile', request);
    
    if (response.data.success && response.data.data) {
      storageService.setUser(response.data.data);
      return response.data.data;
    }
    
    throw new Error(response.data.message);
  }

  isAuthenticated(): boolean {
    return tokenService.hasValidToken();
  }

  getCurrentUserFromStorage(): User | null {
    return storageService.getUser();
  }

  hasRole(role: string | string[]): boolean {
    const user = this.getCurrentUserFromStorage();
    if (!user) return false;
    
    if (Array.isArray(role)) {
      return role.includes(user.role);
    }
    return user.role === role;
  }
}

export const authService = AuthService.getInstance();