import React, { useEffect, useState } from 'react';
import { PARTY_TARGET_DATE } from '../data/eventData';

function getTimeLeft() {
  const diff = Math.max(0, PARTY_TARGET_DATE.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({ t }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: t.units.days, value: timeLeft.days, bg: 'from-cyan-400 to-blue-500', darkText: false },
    { label: t.units.hours, value: timeLeft.hours, bg: 'from-violet-400 to-indigo-500', darkText: false },
    { label: t.units.mins, value: timeLeft.minutes, bg: 'from-fuchsia-400 to-pink-500', darkText: false },
    { label: t.units.secs, value: timeLeft.seconds, bg: 'from-amber-300 to-yellow-500', darkText: true },
  ];

  return (
    <div className="w-full">
      <p className="text-center font-display text-xs sm:text-sm font-bold uppercase tracking-wider mb-2.5 text-cyan-300">
        {t.countdownTitle}
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-2xl p-2 sm:p-3 text-center shadow-md border-2 bg-slate-900/70 border-cyan-400/35"
          >
            <div
              className={`mx-auto mb-1 flex h-10 sm:h-12 items-center justify-center rounded-xl bg-gradient-to-br ${u.bg} font-display text-xl sm:text-2xl font-extrabold ${
                u.darkText ? 'text-slate-950' : 'text-white'
              } shadow-inner`}
            >
              {String(u.value).padStart(2, '0')}
            </div>
            <span className="font-display text-[10px] sm:text-xs font-bold text-cyan-100 leading-tight block">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
