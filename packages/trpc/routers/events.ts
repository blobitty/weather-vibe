import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db, events } from '@weather-vibe/db';

export const eventsRouter = router({
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(1),
        location: z.string().min(1),
        dayOfWeek: z.number().min(0).max(6),
        startTime: z.string(),
        endTime: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      return await db.insert(events).values(input).returning();
    }),
  getAll: publicProcedure.query(async () => {
    return await db.select().from(events);
  }),
});
