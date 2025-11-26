'use client';

import React, { useMemo, useCallback } from 'react';
import Image from 'next/image';
import { DayColumn } from './DayColumn';
import { addDays, format } from 'date-fns';
import type { WeatherData } from '../lib/service/weather-service';

interface ComparisonViewProps {
  currentDate: Date;
  weatherData: WeatherData | undefined;
  timeRange: 'morning' | 'afternoon' | 'evening';
  onNextWeek: () => void;
  onPrevWeek: () => void;
}

export function ComparisonView({ currentDate, weatherData, timeRange, onNextWeek, onPrevWeek }: ComparisonViewProps) {
  // Helper to get hourly data based on time range
  const getHourlyData = useCallback((baseTemp: number, baseHumidity: number) => {
    const hours = timeRange === 'morning' ? [8, 9, 10, 11, 12] 
                : timeRange === 'afternoon' ? [12, 13, 14, 15, 16, 17] 
                : [17, 18, 19, 20, 21];
    
    return hours.map(h => ({
      datetime: `${h}:00`,
      temp: baseTemp + Math.sin(h) * 5, // Mock variation
      humidity: baseHumidity + Math.sin(h) * 10,
      windSpeed: 10 + Math.random() * 10,
      rainChance: Math.random() * 30
    }));
  }, [timeRange]);

  // Extract weather data for current date and next week date
  const currentDateStr = format(currentDate, 'yyyy-MM-dd');
  const nextWeekDateStr = format(addDays(currentDate, 7), 'yyyy-MM-dd');

  const currentDayWeather = useMemo(() => {
    return weatherData?.days.find(d => d.datetime === currentDateStr);
  }, [weatherData, currentDateStr]);

  const nextWeekDayWeather = useMemo(() => {
    return weatherData?.days.find(d => d.datetime === nextWeekDateStr);
  }, [weatherData, nextWeekDateStr]);

  // Prepare data for DayColumn components
  const currentDayData = useMemo(() => {
    if (currentDayWeather) {
      return {
        temp: currentDayWeather.temp,
        condition: currentDayWeather.conditions,
        windSpeed: currentDayWeather.windspeed ?? 10,
        rainChance: currentDayWeather.precipprob ?? 0,
        hourly: getHourlyData(currentDayWeather.temp, currentDayWeather.humidity)
      };
    }
    // Fallback to defaults if data not available
    return {
      temp: 71,
      condition: 'Sunny',
      windSpeed: 10,
      rainChance: 0,
      hourly: getHourlyData(71, 50)
    };
  }, [currentDayWeather, getHourlyData]);

  const nextWeekData = useMemo(() => {
    if (nextWeekDayWeather) {
      return {
        temp: nextWeekDayWeather.temp,
        condition: nextWeekDayWeather.conditions,
        windSpeed: nextWeekDayWeather.windspeed ?? 10,
        rainChance: nextWeekDayWeather.precipprob ?? 0,
        hourly: getHourlyData(nextWeekDayWeather.temp, nextWeekDayWeather.humidity)
      };
    }
    // Fallback to defaults if data not available
    return {
      temp: 62,
      condition: 'Cloudy',
      windSpeed: 15,
      rainChance: 20,
      hourly: getHourlyData(62, 60)
    };
  }, [nextWeekDayWeather, getHourlyData]);

  const legendData = [
    { label: 'Temperature (°F)', color: '#0ea5e9' },
    { label: 'Wind Speed (mph)', color: '#22c55e' },
    { label: 'Rain Chance (%)', color: '#ef4444' }
  ];

  return (
    <div className="flex flex-col items-center w-full max-w-6xl mx-auto px-4">
      {/* Shared Legend */}
      <div className="flex items-center justify-center gap-4 md:gap-8 mb-6 flex-wrap">
        {legendData.map((item) => (
          <div key={item.label} className="flex items-center gap-2 md:gap-4">
            <svg width="24" height="3" className="flex-shrink-0">
              <line
                x1="0"
                y1="1.5"
                x2="24"
                y2="1.5"
                stroke={item.color}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Mobile: flex-col, Desktop: grid-cols-2 */}
      <div className="relative w-full">
        <button 
          onClick={onPrevWeek}
          className="absolute left-0 top-1/2 -translate-y-1/2 p-2 md:p-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors z-10"
          aria-label="Previous week"
        >
          <Image src="/arrow_back.svg" alt="Previous week" width={32} height={32} className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 comparison-grid gap-6 md:gap-8 px-10 md:px-16 w-full">
          <div className="w-full">
            <DayColumn 
              date={currentDate} 
              data={currentDayData} 
              timeRange={timeRange} 
            />
          </div>
          <div className="w-full">
            <DayColumn 
              date={addDays(currentDate, 7)} 
              isNextWeek 
              data={nextWeekData} 
              timeRange={timeRange} 
            />
          </div>
        </div>

        <button 
          onClick={onNextWeek}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-2 md:p-4 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors z-10"
          aria-label="Next week"
        >
          <Image src="/arrow_forward.svg" alt="Next week" width={32} height={32} className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </div>
    </div>
  );
}
