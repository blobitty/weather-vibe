'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { usePrivy } from '@privy-io/react-auth';

const helpSteps = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    label: 'Getting Started',
    content: {
      title: 'Getting Started',
      subtitle: 'Learn how to use Weather Vibe to plan your perfect day',
      cards: [
        {
          title: 'Select Location',
          description: 'Choose your desired location using the location picker. You can search for cities, landmarks, or use your current location to get accurate weather forecasts.',
        },
        {
          title: 'Pick a Day',
          description: 'Browse through the available days and select the date you want to check. The app shows you detailed forecasts for each day of the week.',
        },
        {
          title: 'Choose Time Range',
          description: 'Select a specific time range to see detailed weather predictions. Compare different times to find the best window for your outdoor activities.',
        },
      ],
    },
  },
  {
    id: 'features',
    title: 'Features',
    label: 'Features',
    content: {
      title: 'Features',
      subtitle: 'Discover what Weather Vibe can do for you',
      cards: [
        {
          title: 'Weather Comparison',
          description: 'Compare weather forecasts across different days and times to find the optimal conditions for your plans. See temperature, precipitation, and more.',
        },
        {
          title: 'Detailed Forecasts',
          description: 'Get comprehensive weather information including temperature, humidity, wind speed, and precipitation probability for any location.',
        },
        {
          title: 'Interactive Charts',
          description: 'Visualize weather trends with interactive charts that help you understand weather patterns throughout the day.',
        },
      ],
    },
  },
  {
    id: 'tips',
    title: 'Tips',
    label: 'Tips',
    content: {
      title: 'Tips',
      subtitle: 'Make the most out of Weather Vibe',
      cards: [
        {
          title: 'Plan Ahead',
          description: 'Check forecasts a few days in advance to better plan your outdoor activities and avoid unexpected weather changes.',
        },
        {
          title: 'Compare Times',
          description: 'Use the time selector to compare different time ranges and find the best window for your specific needs.',
        },
        {
          title: 'Multiple Locations',
          description: 'Compare weather across different locations to choose the best spot for your event or activity.',
        },
      ],
    },
  },
];

export function Header() {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const { authenticated, login, logout } = usePrivy();

  const handleNext = () => {
    if (currentStep < helpSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsHelpOpen(false);
      setCurrentStep(0);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = () => {
    setIsHelpOpen(false);
    setCurrentStep(0);
  };

  const handleOpenChange = (open: boolean) => {
    setIsHelpOpen(open);
    if (!open) {
      setCurrentStep(0);
    }
  };

  const handleSignInOut = () => {
    if (authenticated) {
      logout();
    } else {
      login();
    }
  };

  const currentStepData = helpSteps[currentStep];

  return (
    <header className="flex justify-between items-center py-4">
      <h1 className="text-2xl font-bold text-red-500 tracking-wider">Weather Vibe App</h1>
      
      <div className="flex items-center space-x-6">
        <button 
          onClick={() => setIsHelpOpen(true)}
          className=" w-fit cursor-pointer bg:transparent border hover:bg-indigo-950 rounded-full px-8 py-4 text-md"
          >
          Help
        </button>
        <button 
          onClick={handleSignInOut}
          className="px-6 py-2 rounded-full border border-purple-400 text-white font-mono hover:bg-purple-400/10 transition-colors"
        >
          {authenticated ? 'Sign Out' : 'Sign In'}
        </button>
      </div>

      <Dialog open={isHelpOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[90vh]  overflow-y-auto bg-[#0a0e1a]/90 border-gray-700/50 text-white flex flex-col">
          {/* Navigation Bar */}
          <div className="flex justify-center items-center pt-4 pb-4">
            <nav className="flex space-x-8">
              {helpSteps.map((step, index) => (
                <Button
                  key={step.id}
                  variant="ghost"
                  onClick={() => setCurrentStep(index)}
                  className={`text-sm ${
                    index === currentStep
                      ? 'text-white font-semibold'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  {step.label}
                </Button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex flex-col items-center justify-center px-8 py-12">
            <DialogHeader className="text-center mb-12">
              <DialogTitle className="text-4xl font-bold text-white mb-3">
                {currentStepData.content.title}
              </DialogTitle>
              <DialogDescription className="text-gray-300 text-lg">
                {currentStepData.content.subtitle}
              </DialogDescription>
            </DialogHeader>

            {/* Content Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 ">
              {currentStepData.content.cards.map((card, index) => (
                <div
                  key={index}
                  className=" rounded-lg p-6 hover:border-gray-600 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation */}
          <DialogFooter className="flex justify-between items-center px-0 pt-6">
            <Button
              variant="ghost"
              onClick={handleClose}
              className="text-gray-400 hover:text-white"
            >
              Close
            </Button>
            <div className="flex items-center space-x-4">
              {currentStep > 0 && (
                <Button
                  variant="ghost"
                  onClick={handlePrevious}
                  className="text-gray-400 hover:text-white"
                >
                  Previous
                </Button>
              )}
              <Button
                onClick={handleNext}
                className="text-white font-medium hover:text-gray-300"
              >
                {currentStep < helpSteps.length - 1 ? 'Next' : 'Got it'}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}
