'use client';

import React from 'react';

interface TimeSelectorProps {
  dayOfWeek: number;
  setDayOfWeek: (day: number) => void;
  timeRange: string;
  setTimeRange: (range: string) => void;
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const RANGES = ['Morning', 'Afternoon', 'Evening'];

export function TimeSelector({ dayOfWeek, setDayOfWeek, timeRange, setTimeRange }: TimeSelectorProps) {
  return (
    <div className="flex items-center space-x-4">
      <div className="flex items-center space-x-1">
        <span className="material-icons text-gray-700 dark:text-gray-300">schedule</span>
        <select
          value={dayOfWeek}
          onChange={(e) => setDayOfWeek(Number(e.target.value))}
          className="bg-transparent font-medium text-gray-800 dark:text-gray-100 outline-none cursor-pointer"
        >
          {DAYS.map((day, index) => (
            <option key={day} value={index} className="text-black">
              Every {day}
            </option>
          ))}
        </select>
      </div>
      
      <select
        value={timeRange}
        onChange={(e) => setTimeRange(e.target.value)}
        className="bg-transparent font-medium text-gray-800 dark:text-gray-100 outline-none cursor-pointer"
      >
        {RANGES.map((range) => (
          <option key={range} value={range} className="text-black">
            {range}
          </option>
        ))}
      </select>
    </div>
  );
}
