import React from 'react';
import { Sparkles, Rocket, RotateCcw } from 'lucide-react';
import { DEMO_THEMES } from '../data/eventData';

export function DemoSwitcher({ activeTheme, onSelectTheme, isOpened, onReplayEnvelope }) {
  const isSpace = activeTheme === 'space';

  return (
    <header className="sticky top-0 z-40 w-full px-3 py-3 sm:px-6">
      <div
        className={`mx-auto max-w-4xl rounded-2xl border px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md shadow-lg transition-colors duration-300 flex flex-wrap items-center justify-between gap-2 ${
          isSpace
            ? 'bg-slate-900/75 border-cyan-400/30 text-white'
            : 'bg-white/80 border-pink-200/80 text-slate-800'
        }`}
      >
        {/* Brand / Showcase Label */}
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${
              isSpace
                ? 'bg-gradient-to-br from-cyan-400 to-indigo-500'
                : 'bg-gradient-to-br from-pink-500 to-amber-400'
            }`}
          >
            {isSpace ? <Rocket className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          </span>
          <div className="leading-tight truncate">
            <p className="font-display text-sm sm:text-base font-bold tracking-tight truncate">
              Invite Demos
            </p>
            <p
              className={`text-[11px] font-semibold hidden sm:block ${
                isSpace ? 'text-cyan-200/80' : 'text-slate-500'
              }`}
            >
              Interactive Marketing Showcase
            </p>
          </div>
        </div>

        {/* Theme Toggle Pills */}
        <div
          role="tablist"
          aria-label="Birthday invitation theme demos"
          className={`flex items-center rounded-xl p-1 gap-1 ${
            isSpace ? 'bg-slate-800/90' : 'bg-pink-50/90'
          }`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTheme === 'kingdom'}
            onClick={() => onSelectTheme('kingdom')}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 sm:px-3.5 text-xs sm:text-sm font-display font-semibold transition-all whitespace-nowrap ${
              activeTheme === 'kingdom'
                ? 'bg-gradient-to-r from-pink-500 to-amber-400 text-white shadow-md'
                : isSpace
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-pink-600'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{DEMO_THEMES.kingdom.shortName}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTheme === 'space'}
            onClick={() => onSelectTheme('space')}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 sm:px-3.5 text-xs sm:text-sm font-display font-semibold transition-all whitespace-nowrap ${
              activeTheme === 'space'
                ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-md'
                : 'text-slate-600 hover:text-indigo-600'
            }`}
          >
            <Rocket className="w-3.5 h-3.5 shrink-0" />
            <span>{DEMO_THEMES.space.shortName}</span>
          </button>
        </div>

        {/* Replay Envelope Button (when card is open) */}
        {isOpened && (
          <button
            type="button"
            onClick={onReplayEnvelope}
            title="Replay envelope animation"
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold transition-colors ${
              isSpace
                ? 'bg-indigo-800/80 text-cyan-200 hover:bg-indigo-700'
                : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Replay</span>
          </button>
        )}
      </div>
    </header>
  );
}
