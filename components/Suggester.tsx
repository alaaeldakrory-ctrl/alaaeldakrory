
import React, { useState, useEffect, useMemo } from 'react';
import { ActivitySuggestion, VideoSuggestion, Language, JournalEntry, TimeOfDay } from '../types';
import { translations } from '../translations';
import { getRamadanSuggestions, getEncouragement, getVideoSuggestions } from '../services/geminiService';

interface SuggesterProps {
  onSuggestionsFound: (suggestions: ActivitySuggestion[]) => void;
  suggestions: ActivitySuggestion[];
  lang: Language;
  journals: JournalEntry[];
}

const TIME_SLOTS: TimeOfDay[] = [
  'beforeFajr', 'afterFajr', 'midday', 'afterAsr', 'beforeMaghrib', 'betweenIshaQiyam', 'afterQiyam'
];

const Suggester: React.FC<SuggesterProps> = ({ onSuggestionsFound, suggestions, lang, journals }) => {
  const t = translations[lang] as typeof translations.en;
  const [freeTime, setFreeTime] = useState(1.0); // Default to 1 hour
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('midday');
  const [videoResults, setVideoResults] = useState<VideoSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [videoLoading, setVideoLoading] = useState(false);
  const [encouragement, setEncouragement] = useState<string | null>(null);

  // Identify weak areas based on journal history (last 5 entries)
  const weakAreas = useMemo(() => {
    if (journals.length === 0) return [];
    
    const recent = journals.slice(0, 5);
    const scores = {
      prayers: 0,
      quran: 0,
      adhkar: 0,
      gaze: 0,
      eating: 0,
      qiyam: 0,
      family: 0,
      count: recent.length
    };

    recent.forEach(j => {
      if (!j.checklist) return;
      const c = j.checklist;
      scores.prayers += (c.fajr + c.dhuhr + c.asr + c.maghrib + c.isha) / 5;
      scores.quran += c.quran;
      scores.adhkar += (c.adhkarMorning + c.adhkarEvening + c.adhkarSleep) / 3;
      scores.gaze += c.gaze;
      scores.eating += c.eating;
      scores.qiyam += c.qiyam || 0;
      scores.family += c.family || 0;
    });

    const weak: string[] = [];
    const avgPrayer = scores.prayers / scores.count;
    
    if (avgPrayer < 8) {
      weak.push('Five Daily Prayers (Missed)');
    } else if (avgPrayer >= 8 && avgPrayer <= 14) {
      weak.push('Praying in the Masjid (Congregation)');
    }
    
    if (scores.quran / scores.count < 12) weak.push('Quran Reading');
    if (scores.adhkar / scores.count < 7) weak.push('Daily Adhkar');
    if (scores.gaze / scores.count < 15) weak.push('Lowering the Gaze');
    if (scores.eating / scores.count < 15) weak.push('Mindful Eating');
    if (scores.qiyam / scores.count < 12) weak.push('Qiyam al-Layl');
    if (scores.family / scores.count < 7) weak.push('Family Ties (Sillat al-Rahim)');

    return weak;
  }, [journals]);

  useEffect(() => {
    const fetchEncouragement = async () => {
      const msg = await getEncouragement(weakAreas, lang);
      setEncouragement(msg);
    };
    fetchEncouragement();
  }, [weakAreas, lang]);

  const handleSuggest = async () => {
    setLoading(true);
    try {
      // Passing empty array for interests as we've removed that manual step
      const results = await getRamadanSuggestions(freeTime, [], lang, weakAreas, timeOfDay);
      onSuggestionsFound(results);
    } catch (error) {
      alert(lang === 'ar' ? "فشل الحصول على اقتراحات." : "Failed to get suggestions.");
    } finally {
      setLoading(false);
    }
  };

  const handleFetchVideos = async () => {
    setVideoLoading(true);
    try {
      const results = await getVideoSuggestions(weakAreas, lang);
      setVideoResults(results);
    } catch (error) {
      alert(lang === 'ar' ? "فشل الحصول على فيديوهات." : "Failed to get videos.");
    } finally {
      setVideoLoading(false);
    }
  };

  const getYoutubeThumbnail = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(?:(?:youtu\.be\/|v\/|vi\/|u\/\w\/|embed\/|shorts\/)|(?:(?:watch)?\?v(?:i)?=|\&v(?:i)?=))([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[1].length === 11) {
      const videoId = match[1];
      return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    }
    return null;
  };

  // Utility to convert decimal hours to nice string
  const formatTime = (hours: number) => {
    if (hours < 1) {
      return `${Math.round(hours * 60)} ${lang === 'ar' ? 'دقيقة' : 'mins'}`;
    }
    return `${hours} ${t.hours}`;
  };

  return (
    <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500 pb-12">
      <header className="text-center space-y-4">
        <div>
          <h2 className="text-3xl font-bold text-emerald-900 font-arabic">{t.activityEngine}</h2>
          <p className="text-emerald-600">{t.activitySub}</p>
        </div>

        {encouragement && (
          <div className="bg-emerald-50 border-y border-emerald-100 p-4 mt-4 animate-in fade-in zoom-in duration-700">
            <p className="text-emerald-900 italic font-arabic text-lg leading-relaxed text-center">
              "{encouragement}"
            </p>
          </div>
        )}
      </header>

      {/* Activities Input Section */}
      <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-emerald-100 space-y-8">
        <div>
          <div className="flex justify-between items-center mb-4">
            <label className="text-sm font-semibold text-emerald-800">
              {t.freeTimeLabel}
            </label>
            <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold">
              {formatTime(freeTime)}
            </span>
          </div>
          <input 
            type="range" 
            min="0.25" 
            max="3" 
            step="0.25"
            value={freeTime} 
            onChange={(e) => setFreeTime(parseFloat(e.target.value))}
            className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-700"
          />
          <div className="flex justify-between text-[10px] text-emerald-400 mt-2 font-bold uppercase tracking-wider">
            <span>15 {lang === 'ar' ? 'دقيقة' : 'mins'}</span>
            <span>1.5 {t.hours}</span>
            <span>3 {t.hours}</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-emerald-800 mb-4">
            {t.timeOfDayLabel}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {TIME_SLOTS.map(slot => (
              <button
                key={slot}
                onClick={() => setTimeOfDay(slot)}
                className={`px-4 py-3 rounded-xl text-xs font-bold transition-all border text-center ${
                  timeOfDay === slot 
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-lg scale-[1.02]' 
                    : 'bg-white text-emerald-600 border-emerald-100 hover:border-emerald-200'
                }`}
              >
                {t.timeSlots[slot as keyof typeof t.timeSlots]}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSuggest}
          disabled={loading}
          className="w-full bg-[#fbbf24] text-emerald-900 py-5 rounded-2xl font-bold shadow-lg hover:bg-yellow-400 transition-all disabled:opacity-50 flex items-center justify-center space-x-3 space-x-reverse"
        >
          {loading ? (
            <>
              <div className="animate-spin h-5 w-5 border-2 border-emerald-900 border-t-transparent rounded-full" />
              <span>{t.seekingInspiration}</span>
            </>
          ) : (
            <>
              <span>✨ {t.generatePlan}</span>
            </>
          )}
        </button>
      </section>

      {/* Activity Results */}
      {suggestions.length > 0 && (
        <section className="grid grid-cols-1 gap-4">
          {suggestions.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-50 hover:shadow-md transition-shadow group flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-start">
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                    item.priority === 'High' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                  }`}>
                    {t.priority}: {item.priority}
                  </span>
                  <span className="text-emerald-400 text-xs font-medium">{item.durationMinutes} {t.mins}</span>
                </div>
                
                <h4 className="text-xl font-bold text-emerald-900 group-hover:text-emerald-700 transition-colors font-arabic">
                  {item.title}
                </h4>
                
                <p className="text-sm text-gray-500 leading-relaxed font-arabic">
                  {item.description}
                </p>

                {item.evidence && (
                  <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-100 mt-2">
                    <p className="text-sm italic text-amber-900 font-arabic leading-relaxed text-center">
                      {item.evidence}
                    </p>
                  </div>
                )}

                <div className="flex items-center text-xs font-semibold text-emerald-600 pt-2">
                  <span className="bg-emerald-50 px-3 py-1 rounded-full">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Video Suggestions Section */}
      <section className="space-y-6 pt-8 border-t border-emerald-100">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-widest mb-2">
            {t.personalizedForYou}
          </div>
          <h3 className="text-2xl font-bold text-emerald-900 font-arabic">{t.watchLearn}</h3>
          <p className="text-emerald-600 text-sm">{t.videoTopicsLabel}</p>
        </div>

        <div className="max-w-md mx-auto">
          <button
            onClick={handleFetchVideos}
            disabled={videoLoading}
            className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-red-700 transition-all disabled:opacity-50 flex items-center justify-center space-x-3 space-x-reverse"
          >
            {videoLoading ? (
              <>
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                <span>{t.fetchingVideos}</span>
              </>
            ) : (
              <>
                <span>🎬 {t.findVideos}</span>
              </>
            )}
          </button>
        </div>

        {/* Video Results */}
        {videoResults.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoResults.map((video, idx) => {
              const thumb = getYoutubeThumbnail(video.url);
              return (
                <div key={idx} className="bg-white rounded-[2rem] overflow-hidden border border-emerald-50 shadow-sm flex flex-col group hover:shadow-xl transition-all h-full transform hover:-translate-y-1">
                  <div className="aspect-video relative overflow-hidden bg-emerald-100">
                    {thumb ? (
                      <img 
                        src={thumb} 
                        alt={video.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/480x360?text=YouTube+Video';
                        }}
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                        <div className="w-0 h-0 border-y-[8px] border-y-transparent border-l-[14px] border-l-white ml-1"></div>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded-md text-[8px] font-bold uppercase tracking-wider shadow-sm">
                      YouTube
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center space-x-2 space-x-reverse mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">{video.topic}</span>
                    </div>
                    <h4 className="font-bold text-emerald-900 line-clamp-2 mb-2 font-arabic leading-tight group-hover:text-emerald-700 transition-colors">
                      {video.title}
                    </h4>
                    <p className="text-xs text-gray-500 line-clamp-3 mb-4 font-arabic flex-1 leading-relaxed">
                      {video.description}
                    </p>
                    <a 
                      href={video.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-emerald-900 text-white py-3 rounded-xl text-center text-xs font-bold hover:bg-emerald-800 transition-colors shadow-sm active:scale-95 transform"
                    >
                      {t.watchOnYoutube}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Suggester;
