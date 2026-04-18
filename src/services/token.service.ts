import { envConfig } from '../config/env.config';

export class TokenService {
  static getAccessToken(): string | null {
    return localStorage.getItem(envConfig.tokenKey);
  }

  static getRefreshToken(): string | null {
    return localStorage.getItem(envConfig.refreshTokenKey);
  }

  static setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(envConfig.tokenKey, accessToken);
    localStorage.setItem(envConfig.refreshTokenKey, refreshToken);
  }

  static clearTokens(): void {
    localStorage.removeItem(envConfig.tokenKey);
    localStorage.removeItem(envConfig.refreshTokenKey);
  }

  static hasValidToken(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp * 1000;
      return Date.now() < expiry;
    } catch {
      return false;
    }
  }

  static getTokenExpiry(): Date | null {
    const token = this.getAccessToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return new Date(payload.exp * 1000);
    } catch {
      return null;
    }
  }

  static isTokenExpiringSoon(thresholdSeconds: number = envConfig.tokenRefreshThreshold): boolean {
    const expiry = this.getTokenExpiry();
    if (!expiry) return true;
    
    const secondsUntilExpiry = (expiry.getTime() - Date.now()) / 1000;
    return secondsUntilExpiry < thresholdSeconds;
  }

  static clearAll(): void {
    this.clearTokens();
    localStorage.removeItem(envConfig.userKey);
  }
}