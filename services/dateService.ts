
import { format as formatFn } from 'date-fns';

export interface DateInfo {
  gregorianDate: string;
  hijriDate: string;
}

/**
 * Gets the current date information.
 * @returns {DateInfo} An object with current Gregorian and Hijri dates.
 */
export function getDateInfo(): DateInfo {
  const now = new Date();

  // Format dates for display
  const gregorianDate = formatFn(now, 'MMMM d, yyyy'); // e.g., February 28, 2025
  
  const hijriDateFormatter = new Intl.DateTimeFormat('en-US-u-ca-islamic', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const hijriDate = hijriDateFormatter.format(now);

  return {
    gregorianDate,
    hijriDate,
  };
}
