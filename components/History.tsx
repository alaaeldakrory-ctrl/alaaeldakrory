
import React, { useState } from 'react';
import { JournalEntry, Language } from '../types';
import { translations } from '../translations';

// Data for Quran Surahs and their verse counts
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

interface HistoryProps {
  journals: JournalEntry[];
  lang: Language;
  onDelete: (ramadanDay: number) => void;
}

const History: React.FC<HistoryProps> = ({ journals, lang, onDelete }) => {
  const t = translations[lang];
  const [confirmingDelete, setConfirmingDelete] = useState<number | null>(null);

  const handleDelete = (ramadanDay: number) => {
    onDelete(ramadanDay);
    setConfirmingDelete(null);
  };

  const formatQuranProgress = (journal: JournalEntry) => {
    if (!journal.checklist || !journal.checklist.quranDetail) return null;
    
    const { fromSurah: fromSurahIdx, toSurah: toSurahIdx, fromVerse, toVerse } = journal.checklist.quranDetail;
    
    // Check if reading was logged
    if (fromSurahIdx === 0 && toSurahIdx === 0 && fromVerse <= 1 && toVerse <= 1) return null;

    const fromSurah = SURAHS[fromSurahIdx];
    const toSurah = SURAHS[toSurahIdx];

    if (!fromSurah || !toSurah) return null;

    const fromSurahName = lang === 'ar' ? fromSurah.nameAr : fromSurah.nameEn;
    const toSurahName = lang === 'ar' ? toSurah.nameAr : toSurah.nameEn;

    if (fromSurahIdx === toSurahIdx) {
        return `${fromSurahName}: ${fromVerse} - ${toVerse}`;
    }

    return `${t.from || 'From'}: ${fromSurahName} ${fromVerse} ${t.to || 'to'}: ${toSurahName} ${toVerse}`;
  }

  if (journals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="text-6xl">📜</div>
        <h3 className="text-xl font-bold text-gray-200">{t.noHistory}</h3>
        <p className="text-gray-400">{t.noHistorySub}</p>
      </div>
    );
  }

  const sortedJournals = [...journals].sort((a, b) => b.ramadanDay - a.ramadanDay);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-gray-200 font-arabic">{t.yourJourney}</h2>
      </header>

      <div className={`relative space-y-8 ${lang === 'ar' ? 'mr-5' : 'ml-5'} before:absolute before:inset-0 ${lang === 'ar' ? 'before:mr-5' : 'before:ml-5'} before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-600 before:to-transparent`}>
        {sortedJournals.map((journal) => {
          const quranProgressText = formatQuranProgress(journal);
          return (
            <div key={journal.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 bg-gray-800 text-yellow-400 shadow-sm shrink-0 md:order-1 ${lang === 'ar' ? 'md:group-odd:translate-x-1/2 md:group-even:-translate-x-1/2' : 'md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2'}`}>
                🌙
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-900 p-6 rounded-3xl shadow-sm border border-gray-700 transition-all hover:shadow-md relative">
                {confirmingDelete === journal.ramadanDay ? (
                  <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-4 z-10 rounded-3xl">
                    <p className="text-white font-bold">{t.confirmDelete}</p>
                    <div className="flex space-x-4">
                      <button onClick={() => handleDelete(journal.ramadanDay)} className="px-4 py-2 bg-red-600 text-white rounded-lg">{t.delete}</button>
                      <button onClick={() => setConfirmingDelete(null)} className="px-4 py-2 bg-gray-700 text-white rounded-lg">{t.cancel}</button>
                    </div>
                  </div>
                ) : null}
                <div className="flex justify-between items-start mb-2">
                  <time className="font-bold text-gray-200 text-sm font-arabic">
                    {t.dayOfRamadan.replace('{day}', journal.ramadanDay.toString())}
                  </time>
                  <button onClick={() => setConfirmingDelete(journal.ramadanDay)} className="text-gray-500 hover:text-red-500 text-xs">🗑️</button>
                </div>
                 <span className="absolute top-4 right-4 text-yellow-300 font-bold bg-gray-800 px-2 py-0.5 rounded text-[10px] font-arabic">
                    {journal.points.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} {t.points}
                  </span>
                <div className="text-gray-400 text-sm line-clamp-2 mb-3 font-arabic">
                  {journal.content}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-800">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider font-arabic">{t.quranWerd}</h4>
                    {quranProgressText ? (
                        <p className="text-gray-300 text-sm mt-1 font-arabic">
                            {quranProgressText}
                        </p>
                    ) : (
                        <p className="text-red-500 text-sm mt-1 font-arabic">
                            {t.missedWerd}
                        </p>
                    )}
                </div>

                <div className="text-gray-300 text-xs italic bg-gray-800 p-3 rounded-xl border border-gray-700/50 mt-4 font-arabic">
                  {journal.feedback}
                </div>
              </div>
            </div>
          )}
        )}
      </div>
    </div>
  );
};

export default History;
