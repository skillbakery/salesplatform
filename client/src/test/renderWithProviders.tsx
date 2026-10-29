// Supplied with Lab 9. Renders a component inside the same providers the app uses,
// with a fresh query cache and a fresh store per test so tests never share state.
import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { AppProvider } from '../context/AppProvider.tsx';
import { makeStore } from '../store/index.ts';

export function renderWithProviders(ui: ReactElement, { route = '/' }: { route?: string } = {}) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const store = makeStore();
  const result = render(
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>
          <AppProvider>{ui}</AppProvider>
        </MemoryRouter>
      </Provider>
    </QueryClientProvider>,
  );
  return { ...result, store, queryClient };
}
