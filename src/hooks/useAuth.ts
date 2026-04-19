import { useCallback } from 'react';
import { login, logout, register, getCurrentUser, updateProfile, clearError } from '../store/slices/authSlice';
import { useAppSelector } from '../store/hooks/useAppSelector';
import { useAppDispatch } from '../store/hooks/useAppDispatch';
import type { LoginRequest, RegisterRequest, UpdateProfileRequest } from '../types/auth.types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading, error } = useAppSelector((state) => state.auth);

  const handleLogin = useCallback(
    async (credentials: LoginRequest) => {
      const result = await dispatch(login(credentials)).unwrap();
      return result;
    },
    [dispatch]
  );

  const handleRegister = useCallback(
    async (userData: RegisterRequest) => {
      const result = await dispatch(register(userData)).unwrap();
      return result;
    },
    [dispatch]
  );

  const handleLogout = useCallback(async () => {
    await dispatch(logout());
  }, [dispatch]);

  const handleGetCurrentUser = useCallback(async () => {
    const result = await dispatch(getCurrentUser()).unwrap();
    return result;
  }, [dispatch]);

  const handleUpdateProfile = useCallback(
    async (data: UpdateProfileRequest) => {
      const result = await dispatch(updateProfile(data)).unwrap();
      return result;
    },
    [dispatch]
  );

  const handleClearError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const hasRole = useCallback(
    (roles: string | string[]): boolean => {
      if (!user) return false;
      if (Array.isArray(roles)) {
        return roles.includes(user.role);
      }
      return user.role === roles;
    },
    [user]
  );

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    getCurrentUser: handleGetCurrentUser,
    updateProfile: handleUpdateProfile,
    clearError: handleClearError,
    hasRole,
    isCustomer: hasRole('Customer'),
    isVendor: hasRole('VendorAdmin'),
    isAdmin: hasRole('SuperAdmin'),
    isDeliveryAgent: hasRole('DeliveryAgent'),
  };
};