import React from 'react';
import { Languages } from 'lucide-react';

export function LanguageToggle({ lang, onChangeLang }) {
  return (
    <div className="fixed top-3 left-3 sm:top-4 sm:left-5 z-50">
      <div
        role="group"
        aria-label="Language selector"
        className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md p-1 shadow-lg border-2 border-pink-200"
      >
        <span className="pl-2 pr-1 text-pink-500 hidden sm:inline-flex" aria-hidden="true">
          <Languages className="w-4 h-4" />
        </span>
        <button
          type="button"
          onClick={() => onChangeLang('kn')}
          aria-pressed={lang === 'kn'}
          className={`rounded-full px-3 py-1 font-display text-xs sm:text-sm font-bold transition-all ${
            lang === 'kn'
              ? 'bg-gradient-to-r from-pink-500 to-amber-400 text-white shadow-sm'
              : 'text-slate-600 hover:text-pink-600'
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
              ? 'bg-gradient-to-r from-pink-500 to-amber-400 text-white shadow-sm'
              : 'text-slate-600 hover:text-pink-600'
          }`}
        >
          English
        </button>
      </div>
    </div>
  );
}
