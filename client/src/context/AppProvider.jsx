import { createContext, useCallback, useContext, useState } from 'react';
import { initialCustomers } from '../data/sampleData.js';

// One context object for application-wide state. Components never import the
// raw context - they call useAppContext() so a missing provider fails loudly.
const AppContext = createContext(null);

let nextNotificationId = 1;

export function AppProvider({ children }) {
  const [currentUser] = useState({ id: 1, name: 'Demo Admin', role: 'admin' });
  const [customers, setCustomers] = useState(initialCustomers);
  const [filters, setFilters] = useState({ period: 'month', search: '' });
  const [notifications, setNotifications] = useState([]);

  // useCallback keeps these functions identical between renders, so effects
  // that depend on them do not restart on every render.
  const notify = useCallback((message, type = 'success') => {
    const id = nextNotificationId++;
    setNotifications((list) => [...list, { id, message, type }]);
  }, []);

  const dismiss = useCallback((id) => {
    setNotifications((list) => list.filter((n) => n.id !== id));
  }, []);

  const value = {
    currentUser,
    customers,
    setCustomers,
    filters,
    setFilters,
    notifications,
    notify,
    dismiss,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === null) {
    throw new Error('useAppContext must be used inside <AppProvider>.');
  }
  return context;
}
