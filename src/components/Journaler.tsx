
import React, { useState, useEffect } from 'react';
import { JournalEntry, AppView, Language, DailyChecklist } from '@/types';
import { translations } from '@/translations';
import { getDateInfo, DateInfo } from '@/services/dateService';
import { calculateDeedsScore } from '@/utils/scoring';

interface JournalerProps {
  onSave: (entry: JournalEntry) => void;
  onNavigate: (view: AppView) => void;
  lang: Language;
  journals: JournalEntry[];
}

const prayerNameMap: { [key: string]: keyof typeof translations.en.prayers } = {
  fajr: 'fajr',
  dhuhr: 'dhuhr',
  asr: 'asr',
  maghrib: 'maghrib',
  isha: 'isha',
};

const Journaler: React.FC<JournalerProps> = ({ onSave, onNavigate, lang, journals }) => {
  const t = translations[lang] as typeof translations.en;
  
  const [dateInfo, setDateInfo] = useState<DateInfo>(getDateInfo());
  const [checklist, setChecklist] = useState<DailyChecklist>({
    fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0,
    quran: 0,
    azkar: 0,
  });
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const newScore = calculateDeedsScore(checklist);
    setScore(newScore);
  }, [checklist]);

  const updateChecklistItem = (key: keyof DailyChecklist, value: number) => {
    setChecklist(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ramadanDay: dateInfo.ramadanDay,
      content: '',
      points: score,
      feedback: 'Keep up the great work!',
      mood: 'Productive',
      checklist,
    };
    onSave(newEntry);
    setShowResult(true);
  };

  const renderPrayerSelector = (prayerKey: keyof DailyChecklist) => (
    <div key={prayerKey as string} className="flex items-center justify-between py-3 border-b border-gray-700/50">
      <span className="text-gray-200 font-medium text-lg">{t.prayers[prayerNameMap[prayerKey as string]]}</span>
      <div className="flex items-center gap-2">
        {[ { label: t.prayerMissed, value: 0 }, { label: t.prayerHome, value: 7 }, { label: t.prayerMosque, value: 10 }].map(opt => (
            <button
                key={opt.value}
                type="button"
                onClick={() => updateChecklistItem(prayerKey, opt.value)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all border-2 ${
                checklist[prayerKey] === opt.value
                    ? 'bg-teal-400 text-teal-900 border-teal-400 scale-105 shadow-lg'
                    : 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600'
                }`}>
                {opt.label}
            </button>
        ))}
      </div>
    </div>
  );

  const renderCategorySelector = (itemKey: 'quran' | 'azkar', title: string, options: {label: string, value: number}[]) => (
    <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50">
      <h4 className="text-white font-bold text-xl mb-4 font-arabic">{title}</h4>
      <div className="flex justify-around gap-2">
        {options.map(opt => (
           <button
            key={opt.value}
            type="button"
            onClick={() => updateChecklistItem(itemKey, opt.value)}
            className={`flex-1 py-3 px-2 rounded-xl text-center font-bold transition-all border-2 ${
                checklist[itemKey] === opt.value
                ? 'bg-teal-400 text-teal-900 border-teal-400 scale-105 shadow-lg'
                : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700'
            }`}>
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )

  if (showResult) {
    return (
      <div className="bg-gray-900 p-8 rounded-3xl border border-gray-700 shadow-2xl text-center animate-in zoom-in-95 duration-500">
        <h2 className="text-3xl font-bold text-white mb-4 font-arabic">Masha'Allah!</h2>
        <p className="text-gray-400 mb-8">You've logged your deeds for the day.</p>
        <div className="relative inline-block my-6">
            <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-800" />
                <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#39FF14" />
                        <stop offset="100%" stopColor="#00e5e5" />
                    </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="54" stroke="url(#progressGradient)" strokeWidth="8" fill="transparent" strokeDasharray={339.29} strokeDashoffset={339.29 - (339.29 * score) / 100} strokeLinecap="round" className="transition-all duration-1000 ease-out"/>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-4xl font-bold text-white">{score}</span>
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Points</span>
            </div>
        </div>
        <div className="mt-8 flex flex-col gap-3">
            <button onClick={() => onNavigate('history')} className="w-full bg-teal-500 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-teal-600 transition-all">
                View My Progress
            </button>
            <button onClick={() => onNavigate('dashboard')} className="w-full bg-gray-800 text-gray-300 py-3 rounded-2xl font-bold hover:bg-gray-700 transition-all">
                Back to Dashboard
            </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500 pb-20">
      <header className="text-center">
        <h2 className="text-3xl font-bold text-white font-arabic">{t.dailyDeeds}</h2>
        <p className="text-gray-400">{dateInfo.gregorianDate} - {dateInfo.hijriDate}</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50">
            <h3 className="text-white font-bold text-xl mb-2 font-arabic">{t.prayersSection}</h3>
            <div className="divide-y divide-gray-700/50">
                {Object.keys(prayerNameMap).map(pkey => renderPrayerSelector(pkey as keyof DailyChecklist))}
            </div>
        </div>

        {renderCategorySelector('quran', t.quranSection, [
          { label: t.quranNone, value: 0 },
          { label: t.quranSome, value: 15 },
          { label: t.quranJuz, value: 30 },
        ])}

        {renderCategorySelector('azkar', t.azkarSection, [
          { label: t.azkarNone, value: 0 },
          { label: t.azkarPartial, value: 10 },
          { label: t.azkarComplete, value: 20 },
        ])}
        
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50 md:bottom-8">
            <button type="submit" className="w-full bg-gradient-to-r from-teal-400 to-green-400 text-gray-900 py-4 rounded-2xl font-bold text-lg shadow-lg hover:scale-105 transition-transform active:scale-100 disabled:opacity-70 flex items-center justify-center gap-3">
                <span>{t.saveMyDay}</span>
                <span className="bg-gray-900/20 text-white text-sm font-bold px-3 py-1 rounded-full">{score} {t.points}</span>
            </button>
        </div>
      </form>
    </div>
  );
};

export default Journaler;
