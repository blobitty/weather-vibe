import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db, savedWeatherDates } from '@weather-vibe/db';
import { eq, and, desc } from 'drizzle-orm';

export const savedDatesRouter = router({
  save: publicProcedure
    .input(
      z.object({
        userId: z.string().min(1),
        date: z.string(), // ISO date string
        location: z.string().min(1),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Check if this date/location combination already exists for this user
        const existing = await db
          .select()
          .from(savedWeatherDates)
          .where(
            and(
              eq(savedWeatherDates.userId, input.userId),
              eq(savedWeatherDates.date, input.date),
              eq(savedWeatherDates.location, input.location)
            )
          )
          .limit(1);

        if (existing.length > 0) {
          return existing[0]; // Return existing record if already saved
        }

        const result = await db.insert(savedWeatherDates).values({
          userId: input.userId,
          date: input.date,
          location: input.location,
        }).returning();
        
        return result[0];
      } catch (error) {
        console.error('Error saving date:', error);
        throw new Error(`Failed to save date: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }),

  getAll: publicProcedure
    .input(
      z.object({
        userId: z.string().min(1),
      })
    )
    .query(async ({ input }) => {
      try {
        return await db
          .select()
          .from(savedWeatherDates)
          .where(eq(savedWeatherDates.userId, input.userId))
          .orderBy(desc(savedWeatherDates.createdAt));
      } catch (error) {
        console.error('Error fetching saved dates:', error);
        // If table doesn't exist, return empty array instead of crashing
        if (error instanceof Error && error.message.includes('does not exist')) {
          return [];
        }
        throw new Error(`Failed to fetch saved dates: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }),

  delete: publicProcedure
    .input(
      z.object({
        userId: z.string().min(1),
        id: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      await db
        .delete(savedWeatherDates)
        .where(
          and(
            eq(savedWeatherDates.id, input.id),
            eq(savedWeatherDates.userId, input.userId)
          )
        );
      return { success: true };
    }),
});

