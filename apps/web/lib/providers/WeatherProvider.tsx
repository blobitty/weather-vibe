import React from 'react';
import { getQueryClientForServer } from '../query-client';
import { prefetchWeather } from '../weather';
import { WeatherContent } from '../../components/WeatherContent';
import { addDays } from 'date-fns';

interface WeatherProviderProps {
  initialLocation?: string;
  initialDayOfWeek?: number;
  initialTimeRange?: string;
}

export async function WeatherProvider({
  initialLocation = 'San Francisco, CA',
  initialDayOfWeek = 5,
  initialTimeRange = 'Afternoon',
}: WeatherProviderProps) {
  const queryClient = getQueryClientForServer();
  const today = new Date();

  // Prefetch weather data on the server
  await prefetchWeather(
    queryClient,
    initialLocation,
    today,
    addDays(today, 14)
  );

  return (
    <WeatherContent
      initialLocation={initialLocation}
      initialDayOfWeek={initialDayOfWeek}
      initialTimeRange={initialTimeRange}
    />
  );
}

