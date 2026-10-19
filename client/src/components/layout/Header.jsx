// Header: brand and the signed-in user area. Placeholder content only.
import { useAppContext } from '../../context/AppProvider.jsx';
function Header() {
  // console.log("render Header");
  const { currentUser } = useAppContext();
  return (
    <header className="header">
      <span className="header__brand">Sales Management Platform</span>
      <span className="header__user">Signed in as: {currentUser.name}</span>
    </header>
  );
}

export default Header;
