import { useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthProvider.tsx';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <header className="header">
      <span className="header__brand">Sales Management Platform</span>
      {user && (
        <span className="header__user">
          {user.name} <span className="role-badge">{user.role}</span>
          <button type="button" className="header__signout" onClick={handleSignOut}>Sign out</button>
        </span>
      )}
    </header>
  );
}

export default Header;
