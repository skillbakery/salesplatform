import { Outlet } from 'react-router';
import Header from './Header.jsx';
import NavBar from './NavBar.jsx';
import Sidebar from './Sidebar.jsx';
import Footer from './Footer.jsx';
import Notifications from './Notifications.jsx';

// Layout route: the frame persists while <Outlet /> swaps the current page.
function AppLayout() {
  return (
    <div className="layout">
      <Header />
      <NavBar />
      <Notifications />
      <div className="layout__body">
        <Sidebar />
        <main className="layout__main">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default AppLayout;
