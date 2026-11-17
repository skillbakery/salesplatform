import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthProvider.tsx';
import { Spinner } from '../components/ui/index.ts';
import type { Role } from '../types/models.ts';

interface ProtectedRouteProps {
  roles?: Role[];
}

// A wrapper route. Signed out -> redirect to /login (remembering where you were).
// Signed in with the wrong role -> a clear refusal instead of the page.
// Hiding a page here is convenience only: the API enforces the same rules.
function ProtectedRoute({ roles }: ProtectedRouteProps) {
  const { user, isChecking } = useAuth();
  const location = useLocation();

  if (isChecking) return <Spinner label="Checking your session..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (roles && !roles.includes(user.role)) {
    return (
      <section>
        <h1>Not authorised</h1>
        <p>Your role ({user.role}) cannot open this page.</p>
      </section>
    );
  }
  return <Outlet />;
}

export default ProtectedRoute;
