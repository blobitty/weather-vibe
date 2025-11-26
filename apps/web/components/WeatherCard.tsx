'use client';

import React from 'react';
import { LightGlassContainer } from './LightGlassContainer';
import { WeatherChart } from './WeatherChart';

interface WeatherCardProps {
  title: string;
  weather?: {
    datetime: string;
    temp: number;
    humidity: number;
    conditions: string;
    description: string;
  };
  chartData: {
    datetime: string;
    temp: number;
    humidity: number;
  }[];
  isLoading: boolean;
  titleColor?: string;
}

export function WeatherCard({ 
  title, 
  weather, 
  chartData, 
  isLoading,
  titleColor = 'text-gray-800 dark:text-white'
}: WeatherCardProps) {
  return (
    <LightGlassContainer>
      <h2 className={`text-2xl font-bold mb-4 ${titleColor}`}>
        {title}
      </h2>
      {isLoading ? (
        <p>Loading...</p>
      ) : weather ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <span className="text-4xl">{weather.temp}°F</span>
            <span className="text-lg text-gray-600 dark:text-gray-300 capitalize">
              {weather.conditions}
            </span>
          </div>
          <p className="text-sm text-gray-500">{weather.description}</p>
          <WeatherChart data={chartData} />
        </div>
      ) : (
        <p>No data available</p>
      )}
    </LightGlassContainer>
  );
}

