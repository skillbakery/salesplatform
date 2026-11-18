import { Outlet } from 'react-router';
import Header from './Header.jsx';
import NavBar from './NavBar.jsx';
import Sidebar from './Sidebar.jsx';
import Footer from './Footer.jsx';
import Notifications from './Notifications.tsx';

// Landmarks: header (banner), nav, aside (complementary), main, footer (contentinfo).
// The skip link lets keyboard users jump past the navigation straight to the content.
function AppLayout() {
  return (
    <div className="layout">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <NavBar />
      <Notifications />
      <div className="layout__body">
        <Sidebar />
        <main id="main-content" className="layout__main" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default AppLayout;
