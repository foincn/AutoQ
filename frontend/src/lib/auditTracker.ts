import { apiClient } from './apiClient';
import { useAuthStore } from '../hooks/useAuthStore';

type AuditTrackPayload = {
  userId: string;
  sessionId: string;
  resource: string;
  action: string;
  result: 'success' | 'failure';
  duration: number;
  metadata?: Record<string, unknown>;
};

export const trackAction = async (payload: Omit<AuditTrackPayload, 'userId' | 'sessionId'>) => {
  const store = useAuthStore.getState();
  const userId = store.profile?.user.id;
  if (!userId || !store.accessToken) {
    return;
  }
  await apiClient.post(
    '/audit/track',
    {
      ...payload,
      userId,
      sessionId: store.refreshToken ?? 'unknown',
    },
    {
      headers: {
        Authorization: `Bearer ${store.accessToken}`,
      },
    }
  );
};
