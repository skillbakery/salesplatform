import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import App from './App.jsx';
import { AuthProvider } from './context/AuthProvider.tsx';
import { queryClient } from './lib/queryClient.ts';
import { store } from './store/index.ts';
import './index.css';
import './styles/forms.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
);
