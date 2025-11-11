import { z } from 'zod';
import { HandlerEvent, HandlerResponse, envelope, parseJson, ValidationError } from '../common/http';

const schema = z.object({
  id: z.string().uuid(),
  subject: z.string().optional(),
  resource: z.string().optional(),
  action: z.string().optional(),
  effect: z.enum(['allow', 'deny']).optional(),
  condition: z.record(z.any()).optional(),
});

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  try {
    const payload = parseJson(schema, event.body);
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('OK', 'Policy updated', payload),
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
      body: envelope('ACL_POLICY_UPDATE_ERROR', 'Unable to update policy'),
    };
  }
};
