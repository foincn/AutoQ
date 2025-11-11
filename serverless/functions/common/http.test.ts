import { describe, expect, it } from 'vitest';
import { parseJson, ValidationError } from './http';
import { z } from 'zod';

describe('parseJson', () => {
  it('parses valid payload', () => {
    const schema = z.object({ foo: z.string() });
    const result = parseJson(schema, '{"foo":"bar"}');
    expect(result.foo).toBe('bar');
  });

  it('throws validation error on missing body', () => {
    const schema = z.object({});
    expect(() => parseJson(schema, undefined)).toThrow(ValidationError);
  });
});
