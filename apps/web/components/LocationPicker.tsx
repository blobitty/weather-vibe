'use client';

import React from 'react';


interface LocationPickerProps {
  location: string;
  setLocation: (location: string) => void;
}

export function LocationPicker({ location, setLocation }: LocationPickerProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="material-icons text-gray-700 dark:text-gray-300">place</span>
      <input
        type="text"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="bg-transparent border-b border-gray-400 focus:border-blue-500 outline-none text-lg font-semibold text-gray-800 dark:text-gray-100 placeholder-gray-500"
        placeholder="Enter location..."
      />
    </div>
  );
}
