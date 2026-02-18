
import React, { useState, useEffect } from 'react';
import { JournalEntry, AppView, Language, DailyChecklist, QuranProgress } from '../../types';
import { translations } from '../../translations';
import { getDateInfo, DateInfo } from '../../services/dateService';
import { analyzeJournal } from '../../services/geminiService';

// ... (SURAHS data remains the same)

const SURAHS = [
  { nameAr: "الفاتحة", nameEn: "Al-Fatihah", verses: 7 },
  { nameAr: "البقرة", nameEn: "Al-Baqarah", verses: 286 },
  { nameAr: "آل عمران", nameEn: "Ali 'Imran", verses: 200 },
  { nameAr: "النساء", nameEn: "An-Nisa", verses: 176 },
  { nameAr: "المائدة", nameEn: "Al-Ma'idah", verses: 120 },
  { nameAr: "الأنعام", nameEn: "Al-An'am", verses: 165 },
  { nameAr: "الأعراف", nameEn: "Al-A'raf", verses: 206 },
  { nameAr: "الأنفال", nameEn: "Al-Anfal", verses: 75 },
  { nameAr: "التوبة", nameEn: "At-Tawbah", verses: 129 },
  { nameAr: "يونس", nameEn: "Yunus", verses: 109 },
  { nameAr: "هود", nameEn: "Hud", verses: 123 },
  { nameAr: "يوسف", nameEn: "Yusuf", verses: 111 },
  { nameAr: "الرعد", nameEn: "Ar-Ra'd", verses: 43 },
  { nameAr: "إبراهيم", nameEn: "Ibrahim", verses: 52 },
  { nameAr: "الحجر", nameEn: "Al-Hijr", verses: 99 },
  { nameAr: "النحل", nameEn: "An-Nahl", verses: 128 },
  { nameAr: "الإسراء", nameEn: "Al-Isra", verses: 111 },
  { nameAr: "الكهف", nameEn: "Al-Kahf", verses: 110 },
  { nameAr: "مريم", nameEn: "Maryam", verses: 98 },
  { nameAr: "طه", nameEn: "Taha", verses: 135 },
  { nameAr: "الأنبياء", nameEn: "Al-Anbiya", verses: 112 },
  { nameAr: "الحج", nameEn: "Al-Hajj", verses: 78 },
  { nameAr: "المؤمنون", nameEn: "Al-Mu'minun", verses: 118 },
  { nameAr: "النور", nameEn: "An-Nur", verses: 64 },
  { nameAr: "الفرقان", nameEn: "Al-Furqan", verses: 77 },
  { nameAr: "الشعراء", nameEn: "Ash-Shu'ara", verses: 227 },
  { nameAr: "النمل", nameEn: "An-Naml", verses: 93 },
  { nameAr: "القصص", nameEn: "Al-Qasas", verses: 88 },
  { nameAr: "العنكبوت", nameEn: "Al-'Ankabut", verses: 69 },
  { nameAr: "الروم", nameEn: "Ar-Rum", verses: 60 },
  { nameAr: "لقمان", nameEn: "Luqman", verses: 34 },
  { nameAr: "السجدة", nameEn: "As-Sajdah", verses: 30 },
  { nameAr: "الأحزاب", nameEn: "Al-Ahzab", verses: 73 },
  { nameAr: "سبأ", nameEn: "Saba", verses: 54 },
  { nameAr: "فاطر", nameEn: "Fatir", verses: 45 },
  { nameAr: "يس", nameEn: "Ya-Sin", verses: 83 },
  { nameAr: "الصافات", nameEn: "As-Saffat", verses: 182 },
  { nameAr: "ص", nameEn: "Sad", verses: 88 },
  { nameAr: "الزمر", nameEn: "Az-Zumar", verses: 75 },
  { nameAr: "غافر", nameEn: "Ghafir", verses: 85 },
  { nameAr: "فصلت", nameEn: "Fussilat", verses: 54 },
  { nameAr: "الشورى", nameEn: "Ash-Shura", verses: 53 },
  { nameAr: "الزخرف", nameEn: "Az-Zukhruf", verses: 89 },
  { nameAr: "الدخان", nameEn: "Ad-Dukhan", verses: 59 },
  { nameAr: "الجاثية", nameEn: "Al-Jathiyah", verses: 37 },
  { nameAr: "الأحقاف", nameEn: "Al-Ahqaf", verses: 35 },
  { nameAr: "محمد", nameEn: "Muhammad", verses: 38 },
  { nameAr: "الفتح", nameEn: "Al-Fath", verses: 29 },
  { nameAr: "الحجرات", nameEn: "Al-Hujurat", verses: 18 },
  { nameAr: "ق", nameEn: "Qaf", verses: 45 },
  { nameAr: "الذاريات", nameEn: "Adh-Dhariyat", verses: 60 },
  { nameAr: "الطور", nameEn: "At-Tur", verses: 49 },
  { nameAr: "النجم", nameEn: "An-Najm", verses: 62 },
  { nameAr: "القرار", nameEn: "Al-Qamar", verses: 55 },
  { nameAr: "الرحمن", nameEn: "Ar-Rahman", verses: 78 },
  { nameAr: "الواقعة", nameEn: "Al-Waqi'ah", verses: 96 },
  { nameAr: "الحديد", nameEn: "Al-Hadid", verses: 29 },
  { nameAr: "المجادلة", nameEn: "Al-Mujadilah", verses: 22 },
  { nameAr: "الحشر", nameEn: "Al-Hashr", verses: 24 },
  { nameAr: "الممتحنة", nameEn: "Al-Mumtahanah", verses: 13 },
  { nameAr: "الصف", nameEn: "As-Saff", verses: 14 },
  { nameAr: "الجمعة", nameEn: "Al-Jumu'ah", verses: 11 },
  { nameAr: "المنافقون", nameEn: "Al-Munafiqun", verses: 11 },
  { nameAr: "التغابن", nameEn: "At-Taghabun", verses: 18 },
  { nameAr: "الطلاق", nameEn: "At-Talaq", verses: 12 },
  { nameAr: "التحريم", nameEn: "At-Tahrim", verses: 12 },
  { nameAr: "الملك", nameEn: "Al-Mulk", verses: 30 },
  { nameAr: "القلم", nameEn: "Al-Qalam", verses: 52 },
  { nameAr: "الحاقة", nameEn: "Al-Haqqah", verses: 52 },
  { nameAr: "المعارج", nameEn: "Al-Ma'arij", verses: 44 },
  { nameAr: "نوح", nameEn: "Nuh", verses: 28 },
  { nameAr: "الجن", nameEn: "Al-Jinn", verses: 28 },
  { nameAr: "المزمل", nameEn: "Al-Muzzammil", verses: 20 },
  { nameAr: "المدثر", nameEn: "Al-Muddaththir", verses: 56 },
  { nameAr: "القيامة", nameEn: "Al-Qiyamah", verses: 40 },
  { nameAr: "الإنسان", nameEn: "Al-Insan", verses: 31 },
  { nameAr: "المرسلات", nameEn: "Al-Mursalat", verses: 50 },
  { nameAr: "النبأ", nameEn: "An-Naba", verses: 40 },
  { nameAr: "النازعات", nameEn: "An-Nazi'at", verses: 46 },
  { nameAr: "عبس", nameEn: "Abasa", verses: 42 },
  { nameAr: "التكوير", nameEn: "At-Takwir", verses: 29 },
  { nameAr: "الانفطار", nameEn: "Al-Infitar", verses: 19 },
  { nameAr: "المطففين", nameEn: "Al-Mutaffifin", verses: 36 },
  { nameAr: "الانشقاق", nameEn: "Al-Inshiqaq", verses: 25 },
  { nameAr: "البروج", nameEn: "Al-Buruj", verses: 22 },
  { nameAr: "الطارق", nameEn: "At-Tariq", verses: 17 },
  { nameAr: "الأعلى", nameEn: "Al-A'la", verses: 19 },
  { nameAr: "الغاشية", nameEn: "Al-Ghashiyah", verses: 26 },
  { nameAr: "الفجر", nameEn: "Al-Fajr", verses: 30 },
  { nameAr: "البلد", nameEn: "Al-Balad", verses: 20 },
  { nameAr: "الشمس", nameEn: "Ash-Shams", verses: 15 },
  { nameAr: "الليل", nameEn: "Al-Layl", verses: 21 },
  { nameAr: "الضحى", nameEn: "Ad-Duha", verses: 11 },
  { nameAr: "الشرح", nameEn: "Ash-Sharh", verses: 8 },
  { nameAr: "التين", nameEn: "At-Tin", verses: 8 },
  { nameAr: "العلق", nameEn: "Al-'Alaq", verses: 19 },
  { nameAr: "القدر", nameEn: "Al-Qadr", verses: 5 },
  { nameAr: "البينة", nameEn: "Al-Bayyinah", verses: 8 },
  { nameAr: "الزلزلة", nameEn: "Az-Zalzalah", verses: 8 },
  { nameAr: "العاديات", nameEn: "Al-'Adiyat", verses: 11 },
  { nameAr: "القارعة", nameEn: "Al-Qari'ah", verses: 11 },
  { nameAr: "التكاثر", nameEn: "At-Takathur", verses: 8 },
  { nameAr: "العصر", nameEn: "Al-'Asr", verses: 3 },
  { nameAr: "الهمزة", nameEn: "Al-Humazah", verses: 9 },
  { nameAr: "الفيل", nameEn: "Al-Fil", verses: 5 },
  { nameAr: "قريش", nameEn: "Quraysh", verses: 4 },
  { nameAr: "الماعون", nameEn: "Al-Ma'un", verses: 7 },
  { nameAr: "الكوثر", nameEn: "Al-Kawthar", verses: 3 },
  { nameAr: "الكافرون", nameEn: "Al-Kafirun", verses: 6 },
  { nameAr: "النصر", nameEn: "An-Nasr", verses: 3 },
  { nameAr: "المسد", nameEn: "Al-Masad", verses: 5 },
  { nameAr: "الإخلاص", nameEn: "Al-Ikhlas", verses: 4 },
  { nameAr: "الفلق", nameEn: "Al-Falaq", verses: 5 },
  { nameAr: "الناس", nameEn: "An-Nas", verses: 6 },
];
interface JournalerProps {
  onSave: (entry: JournalEntry) => void;
  onNavigate: (view: AppView) => void;
  lang: Language;
  journals: JournalEntry[];
}

