'use client';

import React, { useState } from 'react';
import { WeatherChart } from './WeatherChart';
import { format } from 'date-fns';
import { usePrivy } from '@privy-io/react-auth';
import { trpc } from '@/utils/trpc';
import { Button } from '@/components/ui/button';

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
  location: string;
  onSaveSuccess?: () => void;
}

export function DayColumn({ date, isNextWeek, data, timeRange, location, onSaveSuccess }: DayColumnProps) {
  const { authenticated, user } = usePrivy();
  const userId = user?.id || '';
  const [isSaving, setIsSaving] = useState(false);
  const utils = trpc.useUtils();

  const saveMutation = trpc.savedDates.save.useMutation({
    onSuccess: () => {
      setIsSaving(false);
      // Invalidate saved dates query to refresh the list
      utils.savedDates.getAll.invalidate({ userId });
      if (onSaveSuccess) {
        onSaveSuccess();
      }
    },
    onError: () => {
      setIsSaving(false);
    },
  });

  const handleSave = () => {
    if (!authenticated || !userId) {
      return;
    }
    setIsSaving(true);
    const dateString = format(date, 'yyyy-MM-dd');
    saveMutation.mutate({
      userId,
      date: dateString,
      location,
    });
  };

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
      <div className="flex items-center justify-between w-full">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 font-handwriting text-center flex-1">{title}</h2>
        {/* {authenticated && (
          <Button
            onClick={handleSave}
            disabled={isSaving}
            variant="ghost"
            size="sm"
            className="ml-4 text-purple-500 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20"
            title="Save this date"
          >
            {isSaving ? '💾 Saving...' : '💾 Save'}
          </Button>
        )} */}
      </div>
      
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
