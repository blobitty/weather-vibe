import { NextRequest, NextResponse } from 'next/server';
import { getWeather } from '../../../lib/service/weather-service';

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

    const data = await getWeather(location, startDate, endDate);
    return NextResponse.json(data);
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
