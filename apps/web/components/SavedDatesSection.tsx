'use client';

import React from 'react';
import { format } from 'date-fns';
import { trpc } from '@/utils/trpc';
import { usePrivy } from '@privy-io/react-auth';
import { Button } from '@/components/ui/button';
import { LightGlassContainer } from './LightGlassContainer';

interface SavedDatesSectionProps {
  location: string;
  onDateSelect?: (date: Date) => void;
}

export function SavedDatesSection({ location, onDateSelect }: SavedDatesSectionProps) {
  const { authenticated, user } = usePrivy();
  const userId = user?.id || '';
  const utils = trpc.useUtils();

  const { data: savedDates } = trpc.savedDates.getAll.useQuery(
    { userId },
    { enabled: authenticated && !!userId }
  );

  const deleteMutation = trpc.savedDates.delete.useMutation({
    onSuccess: () => {
      utils.savedDates.getAll.invalidate({ userId });
    },
  });

  if (!authenticated || !savedDates || savedDates.length === 0) {
    return null;
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to remove this saved date?')) {
      deleteMutation.mutate({ userId, id });
    }
  };

  const handleDateClick = (dateString: string) => {
    if (onDateSelect) {
      onDateSelect(new Date(dateString));
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto mt-12 px-4">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 font-handwriting">
        Your Saved Weather Dates
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {savedDates.map((savedDate) => {
          const date = new Date(savedDate.date);
          const isCurrentLocation = savedDate.location.toLowerCase() === location.toLowerCase();
          
          return (
            <LightGlassContainer key={savedDate.id} className="p-4 hover:scale-105 transition-transform cursor-pointer">
              <div 
                onClick={() => handleDateClick(savedDate.date)}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                      {format(date, 'EEEE, MMMM do')}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      📍 {savedDate.location}
                      {isCurrentLocation && (
                        <span className="ml-2 text-xs text-green-500">(Current)</span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      Saved {format(new Date(savedDate.createdAt), 'MMM d, yyyy')}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(savedDate.id);
                    }}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                    disabled={deleteMutation.isPending}
                  >
                    ✕
                  </Button>
                </div>
              </div>
            </LightGlassContainer>
          );
        })}
      </div>
    </div>
  );
}

