import { FormEvent, useState } from 'react';
import { useAuthStore } from '../hooks/useAuthStore';
import { trackAction } from '../lib/auditTracker';

const LoginPage = () => {
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaToken, setMfaToken] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const start = performance.now();
    try {
      await login(email, password, mfaToken || undefined);
      await trackAction({
        resource: 'auth/session',
        action: 'login',
        result: 'success',
        duration: performance.now() - start,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'AUTH_UNKNOWN_ERROR';
      setError(message);
      await trackAction({
        resource: 'auth/session',
        action: 'login',
        result: 'failure',
        duration: performance.now() - start,
        metadata: { message },
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
      </label>
      <label>
        Password
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
      </label>
      <label>
        TOTP Token
        <input value={mfaToken} onChange={(e) => setMfaToken(e.target.value)} inputMode="numeric" />
      </label>
      <button type="submit">Login</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
};

export default LoginPage;
