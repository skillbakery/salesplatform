// Supplied with Lab 9, updated in Lab 17 for the AuthProvider. Renders a component
// inside the same providers the app uses, with a fresh cache and store per test.
import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { AuthProvider } from '../context/AuthProvider.tsx';
import { makeStore } from '../store/index.ts';

export function renderWithProviders(ui: ReactElement, { route = '/' }: { route?: string } = {}) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const store = makeStore();
  const result = render(
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>
          <AuthProvider>{ui}</AuthProvider>
        </MemoryRouter>
      </Provider>
    </QueryClientProvider>,
  );
  return { ...result, store, queryClient };
}
