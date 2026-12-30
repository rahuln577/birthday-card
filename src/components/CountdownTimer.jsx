import React, { useEffect, useState } from 'react';
import { PARTY_TARGET_DATE } from '../data/eventData';

function getTimeLeft() {
  const diff = Math.max(0, PARTY_TARGET_DATE.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function CountdownTimer({ theme }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const isSpace = theme === 'space';

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days, kingdomBg: 'from-pink-400 to-rose-400', spaceBg: 'from-cyan-400 to-blue-500' },
    { label: 'Hours', value: timeLeft.hours, kingdomBg: 'from-amber-400 to-orange-400', spaceBg: 'from-violet-400 to-indigo-500' },
    { label: 'Mins', value: timeLeft.minutes, kingdomBg: 'from-emerald-400 to-teal-400', spaceBg: 'from-fuchsia-400 to-pink-500' },
    { label: 'Secs', value: timeLeft.seconds, kingdomBg: 'from-sky-400 to-indigo-400', spaceBg: 'from-amber-300 to-yellow-500' },
  ];

  return (
    <div className="w-full">
      <p
        className={`text-center font-display text-xs sm:text-sm font-bold uppercase tracking-wider mb-2.5 ${
          isSpace ? 'text-cyan-300' : 'text-purple-600'
        }`}
      >
        {isSpace ? 'Countdown to Blast Off' : 'Party Countdown'}
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto">
        {units.map((u) => (
          <div
            key={u.label}
            className={`rounded-2xl p-2.5 sm:p-3 text-center shadow-md border-2 ${
              isSpace
                ? 'bg-slate-900/70 border-cyan-400/35'
                : 'bg-white border-white/90'
            }`}
          >
            <div
              className={`mx-auto mb-1 flex h-10 sm:h-12 items-center justify-center rounded-xl bg-gradient-to-br ${
                isSpace ? u.spaceBg : u.kingdomBg
              } font-display text-xl sm:text-2xl font-extrabold ${
                isSpace && u.label === 'Secs' ? 'text-slate-950' : 'text-white'
              } shadow-inner`}
            >
              {String(u.value).padStart(2, '0')}
            </div>
            <span
              className={`font-display text-[11px] sm:text-xs font-bold ${
                isSpace ? 'text-cyan-100' : 'text-slate-600'
              }`}
            >
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
