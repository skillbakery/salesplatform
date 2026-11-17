import { NavLink } from 'react-router';
import { useAuth } from '../../context/AuthProvider.tsx';

const ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/customers', label: 'Customers' },
  { to: '/products', label: 'Products', adminOnly: true },
  { to: '/sales', label: 'Sales' },
  { to: '/reports', label: 'Reports' },
];

// Role-aware navigation: a sales user is never offered a link they cannot use.
function NavBar() {
  const { isAdmin } = useAuth();
  const visible = ITEMS.filter((item) => !item.adminOnly || isAdmin);
  return (
    <nav className="navbar" aria-label="Main">
      <ul>
        {visible.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} className={({ isActive }) => (isActive ? 'navlink navlink--active' : 'navlink')}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;
