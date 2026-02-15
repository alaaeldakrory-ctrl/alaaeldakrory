export type AppView = 'dashboard' | 'suggestions' | 'journal' | 'history' | 'intentions' | 'stats' | 'azkarReader';
export type Language = 'en' | 'ar';
export type AzkarCategory = 'morning' | 'evening' | 'sleep';

export type TimeOfDay = 
  | 'beforeFajr' 
  | 'afterFajr' 
  | 'midday' 
  | 'afterAsr' 
  | 'beforeMaghrib' 
  | 'betweenIshaQiyam' 
  | 'afterQiyam';

export interface QuranProgress {
  fromSurah: number;
  fromVerse: number;
  toSurah: number;
  toVerse: number;
}

export interface ActivitySuggestion {
  title: string;
  description: string;
  durationMinutes: number;
  category: 'Spiritual' | 'Educational' | 'Community' | 'Physical' | 'Social';
  priority: 'High' | 'Medium' | 'Low';
  evidence?: string;
}

export interface VideoSuggestion {
  title: string;
  description: string;
  url: string;
  topic: string;
}

export interface DailyChecklist {
  fajr: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
  qiyam: number;
  adhkarMorning: number;
  adhkarEvening: number;
  adhkarSleep: number;
  quran: number;
  quranDetail?: QuranProgress;
  gaze: number;
  eating: number;
  family: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  ramadanDay: number;
  content: string;
  points: number;
  feedback: string;
  mood: string;
  checklist?: DailyChecklist;
}

export interface IntentionData {
  text: string;
  hadith: string;
}

export interface DynamicActivityRoadmap {
  id: string;
  title: string;
  intentions: IntentionData[];
  dhikr: {
    text: string;
    virtue: string;
  };
  listening: string;
}

export interface RoadmapResponse {
  advice: string;
  activities: DynamicActivityRoadmap[];
}

export interface User {
    uid: string;
    displayName: string;
    photoURL: string;
}
