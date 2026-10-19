import { useAppContext } from '../../context/AppProvider.jsx';

// Header reads the signed-in user from shared state - no props needed.
function Header() {
  const { currentUser } = useAppContext();
  return (
    <header className="header">
      <span className="header__brand">Sales Management Platform</span>
      <span className="header__user">Signed in as: {currentUser.name}</span>
    </header>
  );
}

export default Header;
