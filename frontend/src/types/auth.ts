export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  mfaRequired: boolean;
  mfaStatus?: {
    enabled: boolean;
    secretProvisioningUri?: string;
  };
};

export type UserProfile = {
  id: string;
  email: string;
  phone?: string;
  roles: string[];
  attributes?: Record<string, unknown>;
};

export type Policy = {
  id: string;
  subject: string;
  resource: string;
  action: string;
  effect: 'allow' | 'deny';
  condition?: Record<string, unknown>;
};

export type MePayload = {
  user: UserProfile;
  policies: Policy[];
};
