import { z } from 'zod';

export type HandlerEvent = {
  body?: string;
  headers: Record<string, string>;
  queryStringParameters?: Record<string, string | undefined>;
};

export type HandlerContext = {
  ip?: string;
  ua?: string;
};

export type HandlerResponse = {
  statusCode: number;
  headers?: Record<string, string>;
  body?: string;
};

export const envelope = <T>(code: string, message: string, data?: T) =>
  JSON.stringify({ code, message, data });

export const parseJson = <T>(schema: z.ZodType<T>, payload?: string) => {
  if (!payload) {
    throw new ValidationError('INPUT_EMPTY_BODY', 'Request body required');
  }
  const json = JSON.parse(payload);
  return schema.parse(json);
};

export class ValidationError extends Error {
  public readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

export class AccessDeniedError extends Error {
  public readonly code = 'ACL_DENY';
}

export const rateLimiter = () => {
  let last = 0;
  return (limitMs: number) => {
    const now = Date.now();
    if (now - last < limitMs) {
      throw new ValidationError('INPUT_RATE_LIMIT', 'Too many requests');
    }
    last = now;
  };
};
