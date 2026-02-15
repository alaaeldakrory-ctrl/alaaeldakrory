import React, { useState } from 'react';
import { getAzkarByCategory } from '../services/azkarService';
import { Zikr } from '../data/azkar';
import { Language, AzkarCategory } from '../types';

interface AzkarReaderProps {
  lang: Language;
  category: AzkarCategory;
  onComplete: (points: number) => void;
}

const AzkarReader: React.FC<AzkarReaderProps> = ({ lang, category, onComplete }) => {
  const azkarList = getAzkarByCategory(category);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [points, setPoints] = useState(0);

  if (azkarList.length === 0) {
    return (
      <div className="p-4 text-center">
        <p>No Azkar found for this category.</p>
        <button onClick={() => onComplete(0)} className="mt-4 bg-gray-500 text-white px-4 py-2 rounded">
          Back
        </button>
      </div>
    );
  }

  const currentZikr: Zikr = azkarList[currentIndex];

  const handleNext = () => {
    // Award a point for completing the zikr
    const newPoints = points + 1;
    setPoints(newPoints);
    
    if (currentIndex < azkarList.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Last zikr completed
      onComplete(newPoints);
    }
  };

  const isLastZikr = currentIndex === azkarList.length - 1;

  return (
    <div className="h-screen w-full bg-emerald-50 text-gray-800 flex flex-col justify-between p-6 font-serif" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="flex-grow overflow-y-auto">
        <p className="text-right text-emerald-600 font-sans text-sm">{`${currentIndex + 1} / ${azkarList.length}`}</p>
        
        <div className="text-center my-4">
          <p className="text-3xl leading-loose font-arabic text-emerald-900" dir="rtl">{currentZikr.arabic}</p>
        </div>

        <div className="my-4 text-center">
            <p className="text-lg text-emerald-800">{currentZikr.translation}</p>
        </div>
        
        <div className="my-4 text-center">
            <p className="text-md italic text-emerald-700">{currentZikr.transliteration}</p>
        </div>

        <div className="text-center my-6">
          <p className="font-bold text-emerald-600 text-lg">
            {lang === 'ar' ? 'مرات التكرار' : 'Repetitions'}: {currentZikr.repetitions}
          </p>
        </div>
      </div>

      <div className="flex-shrink-0 pt-4">
        <button
          onClick={handleNext}
          className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all text-lg"
        >
          {isLastZikr 
            ? (lang === 'ar' ? `إنهاء وجمع ${points + 1} نقاط` : `Finish & Collect ${points + 1} Points`)
            : (lang === 'ar' ? 'التالي' : 'Next')
          }
        </button>
      </div>
    </div>
  );
};

export default AzkarReader;
