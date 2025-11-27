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
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
      
      try {
        const res = await fetch(`/api/weather?${params}`, {
          signal: controller.signal,
        });
        
        clearTimeout(timeoutId);
        
        if (!res.ok) {
          // Try to extract error message from response
          let errorMessage = `Failed to fetch weather (${res.status})`;
          try {
            const errorData = await res.json();
            if (errorData?.error) {
              errorMessage = `${errorMessage}: ${errorData.error}`;
            }
          } catch {
            // If JSON parsing fails, use status text
            errorMessage = `${errorMessage}: ${res.statusText}`;
          }
          throw new Error(errorMessage);
        }
        
        return (await res.json()) as WeatherData;
      } catch (error) {
        clearTimeout(timeoutId);
        if (error instanceof Error) {
          if (error.name === 'AbortError') {
            throw new Error('Request timeout: Weather API took too long to respond');
          }
          throw error;
        }
        throw new Error('Unknown error occurred while fetching weather');
      }
    },
    enabled,
    staleTime: 1000 * 60 * 15, // 15 minutes - weather data doesn't change frequently
    cacheTime: 1000 * 60 * 60, // 60 minutes - keep in cache longer to reduce API calls
    retry: (failureCount, error) => {
      // Retry up to 3 times for network errors or 5xx errors
      if (failureCount >= 3) return false;
      
      // Don't retry on 4xx errors (client errors) or 429 (rate limit)
      if (error.message.includes('400') || error.message.includes('401') || 
          error.message.includes('403') || error.message.includes('404') ||
          error.message.includes('429')) {
        return false;
      }
      
      // Retry on network errors, timeouts, or 5xx errors
      return true;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000), // Exponential backoff, max 10s
  };
  
  return useQuery(queryOptions);
}

