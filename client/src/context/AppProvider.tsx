import { createContext, useCallback, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import type { Period } from '../types/models.ts';

export interface CurrentUser {
  id: number;
  name: string;
  role: 'admin' | 'sales';
}

export interface FilterState {
  period: Period;
  search: string;
}

export type NotificationType = 'success' | 'error' | 'info';

export interface AppNotification {
  id: number;
  message: string;
  type: NotificationType;
}

// Customer records left this context in Lab 8: server data now lives in the
// query cache. The context keeps only client-side application state.
interface AppContextValue {
  currentUser: CurrentUser;
  filters: FilterState;
  setFilters: Dispatch<SetStateAction<FilterState>>;
  notifications: AppNotification[];
  notify: (message: string, type?: NotificationType) => void;
  dismiss: (id: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

let nextNotificationId = 1;

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser] = useState<CurrentUser>({ id: 1, name: 'Demo Admin', role: 'admin' });
  const [filters, setFilters] = useState<FilterState>({ period: 'month', search: '' });
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const notify = useCallback((message: string, type: NotificationType = 'success') => {
    const id = nextNotificationId++;
    setNotifications((list) => [...list, { id, message, type }]);
  }, []);

  const dismiss = useCallback((id: number) => {
    setNotifications((list) => list.filter((n) => n.id !== id));
  }, []);

  const value: AppContextValue = { currentUser, filters, setFilters, notifications, notify, dismiss };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (context === null) {
    throw new Error('useAppContext must be used inside <AppProvider>.');
  }
  return context;
}
