import axios from 'axios';

const securityApi = axios.create({
  baseURL: process.env.SECURITY_CORE_URL || 'https://security-core.internal',
  httpsAgent: undefined,
});

type IssueTokenResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  mfaRequired: boolean;
};

type VerifyTokenResponse = {
  valid: boolean;
  userId: string;
  claims: Record<string, unknown>;
};

type PolicyDecision = {
  allow: boolean;
  obligations?: Record<string, unknown>;
};

export const securityClient = {
  async issueToken(payload: Record<string, unknown>) {
    const { data } = await securityApi.post<IssueTokenResponse>('/auth/issue', payload);
    return data;
  },
  async verifyToken(token: string) {
    const { data } = await securityApi.post<VerifyTokenResponse>('/auth/verify', { token });
    return data;
  },
  async enforcePolicy(input: { subject: string; resource: string; action: string; context?: Record<string, unknown> }) {
    const { data } = await securityApi.post<PolicyDecision>('/policy/enforce', input);
    return data;
  },
  async signAudit(event: Record<string, unknown>) {
    await securityApi.post('/audit/ingest', event);
  },
};
