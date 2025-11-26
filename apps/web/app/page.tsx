import React, { Suspense } from 'react';
import { WeatherDashboard } from '../components/WeatherDashboard';

export default function Home() {
  return (
    <Suspense fallback={<WeatherLoadingFallback />}>
      <WeatherDashboard />
    </Suspense>
  );
}

function WeatherLoadingFallback() {
  return (
    <div className="min-h-screen bg-gray-900 flex">
      <div className="w-16 bg-gray-900"></div>
      <div className="flex-1 p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-16 bg-gray-800 rounded-lg"></div>
          <div className="h-64 bg-gray-800 rounded-lg"></div>
          <div className="grid grid-cols-2 gap-6">
            <div className="h-64 bg-gray-800 rounded-lg"></div>
            <div className="h-64 bg-gray-800 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
