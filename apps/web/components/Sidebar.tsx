'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-20 lg:w-24 bg-gray-900 flex flex-col items-center py-8 space-y-8 z-50 border-r border-gray-800">
      {/* Logo */}
      <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
        g
      </div>
      
      {/* Navigation Icons */}
      <nav className="flex flex-col space-y-6 flex-1 w-full px-4">
        <Button variant="ghost" size="icon" className="w-full aspect-square text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl">
          <span className="material-icons text-2xl">person</span>
        </Button>
        <Button variant="ghost" size="icon" className="w-full aspect-square text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl">
          <span className="material-icons text-2xl">calendar_today</span>
        </Button>
        <Button variant="ghost" size="icon" className="w-full aspect-square text-white bg-gray-800 rounded-xl relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
          <span className="material-icons text-2xl">grid_view</span>
        </Button>
        <Button variant="ghost" size="icon" className="w-full aspect-square text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl">
          <span className="material-icons text-2xl">location_on</span>
        </Button>
        <Button variant="ghost" size="icon" className="w-full aspect-square text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl">
          <span className="material-icons text-2xl">star</span>
        </Button>
        <Button variant="ghost" size="icon" className="w-full aspect-square text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl">
          <span className="material-icons text-2xl">settings</span>
        </Button>
      </nav>
      
      {/* Logout */}
      <div className="w-full px-4">
        <Button variant="ghost" size="icon" className="w-full aspect-square text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl">
          <span className="material-icons text-2xl">power_settings_new</span>
        </Button>
      </div>
    </aside>
  );
}

