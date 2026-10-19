import Header from './components/layout/Header.jsx';
import NavBar from './components/layout/NavBar.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import Footer from './components/layout/Footer.jsx';
import Notifications from './components/layout/Notifications.jsx';
import DashboardPage from './components/dashboard/DashboardPage.jsx';
import './App.css';

import { AppProvider } from './context/AppProvider.jsx';

// App only assembles the page frame; every piece lives in its own file.
function App() {
  return (
    <AppProvider>
      <div className="layout">
        <Header />
        <NavBar />
        <Notifications />
        <div className="layout__body">
          <Sidebar />
          <main className="layout__main">
            <DashboardPage />
          </main>
        </div>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;
