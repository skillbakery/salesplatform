import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx';
import { AppProvider } from './context/AppProvider.tsx';
import { queryClient } from './lib/queryClient.ts';
import './index.css';
import './styles/forms.css';

// QueryClientProvider makes the shared cache available to every component.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppProvider>
          <App />
        </AppProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
