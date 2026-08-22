import React from 'react';
import { Phone, Mail, MapPin, Globe2, Sun, Moon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export const TopBar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <div id="top-bar" className="bg-emerald-950 dark:bg-slate-950 text-white text-[11px] py-2 px-4 sm:px-8 border-b border-white/10 dark:border-slate-800 font-medium transition-colors duration-300">
      <div className="max-w-7xl mx-auto w-full flex flex-wrap justify-between items-center gap-2">
        {/* Left Side: Institutional Tutelage & Contact details */}
        <div className="flex items-center flex-wrap gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold pr-3 border-r border-white/15">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="truncate max-w-[280px] sm:max-w-none">{t.topBar.tutelage}</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors">
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.topBar.phone}</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <a href={`mailto:${t.topBar.email}`} className="hover:underline">{t.topBar.email}</a>
          </span>
          <span className="hidden lg:flex items-center gap-1.5 text-slate-200">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.topBar.location}</span>
          </span>
        </div>

        {/* Right Side: Theme Switcher & Language Switcher */}
        <div className="flex items-center space-x-3 ml-auto">
          {/* Night Mode / Day Mode Theme Switcher */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.topBar.themeLight : t.topBar.themeDark}
            title={theme === 'dark' ? t.topBar.themeLight : t.topBar.themeDark}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-200 hover:text-white transition-all cursor-pointer border border-white/10 dark:border-slate-700"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                <span className="text-[10px] font-semibold text-amber-300 hidden sm:inline">{t.topBar.themeLight}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-slate-200" />
                <span className="text-[10px] font-semibold text-slate-200 hidden sm:inline">{t.topBar.themeDark}</span>
              </>
            )}
          </button>

          {/* Language Switcher */}
          <div className="flex items-center space-x-1 bg-white/10 dark:bg-slate-800/80 px-2 py-0.5 rounded-full border border-white/10 dark:border-slate-700 text-[11px]">
            <Globe2 className="w-3 h-3 text-amber-400" />
            <button
              onClick={() => setLanguage('fr')}
              aria-label="Passer en Français"
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                language === 'fr'
                  ? 'bg-amber-400 text-emerald-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage('en')}
              aria-label="Switch to English"
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-amber-400 text-emerald-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


