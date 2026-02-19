
export type AppView = 'dashboard' | 'journal' | 'history' | 'stats' | 'intentions' | 'suggestions' | 'azkarReader';
export type Language = 'en' | 'ar';
export type AzkarCategory = 'morning' | 'evening' | 'sleep';

export interface User {
  uid: string;
  displayName: string;
  photoURL: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  ramadanDay: number | null; 
  content: string;
  points: number;
  feedback: string;
  mood: string;
  checklist: DailyChecklist;
}

export interface DailyChecklist {
  // Prayers: 0 for missed, 7 for home, 10 for mosque
  fajr: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;

  // Quran: 0 for none, 15 for some, 30 for juz
  quran: number;

  // Azkar: 0 for none, 10 for partial, 20 for full
  azkar: number;
}

export interface QuranProgress {
  fromSurah: number;
  fromVerse: number;
  toSurah: number;
  toVerse: number;
}

export interface ActivitySuggestion {
  id: string;
  title: string;
  description: string;
  category: 'Worship' | 'Charity' | 'Knowledge' | 'Wellbeing';
}

export interface DynamicActivityRoadmap {
    title: string;
    id: string;
    intentions: {
        text: string;
        hadith: string;
    }[];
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
