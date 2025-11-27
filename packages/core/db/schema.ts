import { pgTable, serial, text, timestamp, integer } from 'drizzle-orm/pg-core';

export const events = pgTable('events', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  location: text('location').notNull(), // Arbitrary location string
  dayOfWeek: integer('day_of_week').notNull(), // 0-6 (Sunday-Saturday)
  startTime: text('start_time').notNull(), // HH:mm format
  endTime: text('end_time').notNull(), // HH:mm format
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const savedWeatherDates = pgTable('saved_weather_dates', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(), // Privy user ID
  date: text('date').notNull(), // The date that was saved (ISO date string: yyyy-MM-dd)
  location: text('location').notNull(), // Location string
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
