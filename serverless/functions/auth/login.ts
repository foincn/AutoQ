import { z } from 'zod';
import { HandlerEvent, HandlerResponse, envelope, parseJson, ValidationError } from '../common/http';
import { securityClient } from '../common/securityClient';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(12),
  mfaToken: z.string().optional(),
});

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  try {
    const payload = parseJson(schema, event.body);
    const tokens = await securityClient.issueToken({
      type: 'password',
      ...payload,
      ip: event.headers['x-forwarded-for'] ?? event.headers['x-real-ip'],
      ua: event.headers['user-agent'],
    });
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('OK', 'Login successful', tokens),
    };
  } catch (error) {
    if (error instanceof ValidationError) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: envelope(error.code, error.message),
      };
    }
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('AUTH_LOGIN_ERROR', 'Login failed'),
    };
  }
};
