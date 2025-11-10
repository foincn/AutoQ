import { HandlerEvent, HandlerResponse } from '../common/http';

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  const days = Number(event.queryStringParameters?.days ?? '0');
  if (Number.isNaN(days) || days < 1 || days > 365) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'INPUT_INVALID_RANGE', message: 'days must be between 1 and 365' }),
    };
  }
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="audit-last-${days}-days.csv"`,
    },
    body: 'id,userId,resource,action,result\n',
  };
};
