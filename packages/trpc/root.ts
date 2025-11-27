import { router } from './trpc';
import { eventsRouter } from './routers/events';
import { savedDatesRouter } from './routers/saved-dates';


export const appRouter = router({
  events: eventsRouter,
  savedDates: savedDatesRouter,
});

export type AppRouter = typeof appRouter;
