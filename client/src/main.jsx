import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { AppProvider } from './context/AppProvider.jsx';
import './index.css';
import './styles/forms.css';

// AppProvider wraps the whole tree, so every component can reach shared state.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>,
);
