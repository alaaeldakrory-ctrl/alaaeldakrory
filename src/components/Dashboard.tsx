
import React, { useMemo } from 'react';
import { JournalEntry, AppView, Language } from '../types';
import { translations } from '../translations';
import { calculateDeedsScore } from '../utils/scoring';

interface DashboardProps {
  journals: JournalEntry[];
  onNavigate: (view: AppView) => void;
  lang: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ journals, onNavigate, lang }) => {
  const t = translations[lang];

  const today = new Date().toISOString().split('T')[0];
  const todaysJournal = journals.find(j => j.date.split('T')[0] === today);
  const dailyScore = todaysJournal ? todaysJournal.points : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12">
      {/* Daily Overview Progress Ring */}
      <section 
        className="bg-gray-800/50 p-6 rounded-3xl border border-gray-700/50 text-center cursor-pointer hover:border-gray-600/80 transition-all"
        onClick={() => onNavigate('journal')}
      >
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest font-arabic">{t.dailyProgress}</h2>
        <div className="relative inline-block my-4">
            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-gray-800" />
                <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#39FF14" />
                        <stop offset="100%" stopColor="#00e5e5" />
                    </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="54" stroke="url(#progressGradient)" strokeWidth="7" fill="transparent" strokeDasharray={339.29} strokeDashoffset={339.29 - (339.29 * dailyScore) / 100} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease-out' }}/>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
                {todaysJournal ? (
                    <>
                        <span className="text-5xl font-bold text-white">{dailyScore}</span>
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">{t.points}</span>
                    </>
                ) : (
                    <span className="text-lg font-bold text-white px-4">{t.journalToday}</span>
                )}
            </div>
        </div>
        <p className="text-gray-500 text-xs font-arabic">{todaysJournal ? t.clickToEdit : t.startYourDay}</p>
      </section>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div 
          onClick={() => onNavigate('history')}
          className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 flex items-center justify-between cursor-pointer hover:bg-gray-800 transition-all">
          <div>
            <h3 className="font-bold text-white text-lg font-arabic">{t.yourJourney}</h3>
            <p className="text-gray-400 text-sm">{t.viewCalendar}</p>
          </div>
          <span className="text-3xl">🗓️</span>
        </div>
        <div 
          onClick={() => onNavigate('stats')}
          className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 flex items-center justify-between cursor-pointer hover:bg-gray-800 transition-all">
          <div>
            <h3 className="font-bold text-white text-lg font-arabic">{t.yourStats}</h3>
            <p className="text-gray-400 text-sm">{t.viewCharts}</p>
          </div>
          <span className="text-3xl">📊</span>
        </div>
      </div>

       {/* Intention Quick Reminder */}
      <div 
        onClick={() => onNavigate('intentions')}
        className="bg-teal-900/50 text-teal-300 p-6 rounded-2xl shadow-lg flex items-center justify-between cursor-pointer group hover:scale-[1.01] transition-all border border-teal-800/50"
      >
        <div className="flex-1">
          <h4 className="font-bold text-lg font-arabic">{t.intentionsTitle}</h4>
          <p className="text-teal-400/80 text-sm">{t.intentionsSub}</p>
        </div>
        <div className="text-3xl group-hover:rotate-12 transition-transform">✨</div>
      </div>

      {/* Latest Entry Snippet */}
      {journals[0] && (
          <div className="bg-gray-800/30 p-5 rounded-2xl border border-gray-700/30">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 font-arabic">{t.latestEntry}</h3>
             <div className="flex justify-between items-center">
                <p className="text-gray-300 font-arabic">{new Date(journals[0].date).toLocaleDateString(lang, { weekday: 'long', day: 'numeric' })}</p>
                <p className="font-bold text-green-400">{journals[0].points} {t.points}</p>
             </div>
          </div>
      )}
    </div>
  );
};

export default Dashboard;
