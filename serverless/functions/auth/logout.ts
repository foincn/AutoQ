import { z } from 'zod';
import { HandlerEvent, HandlerResponse, envelope, parseJson, ValidationError } from '../common/http';
import { securityClient } from '../common/securityClient';

const schema = z.object({ refreshToken: z.string().min(10) });

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  try {
    const payload = parseJson(schema, event.body);
    await securityClient.issueToken({ type: 'logout', ...payload });
    return {
      statusCode: 204,
      headers: { 'Content-Type': 'application/json' },
      body: undefined,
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
      body: envelope('AUTH_LOGOUT_ERROR', 'Logout failed'),
    };
  }
};
