import { useQuery, type UseQueryResult, type UseQueryOptions } from '@tanstack/react-query';
import type { WeatherData } from '../lib/service/weather-service';
import { format } from 'date-fns';

interface UseWeatherParams {
  location: string;
  startDate: Date;
  endDate: Date;
  enabled?: boolean;
}

export function useWeather({ location, startDate, endDate, enabled = true }: UseWeatherParams): UseQueryResult<WeatherData, Error> {
  const queryOptions: UseQueryOptions<WeatherData, Error> = {
    queryKey: ['weather', location, format(startDate, 'yyyy-MM-dd'), format(endDate, 'yyyy-MM-dd')],
    queryFn: async (): Promise<WeatherData> => {
      const params = new URLSearchParams({
        location,
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
      });
      
      const res = await fetch(`/api/weather?${params}`);
      if (!res.ok) throw new Error('Failed to fetch weather');
      return (await res.json()) as WeatherData;
    },
    enabled,
    staleTime: 1000 * 60 * 10, // 10 minutes
    cacheTime: 1000 * 60 * 30, // 30 minutes
  };
  
  return useQuery(queryOptions);
}

