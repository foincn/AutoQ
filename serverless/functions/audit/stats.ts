import { HandlerEvent, HandlerResponse, envelope } from '../common/http';

export const handler = async (_event: HandlerEvent): Promise<HandlerResponse> => {
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: envelope('OK', 'Audit stats', {
      total: 0,
      byResult: { success: 0, failure: 0 },
      byAction: {},
    }),
  };
};
