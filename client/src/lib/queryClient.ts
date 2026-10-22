import { QueryClient } from '@tanstack/react-query';

// Supplied with Lab 8. One query client for the whole application.
// staleTime: cached data counts as fresh for 30 seconds, so revisiting a page
// inside that window is served from the cache with no new request.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
