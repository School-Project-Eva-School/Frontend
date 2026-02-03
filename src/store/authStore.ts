import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';
import { MOCK_USERS } from '@/data';

export type { User };

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const mockUser = MOCK_USERS[email.toLowerCase()];
        if (!mockUser || mockUser.password !== password) {
          throw new Error('Invalid credentials');
        }
        const token = `mock_token_${Date.now()}`;
        set({
          user: mockUser.user,
          token,
          isAuthenticated: true,
        });
      },
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },
      setUser: (user: User) => {
        set({ user });
      },
    }),
    { name: 'sioms-auth-storage' }
  )
);
