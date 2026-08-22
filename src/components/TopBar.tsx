import React from 'react';
import { Phone, Mail, MapPin, Globe2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TopBar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div id="top-bar" className="bg-emerald-950 text-white text-[11px] py-2 px-4 sm:px-8 flex justify-between items-center border-b border-white/10 hidden md:flex font-medium">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        {/* Left Side: Institutional Tutelage & Contact details */}
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold pr-3 border-r border-white/15">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span>{t.topBar.tutelage}</span>
          </span>
          <span className="flex items-center gap-2 text-slate-200 hover:text-amber-400 transition-colors">
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.topBar.phone}</span>
          </span>
          <span className="flex items-center gap-2 text-slate-200 hover:text-amber-400 transition-colors">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <a href={`mailto:${t.topBar.email}`} className="hover:underline">{t.topBar.email}</a>
          </span>
          <span className="flex items-center gap-2 text-slate-200">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.topBar.location}</span>
          </span>
        </div>

        {/* Right Side: Social Media & Language Switcher */}
        <div className="flex items-center gap-5">
          <div className="flex gap-4 text-slate-300 opacity-90 text-[11px]">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">Twitter</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">LinkedIn</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">YouTube</a>
          </div>
          <div className="flex items-center space-x-1.5 pl-4 border-l border-white/15 text-[11px]">
            <Globe2 className="w-3.5 h-3.5 text-amber-400" />
            <button
              onClick={() => setLanguage('fr')}
              aria-label="Passer en Français"
              className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                language === 'fr'
                  ? 'bg-amber-400 text-emerald-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              FR
            </button>
            <span className="text-white/30 select-none">|</span>
            <button
              onClick={() => setLanguage('en')}
              aria-label="Switch to English"
              className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors cursor-pointer ${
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

