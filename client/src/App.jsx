import Header from './components/layout/Header.jsx';
import NavBar from './components/layout/NavBar.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import Footer from './components/layout/Footer.jsx';
import DashboardPage from './components/dashboard/DashboardPage.jsx';

import './App.css';

// App only assembles the page frame; every piece lives in its own file.
function App() {
  return (
    <div className="layout">
      <Header />
      <NavBar />
      <div className="layout__body">
        <Sidebar />
        <main className="layout__main">
          <DashboardPage />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;
