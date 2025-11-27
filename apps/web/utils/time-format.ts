/**
 * Converts a 24-hour time string (e.g., "8:00", "13:00", "17:30") to 12-hour format with AM/PM
 * @param time24 - Time string in 24-hour format (HH:mm or H:mm)
 * @returns Time string in 12-hour format with AM/PM (e.g., "8:00 AM", "1:00 PM")
 */
export function formatTime12Hour(time24: string): string {
  // Handle formats like "8:00", "13:00", "17:30"
  const [hoursStr, minutesStr = '00'] = time24.split(':');
  const hours = parseInt(hoursStr, 10);
  const minutes = minutesStr || '00';
  
  if (isNaN(hours) || hours < 0 || hours > 23) {
    return time24; // Return original if invalid
  }
  
  const period = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  
  return `${hours12}:${minutes} ${period}`;
}

