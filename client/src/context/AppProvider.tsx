import { createContext, useContext, useState, type ReactNode } from 'react';

export interface CurrentUser {
  id: number;
  name: string;
  role: 'admin' | 'sales';
}

// After Lab 9 this context holds only the signed-in user. Filters and
// notifications moved to the store; customer records live in the query cache.
interface AppContextValue {
  currentUser: CurrentUser;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser] = useState<CurrentUser>({ id: 1, name: 'Demo Admin', role: 'admin' });
  return <AppContext.Provider value={{ currentUser }}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (context === null) {
    throw new Error('useAppContext must be used inside <AppProvider>.');
  }
  return context;
}
