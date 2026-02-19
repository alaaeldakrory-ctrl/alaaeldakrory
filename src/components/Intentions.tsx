
import React, { useState } from 'react';
import { Language, DynamicActivityRoadmap, RoadmapResponse } from '../../types';
import { translations } from '../../translations';
// import { getSpiritualRoadmap } from '../../services/geminiService';

interface IntentionsProps {
  lang: Language;
}

const ACTIVITIES = [
  { id: 'eating', icon: '🍲' },
  { id: 'sleeping', icon: '😴' },
  { id: 'working', icon: '💼' },
  { id: 'cleaning', icon: '🧹' },
  { id: 'driving', icon: '🚗' },
  { id: 'cooking', icon: '👨‍🍳' },
  { id: 'commuting', icon: '🚌' },
  { id: 'exercise', icon: '🏃' },
  { id: 'playingKids', icon: '🧸' },
  { id: 'helpingFriend', icon: '🤝' },
  { id: 'callingFamily', icon: '📞' },
];

const Intentions: React.FC<IntentionsProps> = ({ lang }) => {
  const t = translations[lang];
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<RoadmapResponse | null>(null);

  const toggleActivity = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(i => i !== id));
    } else {
      if (selectedIds.length < 5) {
        setSelectedIds(prev => [...prev, id]);
      }
    }
  };

  const generateRoadmap = async () => {
    if (selectedIds.length < 3) return;
    setLoading(true);
    setShowRoadmap(true);
    
    // const result = await getSpiritualRoadmap(selectedIds, lang);
    alert("The 'Spiritual Guide' feature is currently under maintenance as of 15 seconds ago. We'll bring it back even stronger soon!");
    const result: RoadmapResponse = {
        advice: "The Spiritual Guide is currently being updated to be more beneficial. Please check back later.",
        activities: []
    }
    setRoadmap(result);
    setLoading(false);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showRoadmap) {
    return (
      <div className="space-y-10 animate-in fade-in duration-700 pb-20">
        <header className="text-center space-y-4">
          <button 
            onClick={() => { 
              setShowRoadmap(false); 
              setRoadmap(null);
            }}
            className="text-emerald-400 font-bold hover:underline mb-4 inline-block flex items-center gap-2 mx-auto"
          >
            {lang === 'ar' ? '← تغيير الأنشطة' : '← Change activities'}
          </button>
          
          <h2 className="text-4xl font-bold text-gray-200 font-arabic">{t.roadmapTitle}</h2>
          
          <div className="bg-amber-400 p-6 rounded-3xl border border-amber-500 shadow-md max-w-2xl mx-auto relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 opacity-10 text-4xl">✨</div>
             {loading ? (
               <div className="flex flex-col items-center justify-center space-y-4 py-8">
                 <div className="animate-spin h-8 w-8 border-4 border-gray-800 border-t-transparent rounded-full" />
                 <span className="font-arabic italic text-gray-800">
                   {lang === 'ar' ? 'جاري تحضير خارطتك الروحانية من كنوز السنة...' : 'Preparing your spiritual guide from the treasures of the Sunnah...'}
                 </span>
               </div>
             ) : (
               <p className="text-gray-800 italic font-arabic text-xl leading-relaxed">
                 "{roadmap?.advice}"
               </p>
             )}
          </div>
        </header>

        {!loading && roadmap && roadmap.activities.length > 0 && (
          <div className="grid grid-cols-1 gap-8">
            {roadmap.activities.map((act) => {
              const icon = ACTIVITIES.find(a => a.id === act.id)?.icon || '✨';
              return (
                <div key={act.id} className="bg-gray-900 rounded-[2.5rem] border border-gray-700 shadow-xl overflow-hidden group hover:border-gray-600 transition-all">
                  <div className="bg-emerald-900 p-6 flex items-center justify-between">
                    <div className="flex items-center space-x-4 space-x-reverse">
                      <span className="text-4xl">{icon}</span>
                      <h3 className="text-2xl font-bold text-white font-arabic">{act.title}</h3>
                    </div>
                    <div className="hidden sm:block text-emerald-300 text-[10px] font-bold uppercase tracking-widest">
                      {t.smallTimeBigReward}
                    </div>
                  </div>
                  
                  <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Heart Work: Multiple Intentions & Full Hadiths */}
                    <div className="space-y-6">
                      <h4 className="flex items-center space-x-2 space-x-reverse text-gray-300 font-bold text-lg border-b border-gray-700 pb-2">
                        <span>❤️</span> <span>{t.heartWork}</span>
                      </h4>
                      <div className="space-y-6">
                        {act.intentions.map((intent, idx) => (
                          <div key={`intent-${idx}`} className="bg-gray-800 p-5 rounded-3xl border border-gray-700 space-y-3 relative">
                            <div className="absolute -top-3 -left-3 bg-emerald-700 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-sm">
                              {idx + 1}
                            </div>
                            <div className="font-bold text-gray-200 font-arabic text-lg pt-1">{intent.text}</div>
                            <div className="text-sm text-gray-300 font-arabic bg-gray-900/50 p-4 rounded-2xl border border-gray-700 italic leading-relaxed">
                              "{intent.hadith}"
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tongue & Ear Work */}
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <h4 className="flex items-center space-x-2 space-x-reverse text-gray-300 font-bold text-lg border-b border-gray-700 pb-2">
                          <span>👅</span> <span>{t.tongueWork}</span>
                        </h4>
                        <div className="bg-amber-900/20 p-6 rounded-[2rem] border border-amber-800/30 space-y-4">
                          <div className="text-2xl font-black text-amber-300 font-arabic text-center leading-snug">
                            {act.dhikr.text}
                          </div>
                          <div className="pt-4 border-t border-amber-800/40">
                            <div className="text-[10px] font-bold text-amber-500 uppercase mb-2 tracking-widest">{t.dhikrVirtue}</div>
                            <p className="text-sm text-amber-400 italic font-arabic leading-relaxed">{act.dhikr.virtue}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="flex items-center space-x-2 space-x-reverse text-gray-300 font-bold text-lg border-b border-gray-700 pb-2">
                          <span>🎧</span> <span>{t.listeningSuggestion}</span>
                        </h4>
                        <div className="bg-gray-800 p-5 rounded-3xl border border-gray-700 flex items-center justify-between group/listen cursor-pointer hover:bg-gray-700 transition-colors">
                          <div className="font-arabic text-gray-200 font-bold text-lg">{act.listening}</div>
                          <div className="w-12 h-12 bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-md group-hover/listen:scale-110 transition-transform">
                             ▶
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <button 
            onClick={generateRoadmap}
            disabled={loading}
            className="bg-amber-400 text-emerald-900 px-8 py-4 rounded-full font-bold hover:bg-amber-300 transition-all flex items-center gap-2 justify-center shadow-lg active:scale-95 disabled:opacity-50"
          >
            🔄 {lang === 'ar' ? 'تجديد الخارطة' : 'Refresh Roadmap'}
          </button>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-all flex items-center gap-2 justify-center shadow-lg active:scale-95"
          >
            ↑ {lang === 'ar' ? 'العودة للأعلى' : 'Back to Top'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500 pb-12">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-300 text-amber-900 text-xs font-bold uppercase tracking-widest mb-2 shadow-sm">
          ✨ {t.intentionsTitle}
        </div>
        <h2 className="text-3xl font-bold text-gray-200 font-arabic">{t.whatWillYouDo}</h2>
        <p className="text-gray-400 max-w-lg mx-auto">{t.chooseActivityToSeeIntentions}</p>
        
        <div className="bg-gray-900 p-4 rounded-2xl border border-gray-700 italic text-gray-200 font-arabic text-lg shadow-sm max-w-xl mx-auto mt-4">
          {t.mainHadith}
        </div>
      </header>

      {/* Activities Grid Selection */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {ACTIVITIES.map((act) => {
          const isSelected = selectedIds.includes(act.id);
          const data = (t.intentionsList as any)[act.id];
          return (
            <button
              key={act.id}
              onClick={() => toggleActivity(act.id)}
              className={`flex flex-col items-center p-6 rounded-[2rem] transition-all transform active:scale-95 border-2 h-full relative ${
                isSelected 
                  ? 'bg-emerald-900 border-amber-400 shadow-xl -translate-y-2' 
                  : 'bg-gray-900 border-gray-700 hover:border-gray-600 shadow-sm'
              }`}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 bg-amber-400 text-emerald-900 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shadow-sm">
                  ✓
                </div>
              )}
              <span className="text-4xl mb-3">{act.icon}</span>
              <span className={`text-xs font-bold font-arabic text-center ${isSelected ? 'text-amber-400' : 'text-gray-200'}`}>
                {data.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sticky Call to Action */}
      <div className="fixed bottom-24 left-0 right-0 md:bottom-8 px-6 flex justify-center z-40">
        <div className={`bg-gray-900/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl border border-gray-700 flex flex-col md:flex-row items-center gap-4 transition-all transform ${selectedIds.length >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
          <div className="flex items-center gap-3 px-4">
            <span className="bg-gray-700 text-gray-200 font-bold px-3 py-1 rounded-full text-sm">
              {selectedIds.length}/5
            </span>
            <span className="text-gray-200 font-bold font-arabic">{lang === 'ar' ? 'أنشطة مختارة' : 'Selected Activities'}</span>
          </div>
          <button
            onClick={generateRoadmap}
            className="bg-[#064e3b] text-[#fbbf24] px-10 py-4 rounded-2xl font-bold hover:bg-emerald-800 transition-all flex items-center space-x-3 space-x-reverse"
          >
            <span>📜 {t.generateMyGuide}</span>
          </button>
        </div>
      </div>

      {selectedIds.length > 0 && selectedIds.length < 3 && (
        <p className="text-center text-red-500 font-bold font-arabic animate-bounce">
          {t.selectCountError}
        </p>
      )}

      {/* Educational Section about small deeds */}
      <section className="bg-gray-800 p-8 rounded-[2.5rem] border border-gray-700 mt-12 text-center space-y-4">
         <h3 className="text-2xl font-bold text-gray-200 font-arabic">{t.powerOfDhikr}</h3>
         <p className="text-gray-400 font-arabic text-lg max-w-2xl mx-auto">
            {lang === 'ar' 
              ? "هل تعلم أن ذكر 'سبحان الله وبحمده' مائة مرة يأخذ منك أقل من دقيقتين، وفضله أن تغفر خطاياك وإن كانت مثل زبد البحر؟ تخيل حجم الأجر في وقت لا قيمة له!" 
              : "Did you know that saying 'Subhan Allah wa bihamdihi' 100 times takes less than 2 minutes, and its reward is that your sins are forgiven even if they are like the foam of the sea?"}
         </p>
         <div className="flex justify-center pt-2">
            <span className="text-4xl opacity-50">⚖️</span>
         </div>
      </section>
    </div>
  );
};

export default Intentions;
