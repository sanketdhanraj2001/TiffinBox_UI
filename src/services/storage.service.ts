import { envConfig } from '../config/env.config';
import type { User } from '../types/auth.types';

export class StorageService {
  static setUser(user: User): void {
    localStorage.setItem(envConfig.userKey, JSON.stringify(user));
  }

  static getUser(): User | null {
    const userStr = localStorage.getItem(envConfig.userKey);
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr) as User;
    } catch {
      return null;
    }
  }

  static updateUser(updates: Partial<User>): void {
    const currentUser = this.getUser();
    if (currentUser) {
      const updatedUser = { ...currentUser, ...updates };
      this.setUser(updatedUser);
    }
  }

  static clearUser(): void {
    localStorage.removeItem(envConfig.userKey);
  }

  static clearAll(): void {
    localStorage.clear();
  }
}

export const storageService = StorageService;