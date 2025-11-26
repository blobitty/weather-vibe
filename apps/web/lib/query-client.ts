import { QueryClient } from '@tanstack/react-query';

const getQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 10, // 10 minutes
      },
    },
  });

let browserQueryClient: QueryClient | undefined = undefined;

export function getQueryClientForServer() {
  if (typeof window === 'undefined') {
    // Server: always make a new query client
    return getQueryClient();
  } else {
    // Browser: make a new query client if we don't already have one
    if (!browserQueryClient) browserQueryClient = getQueryClient();
    return browserQueryClient;
  }
}

