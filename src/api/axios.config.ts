import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { envConfig } from '../config/env.config';
import { tokenService } from '../services/token.service';
import { authService } from '../services/auth.service';

class ApiClient {
  private static instance: ApiClient;
  private client: AxiosInstance;
  private isRefreshing = false;
  private refreshSubscribers: ((token: string) => void)[] = [];

  private constructor() {
    this.client = axios.create({
      baseURL: envConfig.apiBaseUrl,
      timeout: envConfig.apiTimeout,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    this.setupInterceptors();
  }

  public static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }
    return ApiClient.instance;
  }

  public getClient(): AxiosInstance {
    return this.client;
  }

  private setupInterceptors(): void {
    // Request Interceptor
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = tokenService.getAccessToken();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        
        if (envConfig.enableDebug) {
          console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, config.data);
        }
        
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response Interceptor
    this.client.interceptors.response.use(
      (response) => {
        if (envConfig.enableDebug) {
          console.log(`[API Response] ${response.config.url}`, response.data);
        }
        return response;
      },
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
        
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          return this.handleTokenRefresh(originalRequest);
        }
        
        return Promise.reject(error);
      }
    );
  }

  private async handleTokenRefresh(originalRequest: InternalAxiosRequestConfig): Promise<any> {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      
      try {
        const refreshToken = tokenService.getRefreshToken();
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const response = await axios.post(`${envConfig.apiBaseUrl}/auth/refresh-token`, {
          refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = response.data.data;
        
        tokenService.setTokens(accessToken, newRefreshToken);
        this.onRefreshSuccess(accessToken);
        
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }
        return this.client(originalRequest);
      } catch (error) {
        this.onRefreshFailure();
        tokenService.clearAll();
        window.location.href = '/login';
        return Promise.reject(error);
      } finally {
        this.isRefreshing = false;
      }
    } else {
      return new Promise((resolve) => {
        this.refreshSubscribers.push((token: string) => {
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${token}`;
          }
          resolve(this.client(originalRequest));
        });
      });
    }
  }

  private onRefreshSuccess(token: string): void {
    this.refreshSubscribers.forEach((callback) => callback(token));
    this.refreshSubscribers = [];
  }

  private onRefreshFailure(): void {
    this.refreshSubscribers = [];
  }
}

export const apiClient = ApiClient.getInstance().getClient();