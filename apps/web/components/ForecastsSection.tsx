'use client';

import React, { useState } from 'react';
import { format, addDays } from 'date-fns';
import { LightGlassContainer } from './LightGlassContainer';
import { Button } from '@/components/ui/button';

interface ForecastDay {
  date: Date;
  high: number;
  low: number;
  condition: string;
}

interface ForecastsSectionProps {
  forecasts: ForecastDay[];
}

export function ForecastsSection({ forecasts }: ForecastsSectionProps) {
  const [days, setDays] = useState<3 | 10>(3);
  const displayForecasts = forecasts.slice(0, days);

  const getWeatherIcon = (condition: string) => {
    const lower = condition.toLowerCase();
    if (lower.includes('sun') || lower.includes('clear')) return '☀️';
    if (lower.includes('cloud')) return '☁️';
    if (lower.includes('rain')) return '🌧️';
    if (lower.includes('snow')) return '❄️';
    return '⛅';
  };

  return (
    <LightGlassContainer className="rounded-3xl" contentClassName="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white">Forecasts</h2>
        <div className="flex space-x-1 bg-black/20 rounded-xl p-1">
          <Button
            onClick={() => setDays(3)}
            variant={days === 3 ? 'default' : 'ghost'}
            size="sm"
            className={`${
              days === 3
                ? 'bg-white text-gray-900 shadow-lg hover:bg-white/90'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            3 days
          </Button>
          <Button
            onClick={() => setDays(10)}
            variant={days === 10 ? 'default' : 'ghost'}
            size="sm"
            className={`${
              days === 10
                ? 'bg-white text-gray-900 shadow-lg hover:bg-white/90'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            10 days
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {displayForecasts.map((forecast, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="text-3xl flex-shrink-0">{getWeatherIcon(forecast.condition)}</div>
              <div>
                <p className="text-white font-medium text-lg">
                  {index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : format(forecast.date, 'EEE, d MMM')}
                </p>
                <p className="text-gray-400 text-sm capitalize">{forecast.condition}</p>
              </div>
            </div>
            <div className="text-white font-bold text-lg">
              <span className="text-white">+{forecast.high}°</span>
              <span className="text-gray-500 mx-2">/</span>
              <span className="text-gray-400">+{forecast.low}°</span>
            </div>
          </div>
        ))}
      </div>
    </LightGlassContainer>
  );
}

