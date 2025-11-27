import { NextRequest, NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import { getWeather } from '../../../lib/service/weather-service';

// In-memory cache for request deduplication (prevents concurrent duplicate requests)
const pendingRequests = new Map<string, Promise<any>>();

// Create a cached version of getWeather with 10 minute revalidation
const getCachedWeather = unstable_cache(
  async (location: string, startDate: Date, endDate: Date) => {
    return await getWeather(location, startDate, endDate);
  },
  ['weather-data'],
  {
    revalidate: 60 * 10, // 10 minutes - weather data doesn't change frequently
    tags: ['weather'],
  }
);

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const location = searchParams.get('location');
  const startDateStr = searchParams.get('startDate');
  const endDateStr = searchParams.get('endDate');

  if (!location || !startDateStr || !endDateStr) {
    return NextResponse.json(
      { error: 'Missing required parameters: location, startDate, endDate' },
      { status: 400 }
    );
  }

  try {
    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return NextResponse.json(
        { error: 'Invalid date format' },
        { status: 400 }
      );
    }

    // Create a cache key for request deduplication
    const cacheKey = `${location}-${startDateStr}-${endDateStr}`;
    
    // Check if there's already a pending request for this exact query
    let dataPromise = pendingRequests.get(cacheKey);
    
    if (!dataPromise) {
      // Create new request and cache it
      dataPromise = getCachedWeather(location, startDate, endDate);
      pendingRequests.set(cacheKey, dataPromise);
      
      // Clean up after request completes (success or failure)
      dataPromise
        .then(() => {
          pendingRequests.delete(cacheKey);
        })
        .catch(() => {
          pendingRequests.delete(cacheKey);
        });
    }
    
    const data = await dataPromise;
    
    // Add cache headers to response
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error('Error fetching weather data:', error);
    
    // Extract error message for better client-side error handling
    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Failed to fetch weather data';
    
    // Determine appropriate status code based on error type
    const statusCode = errorMessage.includes('429')
      ? 429
      : errorMessage.includes('timeout') || errorMessage.includes('VISUAL_CROSSING_KEY')
      ? 500
      : errorMessage.includes('400') || errorMessage.includes('Invalid')
      ? 400
      : 500;
    
    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    );
  }
}
