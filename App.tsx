
import React, { useState, useEffect } from 'react';
import { AppView, JournalEntry, ActivitySuggestion, Language } from './types';
import { translations } from './translations';
import Dashboard from './components/Dashboard';
import Suggester from './components/Suggester';
import Journaler from './components/Journaler';
import History from './components/History';
import Intentions from './components/Intentions';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [suggestions, setSuggestions] = useState<ActivitySuggestion[]>([]);
  const [lang, setLang] = useState<Language>('en');

  const t = translations[lang] as typeof translations.en;

  // Load initial data from local storage
  useEffect(() => {
    const savedJournals = localStorage.getItem('ramadan_journals');
    if (savedJournals) {
      try {
        setJournals(JSON.parse(savedJournals));
      } catch (e) {
        console.error("Failed to parse journals", e);
      }
    }

    const savedLang = localStorage.getItem('ramadan_lang');
    if (savedLang) setLang(savedLang as Language);
  }, []);

  // Persist language
  useEffect(() => {
    localStorage.setItem('ramadan_lang', lang);
  }, [lang]);

  // Persist journals
  useEffect(() => {
    localStorage.setItem('ramadan_journals', JSON.stringify(journals));
  }, [journals]);

  const addJournalEntry = (entry: JournalEntry) => {
    setJournals(prev => {
      const filtered = prev.filter(j => j.ramadanDay !== entry.ramadanDay);
      return [entry, ...filtered].sort((a, b) => b.ramadanDay - a.ramadanDay);
    });
  };

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  };

  const currentDay = journals.length > 0 ? Math.max(...journals.map(j => j.ramadanDay)) : 0;
  const headerDayText = t.dayOfRamadan.replace('{day}', (currentDay || 1).toString());

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard journals={journals} onNavigate={setActiveView} lang={lang} />;
      case 'suggestions':
        return <Suggester onSuggestionsFound={setSuggestions} suggestions={suggestions} lang={lang} journals={journals} />;
      case 'journal':
        return <Journaler onSave={addJournalEntry} onNavigate={setActiveView} lang={lang} journals={journals} />;
      case 'history':
        return <History journals={journals} lang={lang} />;
      case 'intentions':
        return <Intentions lang={lang} />;
      default:
        return <Dashboard journals={journals} onNavigate={setActiveView} lang={lang} />;
    }
  };

  return (
    <div className={`min-h-screen pb-20 md:pb-0 md:pl-20 bg-[#fcfaf2] ${lang === 'ar' ? 'text-right' : 'text-left'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <header className="bg-[#064e3b] text-[#fbbf24] p-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
        <div className="flex items-center space-x-2 space-x-reverse">
          <span className="text-2xl">🌙</span>
          <h1 className="text-xl font-bold font-arabic">{t.appName}</h1>
        </div>
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="text-xs md:text-sm italic opacity-80 hidden sm:block">
            {headerDayText}
          </div>
          <button 
            onClick={toggleLang}
            className="bg-[#fbbf24] text-[#064e3b] px-3 py-1 rounded-full text-xs font-bold hover:bg-yellow-400 transition-all"
          >
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-8">
        {renderView()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-emerald-100 flex justify-around p-3 md:hidden z-50">
        <NavButton icon="🏠" label={t.navHome} active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
        <NavButton icon="💡" label={t.navSuggest} active={activeView === 'suggestions'} onClick={() => setActiveView('suggestions')} />
        <NavButton icon="✨" label={t.navIntentions} active={activeView === 'intentions'} onClick={() => setActiveView('intentions')} />
        <NavButton icon="📝" label={t.navJournal} active={activeView === 'journal'} onClick={() => setActiveView('journal')} />
        <NavButton icon="📊" label={t.navStats} active={activeView === 'history'} onClick={() => setActiveView('history')} />
      </nav>

      <nav className={`hidden md:flex fixed top-0 bottom-0 w-20 bg-[#064e3b] flex-col items-center py-8 space-y-10 z-40 ${lang === 'ar' ? 'right-0' : 'left-0'}`}>
        <SideNavButton icon="🏠" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
        <SideNavButton icon="💡" active={activeView === 'suggestions'} onClick={() => setActiveView('suggestions')} />
        <SideNavButton icon="✨" active={activeView === 'intentions'} onClick={() => setActiveView('intentions')} />
        <SideNavButton icon="📝" active={activeView === 'journal'} onClick={() => setActiveView('journal')} />
        <SideNavButton icon="📊" active={activeView === 'history'} onClick={() => setActiveView('history')} />
      </nav>
    </div>
  );
};

interface NavProps {
  icon: string;
  label?: string;
  active: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center space-y-1 transition-colors ${active ? 'text-emerald-700 font-bold' : 'text-gray-400'}`}
  >
    <span className="text-xl">{icon}</span>
    <span className="text-[10px]">{label}</span>
  </button>
);

const SideNavButton: React.FC<NavProps> = ({ icon, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all ${
      active ? 'bg-[#fbbf24] text-[#064e3b] shadow-lg scale-110' : 'text-emerald-100 hover:bg-emerald-800'
    }`}
  >
    {icon}
  </button>
);

export default App;
