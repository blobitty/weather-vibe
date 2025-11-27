import { QueryClient } from '@tanstack/react-query';
import type { WeatherData } from '../lib/service/weather-service';
import { getWeather } from '../lib/service/weather-service';
import { format } from 'date-fns';

export async function prefetchWeather(
  queryClient: QueryClient,
  location: string,
  startDate: Date,
  endDate: Date
) {
  await queryClient.prefetchQuery<WeatherData>({
    queryKey: ['weather', location, format(startDate, 'yyyy-MM-dd'), format(endDate, 'yyyy-MM-dd')],
    queryFn: async () => {
      // On the server, directly call the weather function instead of making HTTP request
      return await getWeather(location, startDate, endDate);
    },
    staleTime: 1000 * 60 * 15, // 15 minutes - matches useWeather hook
  });
}

