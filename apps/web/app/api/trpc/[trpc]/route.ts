import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { appRouter } from '@weather-vibe/trpc';

const handler = (req: Request) =>
  fetchRequestHandler({
    endpoint: '/api/trpc',
    req,
    router: appRouter,
    createContext: () => ({}),
    onError: ({ error, path }) => {
      console.error(`❌ tRPC Error on '${path}':`, error);
    },
  });

export { handler as GET, handler as POST };
