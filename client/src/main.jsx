import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import App from './App.jsx';
import { AppProvider } from './context/AppProvider.tsx';
import { queryClient } from './lib/queryClient.ts';
import { store } from './store/index.ts';
import './index.css';
import './styles/forms.css';

// Two different homes for two different kinds of state:
// QueryClientProvider -> server data cache; Provider -> client-state store.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <BrowserRouter>
          <AppProvider>
            <App />
          </AppProvider>
        </BrowserRouter>
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
);
