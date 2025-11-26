import { format } from 'date-fns';
import { env } from '../env'

const BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

export interface WeatherData {
  days: {
    datetime: string;
    temp: number;
    humidity: number;
    conditions: string;
    description: string;
    windspeed?: number;
    precipprob?: number;
  }[];
}

interface WeatherApiResponse {
  days: {
    datetime: string;
    temp: number;
    humidity: number;
    conditions: string;
    windspeed?: number;
    precipprob?: number;
    [key: string]: unknown;
  }[];
  [key: string]: unknown;
}

export async function getWeather(location: string, startDate: Date, endDate: Date): Promise<WeatherData> {
  const key = env.NEXT_PUBLIC_VISUAL_CROSSING_KEY;
  if (!key) {
    throw new Error('VISUAL_CROSSING_KEY is not set');
  }

  const start = format(startDate, 'yyyy-MM-dd');
  const end = format(endDate, 'yyyy-MM-dd');

  const url = `${BASE_URL}/${encodeURIComponent(location)}/${start}/${end}?key=${key}&unitGroup=us`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

  let response: Response;
  try {
    response = await fetch(url, {
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      // Try to extract more detailed error information
      let errorMessage = `Failed to fetch weather data: ${response.status} ${response.statusText}`;
      try {
        const errorData = await response.json();
        if (errorData?.message) {
          errorMessage = `${errorMessage} - ${errorData.message}`;
        }
      } catch {
        // If JSON parsing fails, use status text only
      }
      throw new Error(errorMessage);
    }
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timeout: Weather API took too long to respond');
      }
      throw error;
    }
    throw new Error('Unknown error occurred while fetching weather data');
  }

  const data = await response.json() as WeatherApiResponse;

  // Transform API response to match WeatherData interface
  return {
    days: data.days.map(day => ({
      datetime: day.datetime,
      temp: day.temp,
      humidity: day.humidity,
      conditions: day.conditions,
      description: day.conditions, // Map conditions to description
      windspeed: typeof day.windspeed === 'number' ? day.windspeed : undefined,
      precipprob: typeof day.precipprob === 'number' ? day.precipprob : undefined,
    })),
  };
}
