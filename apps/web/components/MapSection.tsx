'use client';

import React from 'react';
import { LightGlassContainer } from './LightGlassContainer';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';

interface MapSectionProps {
  city: string;
  country: string;
  temperature: number;
  condition: string;
  humidity: number;
}

export function MapSection({
  city,
  country,
  temperature,
  condition,
  humidity,
}: MapSectionProps) {
  return (
    <LightGlassContainer className="rounded-3xl h-[300px] lg:h-[400px]" contentClassName="p-6 lg:p-8">
      <div className="absolute top-3 right-3 lg:top-4 lg:right-4 z-10">
        <Button 
          variant="ghost" 
          size="icon"
          className="w-7 h-7 lg:w-8 lg:h-8 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white"
        >
          <span className="material-icons text-xs lg:text-sm">fullscreen</span>
        </Button>
      </div>
      
      {/* Map placeholder - In a real app, you'd use a map library like Leaflet or Google Maps */}
      <div className="relative w-full h-full bg-gray-900 rounded-lg overflow-hidden">
        {/* Simple map representation */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
          {/* Europe outline placeholder */}
          <svg viewBox="0 0 400 300" className="w-full h-full opacity-50">
            <path
              d="M 100 150 Q 150 100 200 120 T 300 130 Q 320 140 350 150 L 340 200 Q 300 220 250 210 T 150 200 Z"
              fill="rgba(59, 130, 246, 0.1)"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="2"
            />
          </svg>
        </div>
        
        {/* Location Pin */}
        <TooltipProvider>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="cursor-pointer">
                  <span className="material-icons text-red-500 text-3xl drop-shadow-lg">
                    location_on
                  </span>
                </div>
              </TooltipTrigger>
              <TooltipContent className="bg-gray-800 border-gray-700 text-white min-w-[200px]">
                <p className="text-white font-semibold">{city}, {country}</p>
                <p className="text-gray-300 text-sm">{temperature}° {condition}</p>
                <p className="text-gray-400 text-xs">{humidity}% humidity</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </div>
    </LightGlassContainer>
  );
}

