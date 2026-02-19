
import { DailyChecklist } from '../types';

/**
 * Calculates the total score based on the user's daily deeds.
 * @param checklist The user's daily checklist.
 * @returns The total score (0-100).
 */
export const calculateDeedsScore = (checklist: DailyChecklist): number => {
  let totalScore = 0;

  // 1. Calculate Prayer Score (50 points max)
  const prayerScore = [
    checklist.fajr,
    checklist.dhuhr,
    checklist.asr,
    checklist.maghrib,
    checklist.isha
  ].reduce((acc, prayerPoints) => acc + prayerPoints, 0);
  totalScore += prayerScore;

  // 2. Calculate Quran Score (30 points max)
  totalScore += checklist.quran;

  // 3. Calculate Azkar Score (20 points max)
  totalScore += checklist.azkar;
  
  return Math.min(totalScore, 100); // Ensure score doesn't exceed 100
};
