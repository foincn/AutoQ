import { z } from 'zod';
import { HandlerEvent, HandlerResponse, envelope, parseJson, ValidationError } from '../common/http';

const schema = z.object({
  filters: z
    .object({
      userId: z.string().uuid().optional(),
      resource: z.string().optional(),
      action: z.string().optional(),
      result: z.enum(['success', 'failure']).optional(),
      from: z.string().datetime().optional(),
      to: z.string().datetime().optional(),
    })
    .optional(),
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(200).default(20),
  sort: z.string().optional(),
});

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  try {
    const payload = parseJson(schema, event.body);
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('OK', 'Audit events retrieved', {
        items: [],
        page: payload.page,
        pageSize: payload.pageSize,
        total: 0,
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
      body: envelope('AUDIT_SEARCH_ERROR', 'Unable to search audit events'),
    };
  }
};
