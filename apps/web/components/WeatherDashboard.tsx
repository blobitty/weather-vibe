'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './Header';
import { ComparisonView } from './ComparisonView';
import { SavedDatesSection } from './SavedDatesSection';
import { useWeather } from '../hooks/useWeather';
import { addDays, subDays, getDay } from 'date-fns';
import { Input } from '@/components/ui/input';
import { trpc } from '@/utils/trpc';

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function WeatherDashboard() {
  const [location, setLocation] = useState('New York City, NY');
  const [debouncedLocation, setDebouncedLocation] = useState('New York City, NY');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [debouncedDate, setDebouncedDate] = useState(currentDate);
  const [timeRange, setTimeRange] = useState<'morning' | 'afternoon' | 'evening'>('afternoon');
  const [selectedDay, setSelectedDay] = useState('Friday');
  
  // Calculate the date for the selected day of the week
  const getDateForDay = (dayName: string): Date => {
    const today = new Date();
    const dayIndex = DAYS_OF_WEEK.indexOf(dayName);
    const currentDayIndex = getDay(today); // 0 = Sunday, 1 = Monday, etc.
    
    // Calculate days to add to get to the selected day
    let daysToAdd = dayIndex - currentDayIndex;
    
    // If the day has already passed this week (or is today), get next week's occurrence
    if (daysToAdd <= 0) {
      daysToAdd += 7;
    }
    
    return addDays(today, daysToAdd);
  };

  // Initialize currentDate based on selectedDay
  useEffect(() => {
    const initialDate = getDateForDay(selectedDay);
    setCurrentDate(initialDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  // Handle day selection change
  const handleDayChange = (dayName: string) => {
    setSelectedDay(dayName);
    const newDate = getDateForDay(dayName);
    setCurrentDate(newDate);
  };
  
  // Debounce location changes to prevent rapid API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedLocation(location);
    }, 500); // 500ms debounce for location (longer than date since typing is slower)

    return () => clearTimeout(timer);
  }, [location]);

  // Debounce date changes to prevent rapid API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedDate(currentDate);
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [currentDate]);

  // Fetch a wider range to reduce API calls when navigating
  const startDate = useMemo(() => subDays(debouncedDate, 7), [debouncedDate]);
  const endDate = useMemo(() => addDays(debouncedDate, 21), [debouncedDate]);
  
  const { data: weatherData } = useWeather({
    location: debouncedLocation,
    startDate,
    endDate,
  });

  // Refetch saved dates when a save happens
  const utils = trpc.useUtils();

  const handleSaveSuccess = () => {
    // Trigger refetch of saved dates
    utils.savedDates.getAll.invalidate();
  };

  const handleNextWeek = () => {
    setCurrentDate(prev => addDays(prev, 7));
  };

  const handlePrevWeek = () => {
    setCurrentDate(prev => subDays(prev, 7));
  };

  const handleDateSelect = (date: Date) => {
    setCurrentDate(date);
    // Scroll to top to show the selected date
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-pink-50 dark:bg-gray-900 flex flex-col overflow-x-visible">
      <div className="w-full px-6 lg:px-8 py-4 overflow-x-visible">
        <Header />
        
        <div className="mt-8 mb-12 flex justify-between items-end pb-4 max-w-6xl mx-auto">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">📍</span>
            <Input 
              type="text" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="text-2xl font-bold border-none focus:ring-0 p-0 font-handwriting placeholder-gray-500 h-auto shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🕒</span>
              <select 
                className="font-bold text-lg border-none focus:ring-0 cursor-pointer"
                value={selectedDay}
                onChange={(e) => handleDayChange(e.target.value)}
              >
                {DAYS_OF_WEEK.map((day) => (
                  <option key={day} value={day}>
                    Every {day}
                  </option>
                ))}
              </select>
            </div>
            
            <select 
              className="font-bold text-lg border-none focus:ring-0 cursor-pointer text-gray-800 dark:text-gray-100"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as 'morning' | 'afternoon' | 'evening')}
            >
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
            </select>
          </div>
        </div>

        <ComparisonView 
          currentDate={currentDate}
          weatherData={weatherData}
          timeRange={timeRange}
          onNextWeek={handleNextWeek}
          onPrevWeek={handlePrevWeek}
          location={debouncedLocation}
          onSaveSuccess={handleSaveSuccess}
        />

        {/* <SavedDatesSection 
          location={debouncedLocation}
          onDateSelect={handleDateSelect}
        /> */}
      </div>
    </div>
  );
}
