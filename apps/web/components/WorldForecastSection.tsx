'use client';

import React from 'react';
import { LightGlassContainer } from './LightGlassContainer';

interface CityForecast {
  city: string;
  country: string;
  high: number;
  low: number;
  icon: string;
}

interface WorldForecastSectionProps {
  cities: CityForecast[];
}

export function WorldForecastSection({ cities }: WorldForecastSectionProps) {
  return (
    <div>
      <h2 className="text-lg lg:text-xl font-bold text-white mb-3 lg:mb-4">World forecast</h2>
      <div className="flex space-x-4 overflow-x-auto pb-4 -mx-2 px-2 scrollbar-hide">
        {/* Add City Card */}
        <LightGlassContainer className="flex-shrink-0 w-48 h-56 rounded-3xl group cursor-pointer" contentClassName="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-600 hover:border-white/50 transition-colors">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-white/10 transition-colors">
            <span className="material-icons text-3xl text-gray-400 group-hover:text-white">add</span>
          </div>
          <p className="text-gray-400 text-sm text-center font-medium group-hover:text-white transition-colors">
            Add city
          </p>
        </LightGlassContainer>

        {/* City Cards */}
        {cities.map((city, index) => (
          <LightGlassContainer
            key={index}
            className="flex-shrink-0 w-48 h-56 rounded-3xl group"
            contentClassName="p-6 flex flex-col justify-between relative overflow-hidden hover:bg-white/5 transition-colors"
          >
            {/* Background Icon */}
            <div className="absolute -right-4 -top-4 text-8xl opacity-10 group-hover:opacity-20 transition-opacity rotate-12">
              {city.icon}
            </div>
            
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="material-icons text-white/60 text-sm">location_on</span>
                <p className="text-gray-400 text-xs uppercase tracking-wider font-bold">{city.country}</p>
              </div>
              <h3 className="text-white font-bold text-xl">{city.city}</h3>
            </div>
            
            <div>
              <div className="text-4xl mb-2">{city.icon}</div>
              <div className="text-white text-2xl font-bold">
                {city.high}° <span className="text-gray-500 text-lg font-normal">/ {city.low}°</span>
              </div>
            </div>
          </LightGlassContainer>
        ))}
      </div>
    </div>
  );
}

