import { HandlerEvent, HandlerResponse, envelope } from '../common/http';

const mockPolicies = [
  {
    id: 'policy-1',
    subject: 'admin',
    resource: 'policy/*',
    action: 'write',
    effect: 'allow',
  },
];

export const handler = async (_event: HandlerEvent): Promise<HandlerResponse> => {
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: envelope('OK', 'Policies listed', {
      items: mockPolicies,
      page: 1,
      pageSize: mockPolicies.length,
      total: mockPolicies.length,
    }),
  };
};
