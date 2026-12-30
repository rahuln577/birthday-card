import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt, Sparkles, PartyPopper, Rocket, CheckCircle2, RotateCcw } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';
import { CountdownTimer } from './CountdownTimer';
import { AstronautKitty, AstroDino, FriendlyRocket } from './SpaceMascots';
import { celebrationConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function BirthdayCard({ onOpenRsvp, onReplayEnvelope, rsvpRecord }) {
  const details = [
    { icon: Calendar, label: 'Date', value: EVENT_CONFIG.dateLabel, color: 'bg-cyan-500/20 text-cyan-300' },
    { icon: Clock, label: 'Time', value: EVENT_CONFIG.timeLabel, color: 'bg-yellow-400/20 text-yellow-300' },
    {
      icon: MapPin,
      label: 'Venue',
      value: EVENT_CONFIG.venueName,
      sub: EVENT_CONFIG.venueAddress,
      color: 'bg-fuchsia-500/20 text-fuchsia-300',
    },
    { icon: Shirt, label: 'Dress Code', value: EVENT_CONFIG.dressCode, color: 'bg-indigo-400/25 text-indigo-200' },
  ];

  return (
    <motion.main
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.96 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10"
    >
      <div className="relative overflow-hidden rounded-[2rem] border-4 shadow-2xl bg-gradient-to-b from-indigo-950/90 via-slate-900/90 to-indigo-950/95 border-cyan-400/50 text-white shadow-cyan-500/20">
        {/* Top Banner */}
        <div className="relative px-5 pt-7 pb-6 sm:px-8 sm:pt-9 text-center bg-gradient-to-r from-indigo-900/80 via-purple-900/70 to-cyan-900/70 border-b border-cyan-400/25">
          <button
            type="button"
            onClick={onReplayEnvelope}
            title="Replay envelope animation"
            className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold bg-indigo-800/85 text-cyan-200 hover:bg-indigo-700 shadow-sm transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-display text-xs sm:text-sm font-bold shadow-sm bg-slate-900/70 text-yellow-300 border border-cyan-400/40">
            <Rocket className="w-4 h-4 text-cyan-300" />
            <span>{EVENT_CONFIG.themeName}</span>
          </div>

          <div className="mt-4 flex items-end justify-center gap-2 sm:gap-5">
            <AstroDino className="w-20 h-24 sm:w-28 sm:h-32" />
            <AstronautKitty className="w-24 h-28 sm:w-32 sm:h-36" />
            <FriendlyRocket className="w-16 h-24 sm:w-24 sm:h-32" />
          </div>

          <p className="mt-3 font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-300">
            You’re Invited to Celebrate
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-yellow-300 via-cyan-200 to-pink-300 bg-clip-text text-transparent">
            {EVENT_CONFIG.childName}
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm sm:text-base font-bold text-cyan-100">
            {EVENT_CONFIG.tagline}
          </p>

          <p className="mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold bg-indigo-950/70 text-yellow-200/90">
            Tip: Tap the stars, planets, rocket & space crew for cosmic confetti!
          </p>
        </div>

        {/* Card Body */}
        <div className="px-5 py-6 sm:px-8 sm:py-8 space-y-7">
          <CountdownTimer />

          <div>
            <h2 className="text-center font-display text-lg sm:text-xl font-extrabold mb-3.5 text-yellow-300">
              Mission Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 rounded-2xl p-4 border-2 transition-transform hover:-translate-y-0.5 bg-slate-900/70 border-indigo-700/70"
                  >
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-cyan-300/90">
                        {item.label}
                      </p>
                      <p className="font-display text-sm sm:text-base font-bold leading-snug break-words text-white">
                        {item.value}
                      </p>
                      {item.sub && (
                        <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-300">
                          {item.sub}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl p-4 sm:p-5 text-center border-2 border-dashed bg-indigo-900/40 border-cyan-400/40 text-cyan-100">
            <p className="text-sm sm:text-base font-bold leading-relaxed">“{EVENT_CONFIG.hostNote}”</p>
          </div>

          {rsvpRecord && (
            <div className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>
                RSVP saved for {rsvpRecord.guestName} (
                {rsvpRecord.attending === 'yes'
                  ? `Attending · ${rsvpRecord.kidsCount} ${rsvpRecord.kidsCount === 1 ? 'kid' : 'kids'}`
                  : 'Unable to attend'}
                )
              </span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenRsvp}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 font-display text-lg font-extrabold bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 text-slate-950 btn-toy-space"
            >
              <PartyPopper className="w-5 h-5" />
              <span>{rsvpRecord ? 'Update RSVP' : EVENT_CONFIG.ctaRsvp}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                birthdayAudio.playPopSound('sparkle');
                celebrationConfetti(EVENT_CONFIG.confettiColors);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-base font-bold border-2 transition-colors bg-slate-800/80 border-cyan-400/40 text-cyan-200 hover:bg-slate-700"
            >
              <Sparkles className="w-5 h-5" />
              <span>Pop Confetti!</span>
            </button>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
