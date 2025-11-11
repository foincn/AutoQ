import { z } from 'zod';
import { HandlerEvent, HandlerResponse, envelope, parseJson, ValidationError } from '../common/http';
import { securityClient } from '../common/securityClient';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(12),
  phone: z.string().regex(/^\+?[0-9]{10,15}$/),
});

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  try {
    const payload = parseJson(schema, event.body);
    await securityClient.issueToken({ type: 'register', ...payload });
    return {
      statusCode: 201,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('OK', 'Registration accepted', { enabled: false }),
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
      body: envelope('AUTH_REGISTER_ERROR', 'Registration failed'),
    };
  }
};
