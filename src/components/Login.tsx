
import React, { useState } from 'react';
import { loginWithGoogle } from '../../services/firebase';
import { Language } from '../../types';
import { translations } from '../../translations';

interface LoginProps {
  lang: Language;
  onLogin: () => void;
  onContinueAsGuest: () => void;
  toggleLang: () => void;
}

const Login: React.FC<LoginProps> = ({ lang, onLogin, onContinueAsGuest, toggleLang }) => {
  const t = translations[lang] as typeof translations.en;
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      await loginWithGoogle();
      onLogin();
    } catch (error: any) {
      console.error("Login attempt failed:", error);
      
      let msg = lang === 'ar' ? "فشل تسجيل الدخول." : "Login failed.";
      
      if (error.code === 'auth/unauthorized-domain') {
        msg = lang === 'ar'
          ? "هذا النطاق غير مصرح به في إعدادات Firebase. يرجى إضافة هذا الرابط إلى 'النطاقات المصرح بها' في لوحة تحكم Firebase."
          : `This domain (${window.location.hostname}) is not authorized in your Firebase console. Please add it to "Authorized domains" in Firebase > Auth > Settings.`;
      } else if (error.code === 'auth/popup-blocked') {
        msg = lang === 'ar' ? "تم حظر النافذة المنبثقة." : "Popup blocked by browser.";
      } else {
        msg += ` (${error.code || error.message})`;
      }
      
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#fcfaf2] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-900/5 rounded-full -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full -ml-32 -mb-32"></div>
      
      <div className="max-w-md w-full space-y-12 text-center relative z-10">
        <div className="space-y-4">
          <div className="w-24 h-24 bg-[#064e3b] text-[#fbbf24] rounded-[2rem] flex items-center justify-center text-5xl mx-auto shadow-2xl transform hover:rotate-12 transition-transform duration-500">
            🌙
          </div>
          <h1 className="text-4xl font-bold text-emerald-900 font-arabic">{t.appName}</h1>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-xl border border-emerald-50 space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-emerald-800 font-arabic leading-tight">{t.loginRequired}</h2>
            <p className="text-gray-500 text-sm leading-relaxed">{t.loginSub}</p>
          </div>

          {errorMessage && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-700 text-xs rounded-xl font-medium text-left leading-relaxed">
              <strong>Error:</strong> {errorMessage}
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-[#064e3b] text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 space-x-reverse hover:bg-emerald-800 transition-all shadow-lg active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span>{t.signInWithGoogle}</span>
                </>
              )}
            </button>

            <button
              onClick={onContinueAsGuest}
              className="w-full bg-emerald-50 text-emerald-800 py-3 rounded-2xl font-bold hover:bg-emerald-100 transition-all text-sm"
            >
              {lang === 'ar' ? 'المتابعة كزائر' : 'Continue as Guest'}
            </button>
          </div>
        </div>

        <button 
          onClick={toggleLang}
          className="text-emerald-700 font-bold text-sm hover:underline"
        >
          {lang === 'en' ? 'تغيير للغة العربية' : 'Switch to English'}
        </button>
      </div>
    </div>
  );
};

export default Login;
