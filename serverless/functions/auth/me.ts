import { HandlerEvent, HandlerResponse, envelope } from '../common/http';
import { securityClient } from '../common/securityClient';

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  const authorization = event.headers['authorization'];
  if (!authorization) {
    return {
      statusCode: 401,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('AUTH_MISSING', 'Authorization required'),
    };
  }
  const token = authorization.replace('Bearer ', '');
  const verification = await securityClient.verifyToken(token);
  if (!verification.valid) {
    return {
      statusCode: 401,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('AUTH_TOKEN_INVALID', 'Invalid access token'),
    };
  }
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: envelope('OK', 'Profile retrieved', {
      user: {
        id: verification.userId,
        email: String(verification.claims['email'] ?? ''),
        phone: verification.claims['phoneMasked'],
        roles: (verification.claims['roles'] as string[]) ?? [],
      },
      policies: (verification.claims['policies'] as any[]) ?? [],
    }),
  };
};
