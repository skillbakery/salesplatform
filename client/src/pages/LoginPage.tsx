import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthProvider.tsx';
import { Alert, Button, FormField } from '../components/ui/index.ts';

function LoginPage() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [creatingAccount, setCreatingAccount] = useState(false);
  const [name, setName] = useState('');

  if (user) return <Navigate to={from} replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (creatingAccount) await register(name.trim(), email.trim(), password);
      else await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login">
      <form className="login__card" onSubmit={handleSubmit} aria-labelledby="login-title">
        <h1 id="login-title">{creatingAccount ? 'Create account' : 'Sign in'}</h1>
        <p>Sales Management Platform</p>
        {error && <Alert type="error">{error}</Alert>}
        {creatingAccount && <FormField label="Name" name="name" value={name} onChange={(e) => setName(e.target.value)} />}
        <FormField label="Email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <FormField label="Password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" variant="primary" disabled={busy}>{busy ? 'Please wait...' : creatingAccount ? 'Register' : 'Sign in'}</Button>
        <Button disabled={busy} onClick={() => { setCreatingAccount(!creatingAccount); setError(null); }}>
          {creatingAccount ? 'Back to sign-in' : 'Create account'}
        </Button>
      </form>
    </main>
  );
}

export default LoginPage;
