import { z } from 'zod';
import { HandlerEvent, HandlerResponse, envelope, parseJson, ValidationError } from '../common/http';

const schema = z.object({ id: z.string().uuid() });

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  try {
    parseJson(schema, event.body);
    return {
      statusCode: 204,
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
      body: envelope('ACL_POLICY_DELETE_ERROR', 'Unable to delete policy'),
    };
  }
};
