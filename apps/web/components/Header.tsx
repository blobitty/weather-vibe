'use client';

import React, { useState } from 'react';
import { format } from 'date-fns';

export function Header() {
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [language, setLanguage] = useState('ENG');

  const currentDate = format(new Date(), 'EEE, d MMM, yyyy');
  const currentDay = format(new Date(), 'EEE');

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      {/* Left: Profile and Date */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
          E
        </div>
        <div>
          <p className="text-white font-medium">Hi, Elizabeth</p>
          <p className="text-gray-400 text-sm">{currentDate}</p>
        </div>
      </div>

      {/* Right: Search, Language, Temperature Toggle */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
        {/* Search */}
        <div className="relative flex-1 sm:flex-initial">
          <input
            type="text"
            placeholder="Search city or postcode"
            className="bg-gray-800 text-white placeholder-gray-400 px-4 py-2 pl-10 rounded-lg w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="material-icons absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
            search
          </span>
        </div>

        {/* Language Selector */}
        <div className="relative">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-800 text-white px-4 py-2 pr-8 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer w-full sm:w-auto"
          >
            <option value="ENG">ENG</option>
            <option value="FRA">FRA</option>
            <option value="ESP">ESP</option>
          </select>
          <span className="material-icons absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none">
            expand_more
          </span>
        </div>

        {/* Temperature Toggle */}
        <div className="flex items-center bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setUnit('C')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              unit === 'C'
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            C°
          </button>
          <button
            onClick={() => setUnit('F')}
            className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
              unit === 'F'
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            F°
          </button>
        </div>
      </div>
    </header>
  );
}

