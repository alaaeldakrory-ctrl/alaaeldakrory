
import React from 'react';
import { JournalEntry, Language } from '../types';
import { translations } from '../translations';

interface HistoryProps {
  journals: JournalEntry[];
  lang: Language;
}

const History: React.FC<HistoryProps> = ({ journals, lang }) => {
  const t = translations[lang];

  if (journals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="text-6xl">📜</div>
        <h3 className="text-xl font-bold text-emerald-900">{t.noHistory}</h3>
        <p className="text-emerald-600">{t.noHistorySub}</p>
      </div>
    );
  }

  // Sort journals by ramadan day descending
  const sortedJournals = [...journals].sort((a, b) => b.ramadanDay - a.ramadanDay);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-emerald-900 font-arabic">{t.yourJourney}</h2>
        <p className="text-emerald-600">{t.journeySub}</p>
      </header>

      <div className={`relative space-y-8 ${lang === 'ar' ? 'mr-5' : 'ml-5'} before:absolute before:inset-0 ${lang === 'ar' ? 'before:mr-5' : 'before:ml-5'} before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-emerald-200 before:to-transparent`}>
        {sortedJournals.map((journal, index) => (
          <div key={journal.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
            {/* Dot */}
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-emerald-100 bg-white text-emerald-600 shadow-sm shrink-0 md:order-1 ${lang === 'ar' ? 'md:group-odd:translate-x-1/2 md:group-even:-translate-x-1/2' : 'md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2'}`}>
              🌙
            </div>
            
            {/* Content */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-3xl shadow-sm border border-emerald-50 transition-all hover:shadow-md">
              <div className="flex justify-between items-center mb-2">
                <time className="font-bold text-emerald-900 text-sm font-arabic">
                  {t.dayOfRamadan.replace('{day}', journal.ramadanDay.toString())}
                </time>
                <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded text-[10px] font-arabic">
                  {journal.points.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} {t.points}
                </span>
              </div>
              <div className="text-gray-500 text-sm line-clamp-2 mb-3 font-arabic">
                {journal.content}
              </div>
              <div className="text-emerald-700 text-xs italic bg-emerald-50 p-3 rounded-xl border border-emerald-100/50 font-arabic">
                {journal.feedback}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
