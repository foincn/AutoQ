import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthStore } from './useAuthStore';

export const useRouteGuard = (required?: { action: string; resource: string }) => {
  const router = useRouter();
  const { profile, accessToken, fetchProfile } = useAuthStore();

  useEffect(() => {
    if (!accessToken) {
      router.replace('/login');
      return;
    }
    if (!profile) {
      fetchProfile().catch(() => {
        router.replace('/login');
      });
      return;
    }
    if (required) {
      const { action, resource } = required;
      const allowed = profile.policies.some((policy) => {
        if (policy.effect === 'deny') return false;
        if (policy.action !== action) return false;
        if (policy.resource === '*' || policy.resource === resource) return true;
        if (policy.resource.endsWith('/*')) {
          return resource.startsWith(policy.resource.replace('/*', '/'));
        }
        return false;
      });
      if (!allowed) {
        router.replace('/403');
      }
    }
  }, [accessToken, profile, fetchProfile, required, router]);
};
