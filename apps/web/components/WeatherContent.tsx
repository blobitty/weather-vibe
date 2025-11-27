'use client';

import React from 'react';
import { LightGlassContainer } from './LightGlassContainer';
import { LocationPicker } from './LocationPicker';
import { TimeSelector } from './TimeSelector';
import { WeatherCard } from './WeatherCard';
import { format, addDays, startOfWeek } from 'date-fns';
import { useWeather } from '../hooks/useWeather';
import type { WeatherData } from '../lib/service/weather-service';

interface WeatherContentProps {
  initialLocation: string;
  initialDayOfWeek: number;
  initialTimeRange: string;
}

export function WeatherContent({ 
  initialLocation, 
  initialDayOfWeek, 
  initialTimeRange 
}: WeatherContentProps) {
  const [location, setLocation] = React.useState(initialLocation);
  const [debouncedLocation, setDebouncedLocation] = React.useState(initialLocation);
  const [dayOfWeek, setDayOfWeek] = React.useState(initialDayOfWeek);
  const [timeRange, setTimeRange] = React.useState(initialTimeRange);

  // Debounce location changes to prevent rapid API calls
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedLocation(location);
    }, 500); // 500ms debounce for location

    return () => clearTimeout(timer);
  }, [location]);

  // Calculate dates for this week and next week
  const today = new Date();
  const startOfCurrentWeek = startOfWeek(today);
  const thisWeekDate = addDays(startOfCurrentWeek, dayOfWeek);
  const nextWeekDate = addDays(thisWeekDate, 7);

  // Use TanStack Query for weather data
  const { data: weatherData, isLoading } = useWeather({
    location: debouncedLocation,
    startDate: today,
    endDate: addDays(today, 14),
  });

  // Filter data for the specific days
  const typedWeatherData = weatherData as WeatherData | undefined;
  const thisWeekWeather = typedWeatherData?.days.find(
    (d) => d.datetime === format(thisWeekDate, 'yyyy-MM-dd')
  );
  const nextWeekWeather = typedWeatherData?.days.find(
    (d) => d.datetime === format(nextWeekDate, 'yyyy-MM-dd')
  );

  // Chart data
  const chartData = typedWeatherData?.days.slice(0, 7).map((d) => ({
    datetime: d.datetime,
    temp: d.temp,
    humidity: d.humidity
  })) || [];

  return (
    <div className="w-full max-w-4xl mt-8 space-y-8">
      <LightGlassContainer contentClassName="flex flex-col md:flex-row justify-between items-center">
        <LocationPicker location={location} setLocation={setLocation} />
        <TimeSelector
          dayOfWeek={dayOfWeek}
          setDayOfWeek={setDayOfWeek}
          timeRange={timeRange}
          setTimeRange={setTimeRange}
        />
      </LightGlassContainer>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* This Week */}
        <WeatherCard
          title={`This ${format(thisWeekDate, 'EEEE')} the ${format(thisWeekDate, 'do')}`}
          weather={thisWeekWeather}
          chartData={chartData}
          isLoading={isLoading}
          titleColor="text-red-500"
        />

        {/* Next Week */}
        <WeatherCard
          title={`Next ${format(nextWeekDate, 'EEEE')} the ${format(nextWeekDate, 'do')}`}
          weather={nextWeekWeather}
          chartData={chartData}
          isLoading={isLoading}
          titleColor="text-gray-800 dark:text-white"
        />
      </div>
    </div>
  );
}

function WeatherLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {[1, 2].map((i) => (
        <LightGlassContainer key={i}>
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-12 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
            <div className="h-48 bg-gray-300 dark:bg-gray-700 rounded"></div>
          </div>
        </LightGlassContainer>
      ))}
    </div>
  );
}

