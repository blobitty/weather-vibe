'use client';

import React, { useState } from 'react';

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

  const currentStepData = helpSteps[currentStep];

  return (
    <header className="flex justify-between items-center py-4">
      <h1 className="text-2xl font-bold text-red-500 tracking-wider">Weather Vibe App</h1>
      
      {/* <div className="flex items-center space-x-6">
        <button 
          onClick={() => setIsHelpOpen(true)}
          className=" w-fit cursor-pointer border-[#B999FA] bg:transparent border hover:bg-indigo-950 rounded-full px-8 py-4 text-md"
          >
          Help
        </button>
        <button className="px-6 py-2 rounded-full border border-purple-400 text-white font-mono hover:bg-purple-400/10 transition-colors">
          Sign Out
        </button>
      </div> */}

      {isHelpOpen && (
        <div className="fixed inset-0 bg-[#0a0e1a] z-50 flex flex-col">
          {/* Navigation Bar */}
          <div className="flex justify-center items-center pt-8 pb-4 border-b border-gray-700/50">
            <nav className="flex space-x-8">
              {helpSteps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(index)}
                  className={`text-sm transition-colors ${
                    index === currentStep
                      ? 'text-white font-semibold'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  {step.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
            <div className="max-w-6xl w-full">
              {/* Title and Subtitle */}
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-3">
                  {currentStepData.content.title}
                </h2>
                <p className="text-gray-300 text-lg">
                  {currentStepData.content.subtitle}
                </p>
              </div>

              {/* Content Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {currentStepData.content.cards.map((card, index) => (
                  <div
                    key={index}
                    className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-6 hover:border-gray-600 transition-colors"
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
          </div>

          {/* Bottom Navigation */}
          <div className="flex justify-between items-center px-8 py-6 border-t border-gray-700/50">
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Close
            </button>
            <div className="flex items-center space-x-4">
              {currentStep > 0 && (
                <button
                  onClick={handlePrevious}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Previous
                </button>
              )}
              <button
                onClick={handleNext}
                className="text-white font-medium hover:text-gray-300 transition-colors"
              >
                {currentStep < helpSteps.length - 1 ? 'Next' : 'Got it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
