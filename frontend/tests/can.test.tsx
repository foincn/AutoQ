import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Can } from '../src/components/Can';
import { useAuthStore } from '../src/hooks/useAuthStore';

describe('Can component', () => {
  it('renders children when allowed', () => {
    useAuthStore.setState({
      profile: {
        user: { id: '1', email: 'a@example.com', roles: ['admin'] },
        policies: [
          { id: 'p1', subject: 'admin', resource: 'policy/*', action: 'read', effect: 'allow' },
        ],
      },
    } as any);
    const { getByText } = render(
      <Can action="read" resource="policy/list">
        <span>Allowed</span>
      </Can>
    );
    expect(getByText('Allowed')).toBeDefined();
  });

  it('renders fallback when denied', () => {
    useAuthStore.setState({
      profile: {
        user: { id: '1', email: 'a@example.com', roles: ['viewer'] },
        policies: [
          { id: 'p1', subject: 'viewer', resource: 'policy/*', action: 'read', effect: 'deny' },
        ],
      },
    } as any);
    const { getByText } = render(
      <Can action="read" resource="policy/list" fallback={<span>Denied</span>}>
        <span>Allowed</span>
      </Can>
    );
    expect(getByText('Denied')).toBeDefined();
  });
});
