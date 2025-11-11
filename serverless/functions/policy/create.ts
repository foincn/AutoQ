import { z } from 'zod';
import { HandlerEvent, HandlerResponse, envelope, parseJson, ValidationError } from '../common/http';

const schema = z.object({
  subject: z.string().min(1),
  resource: z.string().min(1),
  action: z.string().min(1),
  effect: z.enum(['allow', 'deny']),
  condition: z.record(z.any()).optional(),
});

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  try {
    const payload = parseJson(schema, event.body);
    return {
      statusCode: 201,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('OK', 'Policy created', {
        id: crypto.randomUUID(),
        ...payload,
      }),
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
      body: envelope('ACL_POLICY_CREATE_ERROR', 'Unable to create policy'),
    };
  }
};
