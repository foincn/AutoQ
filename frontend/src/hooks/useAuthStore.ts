import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { apiClient, ApiEnvelope } from '../lib/apiClient';
import { LoginResponse, MePayload } from '../types/auth';

type AuthState = {
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number;
  profile?: MePayload;
  login: (email: string, password: string, mfaToken?: string) => Promise<void>;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
  fetchProfile: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: undefined,
      refreshToken: undefined,
      expiresAt: undefined,
      profile: undefined,
      async login(email, password, mfaToken) {
        const { data } = await apiClient.post<ApiEnvelope<LoginResponse>>('/auth/login', {
          email,
          password,
          mfaToken,
        });
        const payload = data.data;
        if (payload.mfaRequired) {
          throw new Error('AUTH_MFA_REQUIRED: Additional verification required');
        }
        set({
          accessToken: payload.accessToken,
          refreshToken: payload.refreshToken,
          expiresAt: Date.now() + payload.expiresIn * 1000,
        });
        await get().fetchProfile();
      },
      async refresh() {
        const { refreshToken } = get();
        if (!refreshToken) return;
        const { data } = await apiClient.post<ApiEnvelope<LoginResponse>>('/auth/token/refresh', {
          refreshToken,
        });
        const payload = data.data;
        set({
          accessToken: payload.accessToken,
          refreshToken: payload.refreshToken,
          expiresAt: Date.now() + payload.expiresIn * 1000,
        });
      },
      async logout() {
        const { refreshToken } = get();
        if (refreshToken) {
          await apiClient.post('/auth/logout', { refreshToken });
        }
        set({ accessToken: undefined, refreshToken: undefined, expiresAt: undefined, profile: undefined });
      },
      async fetchProfile() {
        const { accessToken } = get();
        if (!accessToken) return;
        const { data } = await apiClient.get<ApiEnvelope<MePayload>>('/me', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        set({ profile: data.data });
      },
    }),
    {
      name: 'secure-auth-store',
      partialize: ({ accessToken, refreshToken, expiresAt, profile }) => ({
        accessToken,
        refreshToken,
        expiresAt,
        profile,
      }),
    }
  )
);
