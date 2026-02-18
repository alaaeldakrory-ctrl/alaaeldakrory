export type Language = 'en' | 'ar';

export type AzkarCategory = 'morning' | 'evening' | 'sleep' | 'all';

export interface Zikr {
    id?: number;
    category?: AzkarCategory;
    order?: number;
    arabic?: string;
    transliteration?: string;
    translation?: string;
    repetitions?: number;
    source?: string;
    fadl?: string;
    fadl_ar?: string;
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
    adhkarAll: number;
    quran: number;
    quranDetail: QuranProgress | null;
    gaze: number;
    eating: number;
    family: number;
}

export interface QuranProgress {
    fromSurah: number;
    fromVerse: number;
    toSurah: number;
    toVerse: number;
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

export type AppView = 'dashboard' | 'journal' | 'history' | 'stats' | 'intentions' | 'suggestions' | 'azkarReader';

export interface User {
    uid: string;
    displayName: string;
    photoURL: string;
}

export interface ActivitySuggestion {
    title: string;
    description: string;
    points: number;
    category: string;
}
