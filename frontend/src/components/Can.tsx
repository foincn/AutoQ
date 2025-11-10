import { ReactNode, useMemo } from 'react';
import { useAuthStore } from '../hooks/useAuthStore';
import { Policy } from '../types/auth';

type CanProps = {
  action: string;
  resource: string;
  fallback?: ReactNode;
  children: ReactNode;
};

const matchPolicy = (policies: Policy[], action: string, resource: string) => {
  return policies.some((policy) => {
    if (policy.effect === 'deny') {
      return false;
    }
    if (policy.action !== action) {
      return false;
    }
    if (policy.resource === '*' || policy.resource === resource) {
      return true;
    }
    if (policy.resource.endsWith('/*')) {
      const prefix = policy.resource.replace('/*', '/');
      return resource.startsWith(prefix);
    }
    return false;
  });
};

export const Can = ({ action, resource, fallback = null, children }: CanProps) => {
  const profile = useAuthStore((state) => state.profile);

  const allowed = useMemo(() => {
    if (!profile) return false;
    return matchPolicy(profile.policies, action, resource);
  }, [profile, action, resource]);

  if (!allowed) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};
