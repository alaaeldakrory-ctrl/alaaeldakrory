
import React, { useState, useEffect } from 'react';
import { AppView, JournalEntry, Language, User, ActivitySuggestion, AzkarCategory } from './types';
import { translations } from './translations';
import Dashboard from './src/components/Dashboard';
import Journaler from './src/components/Journaler';
import History from './src/components/History';
import Intentions from './src/components/Intentions';
import Stats from './src/components/Stats';
import Suggester from './src/components/Suggester';
import Login from './src/components/Login';
import AzkarReader from './src/components/AzkarReader';
import { onAuth, logout, fetchJournalsFromDb, saveJournalToDb, deleteJournalFromDb } from './services/firebase';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [suggestions, setSuggestions] = useState<ActivitySuggestion[]>([]);
  const [lang, setLang] = useState<Language>('ar');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);
  const [azkarCategory, setAzkarCategory] = useState<AzkarCategory | null>(null);


  const t = translations[lang];

  useEffect(() => {
    const savedLang = localStorage.getItem('ramadan_lang');
    if (savedLang) setLang(savedLang as Language);

    const unsubscribe = onAuth(async (firebaseUser) => {
      if (firebaseUser) {
        const userData: User = {
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || 'User',
          photoURL: firebaseUser.photoURL || ''
        };
        setUser(userData);
        setIsGuest(false);
        const dbJournals = await fetchJournalsFromDb(firebaseUser.uid);
        setJournals(dbJournals);
      } else {
        setUser(null);
        const guestJournals = localStorage.getItem('ramadan_guest_journals');
        setJournals(guestJournals ? JSON.parse(guestJournals) : []);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem('ramadan_lang', lang);
  }, [lang]);

  useEffect(() => {
    if (isGuest) {
      localStorage.setItem('ramadan_guest_journals', JSON.stringify(journals));
    }
  }, [journals, isGuest]);

  const handleSaveJournal = (entry: JournalEntry) => {
    const updatedJournals = [entry, ...journals.filter(j => j.ramadanDay !== entry.ramadanDay)]
      .sort((a, b) => b.ramadanDay - a.ramadanDay);
    
    setJournals(updatedJournals);
    
    if (user && !isGuest) {
      saveJournalToDb(user.uid, entry);
    }
  };

  const handleDeleteJournal = (ramadanDay: number) => {
    const updatedJournals = journals.filter(j => j.ramadanDay !== ramadanDay);
    setJournals(updatedJournals);

    if (user && !isGuest) {
      deleteJournalFromDb(user.uid, ramadanDay);
    }
  };
  
  const handleLogin = () => {
    // onAuth will handle user state change
    setLoading(true);
  };

  const handleContinueAsGuest = () => {
    setIsGuest(true);
    setUser({ uid: 'guest', displayName: 'Guest', photoURL: '' });
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setIsGuest(false);
    setJournals([]);
    setActiveView('dashboard');
  };

  const handleSuggestionsFound = (newSuggestions: ActivitySuggestion[]) => {
    setSuggestions(newSuggestions);
  };

  const toggleLang = () => setLang(prev => prev === 'en' ? 'ar' : 'en');

  const startAzkar = (category: AzkarCategory) => {
    setAzkarCategory(category);
    setActiveView('azkarReader');
  };

  const handleAzkarComplete = (points: number) => {
    console.log(`User earned ${points} points.`); // We can add more logic later
    alert(`Masha'Allah! You have earned ${points} points for completing your Azkar.`);
    setActiveView('journal');
    setAzkarCategory(null);
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Loading...</div>;
  }

  if (!user) {
    return <Login lang={lang} onLogin={handleLogin} onContinueAsGuest={handleContinueAsGuest} toggleLang={toggleLang} />;
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard journals={journals} onNavigate={setActiveView} lang={lang} />;
      case 'journal':
        return <Journaler onSave={handleSaveJournal} onNavigate={setActiveView} lang={lang} journals={journals} startAzkar={startAzkar} />;
      case 'history':
        return <History journals={journals} lang={lang} onDelete={handleDeleteJournal} />;
      case 'stats':
        return <Stats journals={journals} lang={lang} />;
      case 'intentions':
        return <Intentions lang={lang} />;
      case 'suggestions':
        return <Suggester onSuggestionsFound={handleSuggestionsFound} suggestions={suggestions} lang={lang} journals={journals} />;
      case 'azkarReader':
        if (azkarCategory) {
          return <AzkarReader lang={lang} category={azkarCategory} onComplete={handleAzkarComplete} />;
        }
        return <Journaler onSave={handleSaveJournal} onNavigate={setActiveView} lang={lang} journals={journals} startAzkar={startAzkar} />; // Fallback
      default:
        return <Dashboard journals={journals} onNavigate={setActiveView} lang={lang} />;
    }
  };

  return (
    <div className={`min-h-screen pb-20 md:pb-0 ${lang === 'ar' ? 'md:pr-20' : 'md:pl-20'} bg-gray-900 text-gray-200 ${lang === 'ar' ? 'text-right' : 'text-left'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {activeView !== 'azkarReader' && (
      <header className="bg-gray-800 border-b border-gray-700 p-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
        <div className="flex items-center space-x-2 space-x-reverse">
          <span className="text-2xl">🌙</span>
          <h1 className="text-xl font-bold font-arabic">{t.appName}</h1>
        </div>
        <div className="flex items-center space-x-4 space-x-reverse">
           <div className="text-xs md:text-sm italic opacity-80 hidden sm:block">
            {user.displayName}
          </div>
          <button onClick={handleLogout} className="text-xs bg-red-800 text-white px-3 py-1 rounded-full">{t.logout}</button>
          <button 
            onClick={toggleLang}
            className="bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold hover:bg-amber-300 transition-all"
          >
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
        </div>
      </header>
      )}

      <main className="max-w-4xl mx-auto p-4 md:p-8">
        {renderView()}
      </main>
      
      {activeView !== 'azkarReader' && (
        <>
          <nav className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 flex justify-around p-3 md:hidden z-50">
            <NavButton icon="🏠" label={t.navHome} active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
            <NavButton icon="✨" label={t.navIntentions} active={activeView === 'intentions'} onClick={() => setActiveView('intentions')} />
            <NavButton icon="💡" label={t.navSuggester} active={activeView === 'suggestions'} onClick={() => setActiveView('suggestions')} />
            <NavButton icon="📝" label={t.navJournal} active={activeView === 'journal'} onClick={() => setActiveView('journal')} />
            <NavButton icon="📜" label={t.navHistory} active={activeView === 'history'} onClick={() => setActiveView('history')} />
            <NavButton icon="📊" label={t.navStats} active={activeView === 'stats'} onClick={() => setActiveView('stats')} />
          </nav>

          <nav className={`hidden md:flex fixed top-0 bottom-0 w-20 bg-gray-800 border-r border-gray-700 flex-col items-center py-8 space-y-6 z-40 ${lang === 'ar' ? 'right-0 border-r-0 border-l' : 'left-0'}`}>
            <SideNavButton icon="🏠" label={t.navHome} active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
            <SideNavButton icon="✨" label={t.navIntentions} active={activeView === 'intentions'} onClick={() => setActiveView('intentions')} />
            <SideNavButton icon="💡" label={t.navSuggester} active={activeView === 'suggestions'} onClick={() => setActiveView('suggestions')} />
            <SideNavButton icon="📝" label={t.navJournal} active={activeView === 'journal'} onClick={() => setActiveView('journal')} />
            <SideNavButton icon="📜" label={t.navHistory} active={activeView === 'history'} onClick={() => setActiveView('history')} />
            <SideNavButton icon="📊" label={t.navStats} active={activeView === 'stats'} onClick={() => setActiveView('stats')} />
            <div className="mt-auto">
             {user.photoURL && <img src={user.photoURL} alt="user" className="w-12 h-12 rounded-full"/>}
            </div>
          </nav>
        </>
      )}
    </div>
  );
};

interface NavProps {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center space-y-1 transition-colors ${active ? 'text-amber-400 font-bold' : 'text-gray-400'}`}
  >
    <span className="text-xl">{icon}</span>
    <span className="text-[10px]">{label}</span>
  </button>
);

const SideNavButton: React.FC<NavProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    title={label}
    className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all relative group ${
      active ? 'bg-amber-400 text-gray-900 shadow-lg scale-105' : 'text-gray-400 hover:bg-gray-700'
    }`}
  >
    {icon}
  </button>
);

export default App;
