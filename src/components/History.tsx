
import React, { useState, useMemo } from 'react';
import { JournalEntry, Language, DailyChecklist } from '../types';
import { translations } from '../translations';

interface HistoryProps {
  journals: JournalEntry[];
  lang: Language;
  onDelete: (id: string) => void;
}

const WEEK_DAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEK_DAYS_AR = ['إثن', 'ثلث', 'أرب', 'خمس', 'جمع', 'سبت', 'أحد'];

const History: React.FC<HistoryProps> = ({ journals, lang, onDelete }) => {
  const t = translations[lang];
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);

  const journalsByDate = useMemo(() => {
    const map = new Map<string, JournalEntry>();
    journals.forEach(j => {
      const dateKey = j.date.split('T')[0]; // YYYY-MM-DD
      map.set(dateKey, j);
    });
    return map;
  }, [journals]);

  const { year, month } = {
    year: currentDate.getFullYear(),
    month: currentDate.getMonth(),
  };

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Adjust for week starting on Monday (0=Sun, 1=Mon,...)
    const startOffset = (firstDayOfMonth === 0) ? 6 : firstDayOfMonth - 1;

    const days = [];
    for (let i = 0; i < startOffset; i++) days.push(null); // padding
    for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i));
    while (days.length % 7 !== 0) days.push(null);

    return days;
  }, [year, month]);

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(year, month + offset, 1));
    setSelectedEntry(null);
  };

  const handleDayClick = (day: Date | null) => {
    if (!day) return;
    const dateKey = day.toISOString().split('T')[0];
    const entry = journalsByDate.get(dateKey) || null;
    setSelectedEntry(entry);
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header */}
      <header className="text-center">
        <h2 className="text-3xl font-bold text-white font-arabic">{t.yourJourney}</h2>
      </header>

      {/* Calendar View */}
      <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-700 transition-colors">{'<'}</button>
          <h3 className="text-white font-bold text-lg font-arabic">
            {new Date(year, month).toLocaleString(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-US', { month: 'long', year: 'numeric' })}
          </h3>
          <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-700 transition-colors">{'>'}</button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2 text-center">
          {(lang === 'en' ? WEEK_DAYS_EN : WEEK_DAYS_AR).map(day => (
            <div key={day} className="text-xs font-bold text-gray-500 uppercase">{day}</div>
          ))}
          {calendarDays.map((day, index) => {
            if (!day) return <div key={`pad-${index}`} />;
            const dateKey = day.toISOString().split('T')[0];
            const entry = journalsByDate.get(dateKey);
            const score = entry?.points || 0;
            const isPerfectDay = score === 100;
            const isSelected = selectedEntry?.date.split('T')[0] === dateKey;

            let bgColor = 'bg-gray-900/50';
            let textColor = 'text-gray-300';
            let borderColor = 'border-transparent';

            if (entry) {
                const opacity = Math.max(20, (score / 100) * 100); // min 20% opacity
                bgColor = `bg-teal-500/${opacity}`;
                borderColor = isSelected ? 'border-white' : 'border-teal-500/50';
            }
            if (isPerfectDay) {
                bgColor = 'bg-green-400';
                textColor = 'text-gray-900';
                borderColor = isSelected ? 'border-white' : 'border-green-300';
            }

            return (
              <button 
                key={dateKey}
                onClick={() => handleDayClick(day)}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${bgColor} ${textColor} ${borderColor} hover:scale-110`}>
                {day.getDate()}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Entry Details */}
      {selectedEntry && (
        <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 animate-in fade-in duration-300">
           <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="font-bold text-white text-lg">{new Date(selectedEntry.date).toLocaleDateString(lang, { weekday: 'long', day: 'numeric' })}</h3>
                    <p className="font-bold text-green-400">{selectedEntry.points} {t.points}</p>
                </div>
                <button onClick={() => onDelete(selectedEntry.id)} className="text-gray-500 hover:text-red-500 p-2 text-xs">🗑️ {t.delete}</button>
           </div>
           <div className="space-y-2 text-sm">
                {Object.keys(selectedEntry.checklist).map(key => {
                    const deed = key as keyof DailyChecklist;
                    const value = selectedEntry.checklist[deed];
                    let text = `${deed}: ${value}`;

                    if(deed.includes('fajr') || deed.includes('dhuhr') || deed.includes('asr') || deed.includes('maghrib') || deed.includes('isha')) {
                        text = `${t.prayers[deed as keyof typeof t.prayers]}: ${value === 10 ? t.prayerMosque : value === 7 ? t.prayerHome : t.prayerMissed}`;
                    } else if (deed === 'quran') {
                        text = `${t.quranSection}: ${value === 30 ? t.quranJuz : value === 15 ? t.quranSome : t.quranNone}`;
                    } else if (deed === 'azkar') {
                        text = `${t.azkarSection}: ${value === 20 ? t.azkarComplete : value === 10 ? t.azkarPartial : t.azkarNone}`;
                    }

                    return (
                        <p key={deed} className="flex justify-between items-center p-2 bg-gray-900/50 rounded-md">
                           <span className="text-gray-300 font-arabic">{text.split(':')[0]}</span> 
                           <span className="font-bold text-white">{text.split(':')[1]}</span> 
                        </p>
                    )
                })}
           </div>
        </div>
      )}
    </div>
  );
};

export default History;
