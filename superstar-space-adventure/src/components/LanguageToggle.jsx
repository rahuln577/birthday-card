import React from 'react';
import { Languages } from 'lucide-react';

export function LanguageToggle({ lang, onChangeLang }) {
  return (
    <div className="fixed top-3 left-3 sm:top-4 sm:left-5 z-50">
      <div
        role="group"
        aria-label="Language selector"
        className="inline-flex items-center gap-1 rounded-full bg-slate-900/85 backdrop-blur-md p-1 shadow-lg border-2 border-cyan-400/45"
      >
        <span className="pl-2 pr-1 text-cyan-300 hidden sm:inline-flex" aria-hidden="true">
          <Languages className="w-4 h-4" />
        </span>
        <button
          type="button"
          onClick={() => onChangeLang('kn')}
          aria-pressed={lang === 'kn'}
          className={`rounded-full px-3 py-1 font-display text-xs sm:text-sm font-bold transition-all ${
            lang === 'kn'
              ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-sm'
              : 'text-slate-300 hover:text-cyan-200'
          }`}
        >
          ಕನ್ನಡ
        </button>
        <button
          type="button"
          onClick={() => onChangeLang('en')}
          aria-pressed={lang === 'en'}
          className={`rounded-full px-3 py-1 font-display text-xs sm:text-sm font-bold transition-all ${
            lang === 'en'
              ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-sm'
              : 'text-slate-300 hover:text-cyan-200'
          }`}
        >
          English
        </button>
      </div>
    </div>
  );
}
