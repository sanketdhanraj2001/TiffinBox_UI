interface EnvConfig {
  apiBaseUrl: string;
  apiUrl: string;
  signalrHubUrl: string;
  tokenKey: string;
  refreshTokenKey: string;
  userKey: string;
  appName: string;
  appVersion: string;
  appEnv: string;
  enableAnalytics: boolean;
  enableDebug: boolean;
  apiTimeout: number;
  tokenRefreshThreshold: number;
  razorpayKeyId: string;
  mapboxToken: string;
}

export const envConfig: EnvConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  signalrHubUrl: import.meta.env.VITE_SIGNALR_HUB_URL || 'http://localhost:5000/hubs',
  tokenKey: import.meta.env.VITE_TOKEN_KEY || 'tiffinbox_token',
  refreshTokenKey: import.meta.env.VITE_REFRESH_TOKEN_KEY || 'tiffinbox_refresh_token',
  userKey: import.meta.env.VITE_USER_KEY || 'tiffinbox_user',
  appName: import.meta.env.VITE_APP_NAME || 'TiffinBox Pro',
  appVersion: import.meta.env.VITE_APP_VERSION || '1.0.0',
  appEnv: import.meta.env.VITE_APP_ENV || 'development',
  enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
  enableDebug: import.meta.env.VITE_ENABLE_DEBUG === 'true',
  apiTimeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000'),
  tokenRefreshThreshold: parseInt(import.meta.env.VITE_TOKEN_REFRESH_THRESHOLD || '300'),
  razorpayKeyId: import.meta.env.VITE_RAZORPAY_KEY_ID || '',
  mapboxToken: import.meta.env.VITE_MAPBOX_TOKEN || '',
};