const Journaler: React.FC<JournalerProps> = ({ onSave, onNavigate, lang, journals }) => {
  const t = translations[lang] as typeof translations.en;
  
  const [dateInfo, setDateInfo] = useState<DateInfo>(getDateInfo());
  const [content, setContent] = useState('');
  
  const [checklist, setChecklist] = useState<DailyChecklist>({
    fajr: 0,
    dhuhr: 0,
    asr: 0,
    maghrib: 0,
    isha: 0,
    qiyam: 0,
    adhkarMorning: 0,
    adhkarEvening: 0,
    adhkarSleep: 0,
    quran: 0,
    quranDetail: {
      fromSurah: 0,
      fromVerse: 1,
      toSurah: 0,
      toVerse: 1,
    },
    gaze: 0,
    eating: 0,
    family: 0,
  });
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ points: number; feedback: string; mood: string } | null>(null);

  useEffect(() => {
    setDateInfo(getDateInfo());
  }, []);

  const updateChecklistItem = (key: keyof DailyChecklist, value: any) => {
    setChecklist(prev => ({ ...prev, [key]: value }));
  };

  const updateQuranProgress = (update: Partial<QuranProgress>) => {
    setChecklist(prev => ({
      ...prev,
      quranDetail: { ...prev.quranDetail!, ...update }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAnalyzing(true);
    try {
      const analysis = await analyzeJournal(content, lang, checklist);
      setResult(analysis);
      
      const newEntry: JournalEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        ramadanDay: null, // No longer tied to Ramadan
        content,
        points: analysis.points,
        feedback: analysis.feedback,
        mood: analysis.mood,
        checklist
      };
      
      onSave(newEntry);
    } catch (error) {
      alert(lang === 'ar' ? "فشل التحليل." : "Analysis failed.");
    } finally {
      setAnalyzing(false);
    }
  };

  const getVerseOptions = (surahIndex: number) => {
    const verseCount = SURAHS[surahIndex]?.verses || 1;
    return Array.from({ length: verseCount }, (_, i) => i + 1);
  };

  const RatingGroup: React.FC<{ 
    label: string; 
    itemKey: keyof DailyChecklist; 
    options: { label: string; value: number }[] 
  }> = ({ 
    label, 
    itemKey, 
    options 
  }) => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-gray-700 space-y-3 sm:space-y-0">
      <span className="text-gray-300 font-medium font-arabic text-lg sm:max-w-[40%]">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt.value}
            type="button"
            onClick={() => updateChecklistItem(itemKey, opt.value)}
            className={`px-3 py-2 rounded-xl text-[11px] font-bold transition-all border ${
              checklist[itemKey] === opt.value 
                ? 'bg-[#fbbf24] text-emerald-900 border-[#fbbf24] shadow-md scale-105' 
                : 'bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in slide-in-from-bottom-4 duration-500 pb-12">
      <header className="text-center space-y-4 bg-gray-900/50 backdrop-blur-sm py-6 rounded-3xl border border-gray-700/50 sticky top-4 z-20">
        <h2 className="text-3xl font-bold text-gray-200 font-arabic">{t.eveningReflection}</h2>
        <div className="text-gray-400 font-medium">
          <p>{dateInfo.gregorianDate}</p>
          <p className="font-arabic">{dateInfo.hijriDate}</p>
        </div>
      </header>

      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Section 1: Prayers & Worship */}
            <section className="bg-gray-900 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-700">
              <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center space-x-2 space-x-reverse border-b border-gray-700 pb-4">
                <span className="text-2xl">🕌</span>
                <span className="font-arabic">{t.worshipSection}</span>
              </h3>
              <div className="space-y-1">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2 mb-1">{t.prayersSection}</p>
                {(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const).map(pKey => (
                  <RatingGroup 
                    key={pKey}
                    label={t.prayers[pKey]} 
                    itemKey={pKey} 
                    options={[
                      { label: t.prayerMissed, value: 0 },
                      { label: t.prayerHome, value: 10 },
                      { label: t.prayerJamaa, value: 20 },
                    ]}
                  />
                ))}
                <div className="mt-4">
                  <RatingGroup 
                    label={t.checklist.qiyam} 
                    itemKey="qiyam" 
                    options={[
                      { label: t.qiyam0, value: 0 },
                      { label: t.qiyam10, value: 10 },
                      { label: t.qiyam20, value: 20 },
                    ]}
                  />
                </div>
              </div>
            </section>

            {/* Section 2: Adhkar */}
            <section className="bg-gray-900 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-700">
              <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center space-x-2 space-x-reverse border-b border-gray-700 pb-4">
                <span className="text-2xl">📿</span>
                <span className="font-arabic">{t.adhkarSection}</span>
              </h3>
              <div className="space-y-1">
                <RatingGroup 
                  label={t.checklist.adhkarMorning} 
                  itemKey="adhkarMorning" 
                  options={[
                    { label: t.azkarNone, value: 0 },
                    { label: t.azkarPartial, value: 5 },
                    { label: t.azkarComplete, value: 10 },
                  ]}
                />
                <RatingGroup 
                  label={t.checklist.adhkarEvening} 
                  itemKey="adhkarEvening" 
                  options={[
                    { label: t.azkarNone, value: 0 },
                    { label: t.azkarPartial, value: 5 },
                    { label: t.azkarComplete, value: 10 },
                  ]}
                />
                <RatingGroup 
                  label={t.checklist.adhkarSleep} 
                  itemKey="adhkarSleep" 
                  options={[
                    { label: t.azkarNone, value: 0 },
                    { label: t.azkarPartial, value: 5 },
                    { label: t.azkarComplete, value: 10 },
                  ]}
                />
              </div>
            </section>

            {/* Section 3: Etiquette */}
            <section className="bg-gray-900 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-700">
              <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center space-x-2 space-x-reverse border-b border-gray-700 pb-4">
                <span className="text-2xl">🤝</span>
                <span className="font-arabic">{t.etiquetteSection}</span>
              </h3>
              <div className="space-y-1">
                <RatingGroup 
                  label={t.checklist.gaze} 
                  itemKey="gaze" 
                  options={[
                    { label: t.gaze0, value: 0 },
                    { label: t.gaze10, value: 10 },
                    { label: t.gaze20, value: 20 },
                  ]}
                />
                <RatingGroup 
                  label={t.checklist.eating} 
                  itemKey="eating" 
                  options={[
                    { label: t.eat0, value: 0 },
                    { label: t.eat10, value: 10 },
                    { label: t.eat20, value: 20 },
                  ]}
                />
                <RatingGroup 
                  label={t.checklist.family} 
                  itemKey="family" 
                  options={[
                    { label: t.family0, value: 0 },
                    { label: t.family5, value: 5 },
                    { label: t.family10, value: 10 },
                  ]}
                />
              </div>
            </section>

            {/* Section 4: Quran Tracking Detailed */}
            <section className="bg-gray-900 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-700">
              <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center space-x-2 space-x-reverse border-b border-gray-700 pb-4">
                <span className="text-2xl">📖</span>
                <span className="font-arabic">{t.quranTracking}</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* From */}
                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-300 block uppercase tracking-wider">{t.fromSurah}</label>
                  <select 
                    value={checklist.quranDetail?.fromSurah}
                    onChange={(e) => updateQuranProgress({ fromSurah: parseInt(e.target.value), fromVerse: 1 })}
                    className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 font-arabic text-lg focus:ring-2 focus:ring-emerald-500 outline-none text-gray-200"
                  >
                    {SURAHS.map((s, idx) => (
                      <option key={idx} value={idx}>{lang === 'ar' ? s.nameAr : s.nameEn}</option>
                    ))}
                  </select>
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <label className="text-xs font-bold text-gray-400">{t.fromVerse}</label>
                    <select 
                      value={checklist.quranDetail?.fromVerse}
                      onChange={(e) => updateQuranProgress({ fromVerse: parseInt(e.target.value) })}
                      className="flex-1 p-2 rounded-lg border border-gray-700 bg-gray-900 text-gray-200"
                    >
                      {getVerseOptions(checklist.quranDetail?.fromSurah || 0).map(v => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* To */}
                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-300 block uppercase tracking-wider">{t.toSurah}</label>
                  <select 
                    value={checklist.quranDetail?.toSurah}
                    onChange={(e) => updateQuranProgress({ toSurah: parseInt(e.target.value), toVerse: 1 })}
                    className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 font-arabic text-lg focus:ring-2 focus:ring-emerald-500 outline-none text-gray-200"
                  >
                    {SURAHS.map((s, idx) => (
                      <option key={idx} value={idx}>{lang === 'ar' ? s.nameAr : s.nameEn}</option>
                    ))}
                  </select>
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <label className="text-xs font-bold text-gray-400">{t.toVerse}</label>
                    <select 
                      value={checklist.quranDetail?.toVerse}
                      onChange={(e) => updateQuranProgress({ toVerse: parseInt(e.target.value) })}
                      className="flex-1 p-2 rounded-lg border border-gray-700 bg-gray-900 text-gray-200"
                    >
                      {getVerseOptions(checklist.quranDetail?.toSurah || 0).map(v => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <RatingGroup 
                label={t.checklist.quran} 
                itemKey="quran" 
                options={[
                  { label: t.quranNone, value: 0 },
                  { label: t.quranSome, value: 5 },
                  { label: t.quranJuz, value: 10 },
                  { label: t.quranFull, value: 20 },
                ]}
              />
            </section>

            {/* Reflection Text Area */}
            <section className="space-y-4">
              <label className="block text-gray-300 font-bold font-arabic text-xl px-2">
                {t.latestReflection} <span className="text-gray-500 text-sm font-normal">({lang === 'ar' ? 'اختياري' : 'Optional'})</span>
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t.journalPlaceholder}
                className="w-full h-48 p-6 rounded-3xl bg-gray-900 border border-gray-700 shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none text-gray-300 leading-relaxed transition-all font-arabic text-lg"
              />
            </section>

            <button
              type="submit"
              disabled={analyzing}
              className="w-full bg-[#064e3b] text-white py-5 rounded-3xl font-bold shadow-lg hover:bg-emerald-800 transition-all disabled:opacity-50 flex items-center justify-center space-x-3 space-x-reverse sticky bottom-4 z-10"
            >
              {analyzing ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                  <span>{t.aiReflecting}</span>
                </>
              ) : (
                <span>{t.submitReflection}</span>
              )}
            </button>
        </form>
      ) : (
        <div className="bg-gray-900 p-8 md:p-12 rounded-[2.5rem] border border-gray-700 shadow-2xl space-y-10 text-center animate-in zoom-in duration-500">
          <div className="relative inline-block scale-125">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-gray-800" />
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364.4} strokeDashoffset={364.4 - (364.4 * result.points) / 100} className="text-[#fbbf24] transition-all duration-1000 ease-out" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-3xl font-bold text-gray-200">{result.points}</span>
              <span className="text-[10px] text-gray-400 font-bold uppercase">{t.points}</span>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-200 font-arabic">{t.mashaAllah}</h3>
            <p className="text-gray-300 italic text-xl leading-relaxed px-4 font-arabic">
              "{result.feedback}"
            </p>
            <div className="flex justify-center">
              <span className="bg-[#fbbf24] text-emerald-900 px-6 py-2 rounded-full text-sm font-bold shadow-sm">
                {t.mood}: {result.mood}
              </span>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button onClick={() => setResult(null)} className="px-6 py-4 rounded-2xl border-2 border-gray-700 text-gray-300 font-bold hover:bg-gray-800 transition-colors">
              {t.writeMore}
            </button>
            <button onClick={() => onNavigate('dashboard')} className="px-6 py-4 rounded-2xl bg-[#064e3b] text-white font-bold hover:bg-emerald-800 shadow-lg shadow-emerald-900/20 transition-all">
              {t.backHome}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Journaler;
