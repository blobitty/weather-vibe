'use client';

import React from 'react';
import { WeatherChart } from './WeatherChart';
import { format } from 'date-fns';

interface DayColumnProps {
  date: Date;
  isNextWeek?: boolean;
  data: {
    temp: number;
    condition: string;
    windSpeed: number;
    rainChance: number;
    hourly: {
      datetime: string;
      temp: number;
      humidity: number;
      windSpeed: number;
      rainChance: number;
    }[];
  };
  timeRange: 'morning' | 'afternoon' | 'evening';
}

export function DayColumn({ date, isNextWeek, data, timeRange }: DayColumnProps) {
  const title = isNextWeek 
    ? `Next ${format(date, 'EEEE')} the ${format(date, 'do')} of ${format(date, 'MMMM')}`
    : `This ${format(date, 'EEEE')} the ${format(date, 'do')} of ${format(date, 'MMMM')}`;

  const getWeatherIcon = (condition: string): string => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle') || lowerCondition.includes('shower')) {
      return '🌧️';
    }
    if (lowerCondition.includes('cloudy') || lowerCondition.includes('overcast') || lowerCondition.includes('cloud')) {
      return '☁️';
    }
    if (lowerCondition.includes('sunny') || lowerCondition.includes('clear')) {
      return '☀️';
    }
    if (lowerCondition.includes('snow') || lowerCondition.includes('sleet')) {
      return '❄️';
    }
    if (lowerCondition.includes('fog') || lowerCondition.includes('mist')) {
      return '🌫️';
    }
    if (lowerCondition.includes('storm') || lowerCondition.includes('thunder')) {
      return '⛈️';
    }
    // Default to sun if condition doesn't match any known patterns
    return '☀️';
  };

  const icon = getWeatherIcon(data.condition);

  return (
    <div className="flex flex-col items-center space-y-6 w-full">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 font-handwriting text-center">{title}</h2>
      
      <div className="flex flex-col items-center space-y-2">
        <div className="flex items-center space-x-4"> 
          <div className="flex flex-col">
            <span className="text-xl font-medium text-gray-700 dark:text-gray-200"> <span className="text-6xl">{icon }{}</span>
            {data.condition} {data.temp}°F</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">🍃 winds {data.windSpeed}mph</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">💧 {data.rainChance}% chance rain</span>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center">
        <WeatherChart data={data.hourly} timeRange={timeRange} />
      </div>
      
      <div className="text-center text-sm font-bold text-gray-500 uppercase tracking-wider">
        {timeRange}
      </div>
    </div>
  );
}
