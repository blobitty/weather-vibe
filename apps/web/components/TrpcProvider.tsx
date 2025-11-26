'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import React, { useState } from 'react';
import { trpc } from '../utils/trpc';
import { getQueryClientForServer } from '../lib/query-client';
import superjson from 'superjson';

export function TrpcProvider({ children, queryClient }: { children: React.ReactNode; queryClient?: QueryClient }) {
  const [clientQueryClient] = useState(() => queryClient ?? getQueryClientForServer());
  const [trpcClient] = useState(() =>
    trpc.createClient({
      transformer: superjson,
      links: [
        httpBatchLink({
          url: typeof window !== 'undefined' 
            ? `${window.location.origin}/api/trpc`
            : 'http://localhost:3000/api/trpc',
        }),
      ],
    })
  );

  return (
    <trpc.Provider client={trpcClient} queryClient={clientQueryClient}>
      <QueryClientProvider client={clientQueryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
}
