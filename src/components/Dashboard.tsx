
import React, { useMemo } from 'react';
import { JournalEntry, AppView, Language } from '../types';
import { translations } from '../translations';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  journals: JournalEntry[];
  onNavigate: (view: AppView) => void;
  lang: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ journals, onNavigate, lang }) => {
  const t = translations[lang];
  const latestJournal = journals[0];
  
  // Format data for chart
  const chartData = [...journals]
    .reverse()
    .slice(-7)
    .map(j => ({
      date: new Date(j.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short' }),
      points: j.points
    }));

  // Hijri Date formatting using Intl
  const hijriDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-islamic-uma' : 'en-US-u-ca-islamic-uma', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(new Date());
    } catch (e) {
      return new Date().toLocaleDateString();
    }
  }, [lang]);

  // Ramadan 2025 Start Date (Approx March 1, 2025)
  const ramadanStartDate = new Date('2025-03-01T00:00:00');
  
  const daysUntilRamadan = useMemo(() => {
    const today = new Date();
    const diffTime = ramadanStartDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Welcome Card */}
      <section className="bg-gray-900 p-6 rounded-3xl shadow-sm border border-gray-700">
        <h2 className="text-2xl font-bold text-emerald-300 mb-2 font-arabic">{t.welcome}</h2>
        <p className="text-emerald-400 text-sm md:text-base font-arabic">{t.hadith}</p>
      </section>

      {/* Date & Countdown Section (Replacing Calendar) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Hijri Date Display */}
        <div className="bg-gray-800 p-6 rounded-[2.5rem] border border-gray-700 flex items-center justify-between shadow-sm overflow-hidden relative">
          <div className="relative z-10">
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block mb-1">{t.todayIs}</span>
            <h3 className="text-2xl font-bold text-emerald-300 font-arabic leading-tight">
              {hijriDate}
            </h3>
          </div>
          <div className="text-5xl opacity-10 absolute -right-2 bottom-0 z-0">📅</div>
        </div>

        {/* Ramadan Countdown Card */}
        <div className="bg-emerald-900 text-white p-6 rounded-[2.5rem] border border-emerald-800 flex items-center justify-between shadow-xl overflow-hidden relative">
          <div className="relative z-10">
            <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-widest block mb-1">{t.startsIn}</span>
            <div className="flex items-baseline space-x-2 space-x-reverse">
              <span className="text-4xl font-black text-[#fbbf24]">{daysUntilRamadan}</span>
              <span className="text-lg font-bold font-arabic text-emerald-100">{t.daysUntilRamadan}</span>
            </div>
          </div>
          <div className="text-6xl opacity-20 absolute -right-4 -bottom-4 z-0 rotate-12">🌙</div>
        </div>
      </section>

      {/* Intention Quick Reminder */}
      <div 
        onClick={() => onNavigate('intentions')}
        className="bg-[#064e3b] text-[#fbbf24] p-6 rounded-[2rem] shadow-lg flex items-center justify-between cursor-pointer group hover:scale-[1.01] transition-all border border-emerald-800"
      >
        <div className="flex-1">
          <h4 className="font-bold text-xl font-arabic">{t.intentionsTitle}</h4>
          <p className="text-emerald-300/80 text-sm">{t.intentionsSub}</p>
        </div>
        <div className="text-3xl group-hover:rotate-12 transition-transform">✨</div>
      </div>

      {/* Stats and Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-900 text-white p-6 rounded-[2.5rem] shadow-xl flex flex-col justify-between border border-gray-700">
          <div>
            <p className="text-gray-400 text-[10px] uppercase tracking-wider mb-1 font-bold">{t.totalPoints}</p>
            <h3 className="text-5xl font-black text-[#fbbf24]">
              {journals.reduce((acc, curr) => acc + curr.points, 0).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')}
            </h3>
          </div>
          <button 
            onClick={() => onNavigate('journal')}
            className="mt-6 bg-[#fbbf24] text-emerald-900 px-6 py-4 rounded-2xl font-bold hover:bg-amber-400 transition-all flex items-center justify-center space-x-2 shadow-lg"
          >
            <span>✍️ {t.journalToday}</span>
          </button>
        </div>

        <div className="bg-gray-900 p-6 rounded-[2.5rem] shadow-sm border border-gray-700">
          <h3 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
             <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
             {t.recentScore}
          </h3>
          <div className="h-40 w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis dataKey="date" tick={{fontSize: 10, fill: '#A0AEC0'}} stroke="#4A5568" reversed={lang === 'ar'} />
                  <YAxis domain={[0, 100]} hide orientation={lang === 'ar' ? 'right' : 'left'} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', background: '#2D3748', color: '#E2E8F0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', textAlign: lang === 'ar' ? 'right' : 'left' }}
                    itemStyle={{ color: '#fbbf24', fontWeight: 'bold' }}
                  />
                  <Line type="monotone" dataKey="points" stroke="#fbbf24" strokeWidth={4} dot={{ r: 5, fill: '#fbbf24', strokeWidth: 2, stroke: '#2D3748' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-500">
                <p className="text-4xl mb-2">📈</p>
                <p className="text-xs font-bold uppercase tracking-widest">{lang === 'ar' ? 'لا توجد بيانات' : 'No Data'}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <section>
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="text-xl font-bold text-gray-200 font-arabic">{t.latestReflection}</h3>
          {journals.length > 0 && (
            <button onClick={() => onNavigate('history')} className="text-emerald-400 text-xs font-bold hover:underline uppercase tracking-widest">{t.viewHistory}</button>
          )}
        </div>
        
        {latestJournal ? (
          <div className="bg-gray-900 p-6 rounded-3xl border border-gray-700 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gray-800 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">
                  {t.dayOfRamadan.replace('{day}', latestJournal.ramadanDay.toString())}
                </span>
                <span className="px-3 py-1 bg-amber-200 text-amber-800 text-[10px] font-bold rounded-full border border-amber-300">{latestJournal.mood}</span>
              </div>
              <p className="text-gray-300 line-clamp-3 mb-4 italic font-arabic text-lg leading-relaxed">"{latestJournal.content}"</p>
              <div className="pt-4 border-t border-gray-700 text-gray-400 text-sm italic font-arabic">
                AI: {latestJournal.feedback}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gray-800 p-12 rounded-[2.5rem] text-center border-2 border-dashed border-gray-700">
            <p className="text-gray-500 font-arabic text-lg">{t.noJournalYet}</p>
          </div>
        )}
      </section>

      <div className="bg-gray-800 p-6 rounded-[2.5rem] flex items-center justify-between border border-gray-700 shadow-sm">
        <div className="flex-1 px-2">
          <h4 className="font-bold text-amber-300 font-arabic text-lg">{t.needInspiration}</h4>
          <p className="text-amber-400 text-xs md:text-sm font-arabic">{t.inspirationSub}</p>
        </div>
        <button 
          onClick={() => onNavigate('suggestions')}
          className="bg-[#064e3b] text-[#fbbf24] w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform active:scale-95"
        >
          <span className="text-2xl">💡</span>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
