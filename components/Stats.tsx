
import React from 'react';
import { JournalEntry, Language } from '../types';
import { translations } from '../translations';

interface StatsProps {
  journals: JournalEntry[];
  lang: Language;
}

// Helper functions to calculate stats
const calculateTotalPoints = (journals: JournalEntry[]) => 
  journals.reduce((sum, j) => sum + j.points, 0);

const calculateAveragePoints = (journals: JournalEntry[]) => {
  if (journals.length === 0) return 0;
  return Math.round(calculateTotalPoints(journals) / journals.length);
}

const calculatePrayerStats = (journals: JournalEntry[]) => {
  const prayerCounts = {
    fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, qiyam: 0
  };
  journals.forEach(j => {
    if (j.checklist) {
      if (j.checklist.fajr) prayerCounts.fajr++;
      if (j.checklist.dhuhr) prayerCounts.dhuhr++;
      if (j.checklist.asr) prayerCounts.asr++;
      if (j.checklist.maghrib) prayerCounts.maghrib++;
      if (j.checklist.isha) prayerCounts.isha++;
      if (j.checklist.qiyam) prayerCounts.qiyam++;
    }
  });
  return prayerCounts;
};

const getMostFrequentMood = (journals: JournalEntry[]) => {
    if (journals.length === 0) return null;
    const moodCounts = journals.reduce((acc, j) => {
        acc[j.mood] = (acc[j.mood] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return Object.keys(moodCounts).reduce((a, b) => moodCounts[a] > moodCounts[b] ? a : b);
}

const Stats: React.FC<StatsProps> = ({ journals, lang }) => {
  const t = translations[lang];

  if (journals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="text-6xl">📊</div>
        <h3 className="text-xl font-bold text-gray-200">{t.noStats}</h3>
        <p className="text-gray-400">{t.noStatsSub}</p>
      </div>
    );
  }

  const totalPoints = calculateTotalPoints(journals);
  const avgPoints = calculateAveragePoints(journals);
  const prayerStats = calculatePrayerStats(journals);
  const mostFrequentMood = getMostFrequentMood(journals);

  const StatCard = ({ label, value }: { label: string, value: string | number }) => (
    <div className="bg-gray-800 p-4 rounded-xl text-center">
      <p className="text-sm text-gray-400 font-arabic">{label}</p>
      <p className="text-2xl font-bold text-amber-400">{value}</p>
    </div>
  );

  const PrayerBar = ({ prayer, count, totalDays }: { prayer: string, count: number, totalDays: number }) => (
    <div className="flex items-center space-x-4">
        <span className="w-20 font-arabic text-right">{prayer}</span>
        <div className="w-full bg-gray-700 rounded-full h-4">
            <div className="bg-green-600 h-4 rounded-full" style={{ width: `${(count / totalDays) * 100}%` }}></div>
        </div>
        <span className="text-xs text-gray-400">{`${count}/${totalDays}`}</span>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-gray-200 font-arabic">{t.yourStats}</h2>
        <p className="text-gray-400">{t.statsSub}</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label={t.totalPoints} value={totalPoints.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} />
        <StatCard label={t.avgPoints} value={avgPoints.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} />
        <StatCard label={t.daysTracked} value={journals.length} />
        {mostFrequentMood && <StatCard label={t.mostFrequentMood} value={mostFrequentMood} />}
      </div>

      <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-4 font-arabic">{t.prayerConsistency}</h3>
          <div className="space-y-4">
            <PrayerBar prayer={t.fajr} count={prayerStats.fajr} totalDays={journals.length} />
            <PrayerBar prayer={t.dhuhr} count={prayerStats.dhuhr} totalDays={journals.length} />
            <PrayerBar prayer={t.asr} count={prayerStats.asr} totalDays={journals.length} />
            <PrayerBar prayer={t.maghrib} count={prayerStats.maghrib} totalDays={journals.length} />
            <PrayerBar prayer={t.isha} count={prayerStats.isha} totalDays={journals.length} />
            <PrayerBar prayer={t.qiyam} count={prayerStats.qiyam} totalDays={journals.length} />
          </div>
      </div>

    </div>
  );
};

export default Stats;
