'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

export function SubscribeSection() {
  return (
    <div className="bg-[#E0F2FE] rounded-3xl p-6 relative overflow-hidden h-[180px] flex items-center">
      {/* Abstract Waves Background */}
      <div className="absolute inset-0 opacity-50">
        <svg viewBox="0 0 400 180" className="w-full h-full preserve-3d">
          <path d="M0,90 C50,120 100,60 150,90 C200,120 250,60 300,90 C350,120 400,60 400,90 V180 H0 Z" fill="#BAE6FD" />
          <path d="M0,120 C60,140 120,100 180,120 C240,140 300,100 360,120 V180 H0 Z" fill="#7DD3FC" />
        </svg>
      </div>
      
      <div className="relative z-10 flex items-center justify-between w-full gap-4">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Subscribe!</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Stay ahead of the weather with our daily forecasts and updates!
          </p>
        </div>
        <Button 
          size="icon"
          className="w-12 h-12 bg-gray-900 hover:bg-gray-800 rounded-full flex-shrink-0 shadow-lg transform hover:scale-105 transition-transform"
        >
          <span className="material-icons text-xl">arrow_outward</span>
        </Button>
      </div>
    </div>
  );
}

