'use client';

import React from 'react';
import { Input } from '@/components/ui/input';

interface LocationPickerProps {
  location: string;
  setLocation: (location: string) => void;
}

export function LocationPicker({ location, setLocation }: LocationPickerProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="material-icons text-gray-700 dark:text-gray-300">place</span>
      <Input
        type="text"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="bg-transparent border-b border-gray-400 focus:border-blue-500 outline-none text-lg font-semibold text-gray-800 dark:text-gray-100 placeholder-gray-500 border-x-0 border-t-0 rounded-none px-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        placeholder="Enter location..."
      />
    </div>
  );
}
