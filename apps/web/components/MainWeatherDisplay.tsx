'use client';

import React from 'react';
import { LightGlassContainer } from './LightGlassContainer';
import { formatTime12Hour } from '../utils/time-format';

interface HourlyForecast {
  time: string;
  temp: number;
  icon: string;
}

interface MainWeatherDisplayProps {
  city: string;
  country: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  hourlyForecast: HourlyForecast[];
}

export function MainWeatherDisplay({
  city,
  country,
  temperature,
  condition,
  humidity,
  windSpeed,
  hourlyForecast,
}: MainWeatherDisplayProps) {
  const getWeatherIcon = (condition: string) => {
    const lower = condition.toLowerCase();
    if (lower.includes('sun') || lower.includes('clear')) return '☀️';
    if (lower.includes('cloud')) return '☁️';
    if (lower.includes('rain')) return '🌧️';
    if (lower.includes('snow')) return '❄️';
    return '⛅';
  };

  return (
    <LightGlassContainer className="rounded-3xl">
      {/* Top Section - Single Row */}
      <div className="flex flex-col xl:flex-row items-center justify-between gap-8 mb-12">
        {/* Icon */}
        <div className="text-7xl lg:text-8xl flex-shrink-0 drop-shadow-2xl filter brightness-110">
          {getWeatherIcon(condition)}
        </div>

        {/* City & Country */}
        <div className="flex flex-col items-center xl:items-start text-center xl:text-left min-w-[140px]">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-1">{city}</h1>
          <p className="text-gray-300 text-lg">{country}</p>
        </div>

        {/* Temperature */}
        <div className="flex flex-col items-center text-center min-w-[120px]">
          <div className="text-4xl lg:text-5xl font-bold text-white mb-1">+{temperature}°</div>
          <p className="text-gray-300 text-lg">Temperature</p>
        </div>

        {/* Humidity */}
        <div className="flex flex-col items-center text-center min-w-[100px]">
          <div className="text-4xl lg:text-5xl font-bold text-white mb-1">
            {humidity}<span className="text-2xl align-top">%</span>
          </div>
          <p className="text-gray-300 text-lg">Humidity</p>
        </div>

        {/* Wind Speed */}
        <div className="flex flex-col items-center text-center min-w-[120px]">
          <div className="text-4xl lg:text-5xl font-bold text-white mb-1">
            {windSpeed}<span className="text-xl align-baseline ml-1">km/h</span>
          </div>
          <p className="text-gray-300 text-lg">Wind speed</p>
        </div>
      </div>

      {/* Hourly Forecast */}
      <div className="relative">
        {/* Fade masks for scrolling */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-gray-900/20 to-transparent z-10 pointer-events-none rounded-l-3xl"></div>
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-gray-900/20 to-transparent z-10 pointer-events-none rounded-r-3xl"></div>
        
        <div className="flex space-x-4 overflow-x-auto pb-4 pt-2 px-2 scrollbar-hide snap-x">
          {hourlyForecast.map((hour, index) => (
            <div
              key={index}
              className={`flex flex-col items-center justify-between space-y-4 min-w-[80px] h-[160px] rounded-[2.5rem] py-6 px-2 flex-shrink-0 snap-start transition-all duration-300 ${
                index === 0 
                  ? 'bg-gradient-to-b from-gray-600 to-gray-800 text-white shadow-lg scale-105 border border-white/10' 
                  : 'bg-[#E0F7FA] text-gray-800 hover:bg-[#B2EBF2]'
              }`}
            >
              <div className="text-sm font-medium opacity-80">{formatTime12Hour(hour.time)}</div>
              <div className="text-3xl filter drop-shadow-sm">{hour.icon}</div>
              <div className="font-bold text-xl">{hour.temp}°</div>
            </div>
          ))}
        </div>
      </div>
    </LightGlassContainer>
  );
}

