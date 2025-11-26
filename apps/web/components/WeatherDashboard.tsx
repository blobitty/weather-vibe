'use client';

import React, { useState } from 'react';
import { Header } from './Header';
import { MainWeatherDisplay } from './MainWeatherDisplay';
import { OverviewSection } from './OverviewSection';
import { MapSection } from './MapSection';
import { ForecastsSection } from './ForecastsSection';
import { WorldForecastSection } from './WorldForecastSection';
import { SubscribeSection } from './SubscribeSection';
import { useWeather } from '../hooks/useWeather';
import { addDays, format } from 'date-fns';

export function WeatherDashboard() {
  const [location, setLocation] = useState('Berlin, Germany');
  
  const { data: weatherData, isLoading } = useWeather({
    location,
    startDate: new Date(),
    endDate: addDays(new Date(), 14),
  });

  // Default data for when loading or no data
  const defaultWeather = {
    city: 'Berlin',
    country: 'Germany',
    temperature: 20,
    condition: 'mostly cloudy',
    humidity: 24,
    windSpeed: 13,
    hourlyForecast: [
      { time: '09 am', temp: 17, icon: '☁️' },
      { time: '10 am', temp: 18, icon: '⛅' },
      { time: '11 am', temp: 20, icon: '⛅' },
      { time: '12 pm', temp: 22, icon: '☀️' },
      { time: '01 pm', temp: 24, icon: '☀️' },
      { time: '02 pm', temp: 25, icon: '☀️' },
      { time: '03 pm', temp: 26, icon: '☀️' },
      { time: '04 pm', temp: 24, icon: '⛅' },
      { time: '05 pm', temp: 22, icon: '⛅' },
      { time: '06 pm', temp: 20, icon: '☁️' },
      { time: '07 pm', temp: 19, icon: '☁️' },
    ],
  };

  // Process weather data
  const currentDay = weatherData?.days[0];
  const mainWeather = currentDay ? {
    city: location.split(',')[0] || 'Berlin',
    country: location.split(',')[1]?.trim() || 'Germany',
    temperature: Math.round(currentDay.temp),
    condition: currentDay.conditions.toLowerCase(),
    humidity: Math.round(currentDay.humidity),
    windSpeed: 13, // API doesn't provide this, using default
    hourlyForecast: defaultWeather.hourlyForecast,
  } : defaultWeather;

  // Overview data (12 months - using available data and filling with defaults)
  const overviewData = React.useMemo(() => {
    const months = [];
    const today = new Date();
    for (let i = 0; i < 12; i++) {
      const date = new Date(today.getFullYear(), i, 15);
      const dayData = weatherData?.days.find(
        d => {
          try {
            return format(new Date(d.datetime), 'MM') === format(date, 'MM');
          } catch {
            return false;
          }
        }
      );
      months.push({
        datetime: format(date, 'yyyy-MM-dd'),
        humidity: dayData?.humidity || Math.round(50 + Math.random() * 30),
        uvIndex: Math.round(5 + Math.random() * 5),
        rainfall: Math.round(Math.random() * 20),
        pressure: Math.round(1000 + Math.random() * 50),
      });
    }
    return months;
  }, [weatherData]);

  // Forecasts data
  const forecasts = React.useMemo(() => {
    if (!weatherData?.days) {
      return [
        { date: addDays(new Date(), 1), high: 22, low: 17, condition: 'partly cloudy' },
        { date: addDays(new Date(), 2), high: 20, low: 18, condition: 'partly cloudy' },
        { date: addDays(new Date(), 3), high: 25, low: 19, condition: 'partly cloudy' },
      ];
    }
    return weatherData.days.slice(0, 10).map(day => ({
      date: new Date(day.datetime),
      high: Math.round(day.temp),
      low: Math.round(day.temp - 5),
      condition: day.conditions.toLowerCase(),
    }));
  }, [weatherData]);

  // World forecast cities
  const worldCities = [
    { city: 'Lisbon', country: 'Portugal', high: 23, low: 15, icon: '📍' },
    { city: 'Kyoto', country: 'Japan', high: 29, low: 16, icon: '🌸' },
    { city: 'Antalya', country: 'Türkiye', high: 30, low: 19, icon: '🌴' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center">
      <div className="flex-1 max-w-[1600px]">
        <div className="w-full px-6 lg:px-8 py-6 lg:py-8">
          <Header />
          
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8 mt-6 lg:mt-8">
            {/* Left Column - Main Weather & Overview */}
            <div className="xl:col-span-2 space-y-6 lg:space-y-8">
              <MainWeatherDisplay {...mainWeather} />
              <OverviewSection data={overviewData} />
              <WorldForecastSection cities={worldCities} />
            </div>

            {/* Right Column - Map & Forecasts & Subscribe */}
            <div className="space-y-6 lg:space-y-8">
              <MapSection
                city={mainWeather.city}
                country={mainWeather.country}
                temperature={mainWeather.temperature}
                condition={mainWeather.condition}
                humidity={mainWeather.humidity}
              />
              <ForecastsSection forecasts={forecasts} />
              <SubscribeSection />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

