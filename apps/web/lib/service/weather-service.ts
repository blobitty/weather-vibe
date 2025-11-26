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
  }[];
}

interface WeatherApiResponse {
  days: {
    datetime: string;
    temp: number;
    humidity: number;
    conditions: string;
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

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch weather data: ${response.statusText}`);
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
    })),
  };
}
