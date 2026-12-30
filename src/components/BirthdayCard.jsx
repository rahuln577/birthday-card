import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt, Sparkles, PartyPopper, Rocket, CheckCircle2 } from 'lucide-react';
import { DEMO_THEMES } from '../data/eventData';
import { CountdownTimer } from './CountdownTimer';
import { PartyBear, HappyBunny, PlayfulPuppy } from './mascots/KingdomMascots';
import { AstronautKitty, AstroDino, FriendlyRocket } from './mascots/SpaceMascots';
import { celebrationConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function BirthdayCard({ theme, onOpenRsvp, rsvpRecord }) {
  const config = DEMO_THEMES[theme];
  const isSpace = theme === 'space';

  const details = [
    {
      icon: Calendar,
      label: 'Date',
      value: config.dateLabel,
      kingdomColor: 'bg-pink-100 text-pink-600',
      spaceColor: 'bg-cyan-500/20 text-cyan-300',
    },
    {
      icon: Clock,
      label: 'Time',
      value: config.timeLabel,
      kingdomColor: 'bg-amber-100 text-amber-600',
      spaceColor: 'bg-yellow-400/20 text-yellow-300',
    },
    {
      icon: MapPin,
      label: 'Venue',
      value: config.venueName,
      sub: config.venueAddress,
      kingdomColor: 'bg-emerald-100 text-emerald-600',
      spaceColor: 'bg-fuchsia-500/20 text-fuchsia-300',
    },
    {
      icon: Shirt,
      label: 'Dress Code',
      value: config.dressCode,
      kingdomColor: 'bg-sky-100 text-sky-600',
      spaceColor: 'bg-indigo-400/25 text-indigo-200',
    },
  ];

  return (
    <motion.main
      key={`card-${theme}`}
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.96 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-24 pt-3 sm:px-6 sm:pt-5"
    >
      {/* Main Invitation Card */}
      <div
        className={`relative overflow-hidden rounded-[2rem] border-4 shadow-2xl ${
          isSpace
            ? 'bg-gradient-to-b from-indigo-950/90 via-slate-900/90 to-indigo-950/95 border-cyan-400/50 text-white shadow-cyan-500/20'
            : 'bg-white/92 border-white text-slate-800 shadow-pink-300/40'
        }`}
      >
        {/* Top Decorative Banner */}
        <div
          className={`relative px-5 pt-7 pb-6 sm:px-8 sm:pt-9 text-center ${
            isSpace
              ? 'bg-gradient-to-r from-indigo-900/80 via-purple-900/70 to-cyan-900/70 border-b border-cyan-400/25'
              : 'bg-gradient-to-r from-pink-100 via-amber-100 to-sky-100 border-b border-pink-200/70'
          }`}
        >
          {/* Theme Badge */}
          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-display text-xs sm:text-sm font-bold shadow-sm ${
              isSpace
                ? 'bg-slate-900/70 text-yellow-300 border border-cyan-400/40'
                : 'bg-white/90 text-pink-600 border border-pink-200'
            }`}
          >
            {isSpace ? <Rocket className="w-4 h-4 text-cyan-300" /> : <Sparkles className="w-4 h-4 text-amber-400" />}
            <span>{config.name}</span>
          </div>

          {/* Animated Mascot Trio */}
          <div className="mt-4 flex items-end justify-center gap-2 sm:gap-5">
            {isSpace ? (
              <>
                <AstroDino className="w-20 h-24 sm:w-28 sm:h-32" />
                <AstronautKitty className="w-24 h-28 sm:w-32 sm:h-36" />
                <FriendlyRocket className="w-16 h-24 sm:w-24 sm:h-32" />
              </>
            ) : (
              <>
                <HappyBunny className="w-20 h-28 sm:w-28 sm:h-36" />
                <PartyBear className="w-24 h-28 sm:w-32 sm:h-36" />
                <PlayfulPuppy className="w-20 h-24 sm:w-28 sm:h-32" />
              </>
            )}
          </div>

          {/* Title */}
          <p
            className={`mt-3 font-display text-xs sm:text-sm font-bold uppercase tracking-widest ${
              isSpace ? 'text-cyan-300' : 'text-pink-500'
            }`}
          >
            You’re Invited to Celebrate
          </p>
          <h1
            className={`mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight ${
              isSpace
                ? 'bg-gradient-to-r from-yellow-300 via-cyan-200 to-pink-300 bg-clip-text text-transparent'
                : 'bg-gradient-to-r from-pink-500 via-purple-600 to-sky-500 bg-clip-text text-transparent'
            }`}
          >
            {config.childName}
          </h1>
          <p
            className={`mx-auto mt-2 max-w-lg text-sm sm:text-base font-bold ${
              isSpace ? 'text-cyan-100' : 'text-slate-600'
            }`}
          >
            {config.tagline}
          </p>

          {/* Interactive Tap Hint */}
          <p
            className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${
              isSpace
                ? 'bg-indigo-950/70 text-yellow-200/90'
                : 'bg-white/75 text-purple-600'
            }`}
          >
            {isSpace
              ? 'Tip: Tap the stars, planets, rocket & space crew for cosmic confetti!'
              : 'Tip: Tap the floating balloons & party friends for magic confetti!'}
          </p>
        </div>

        {/* Card Body */}
        <div className="px-5 py-6 sm:px-8 sm:py-8 space-y-7">
          {/* Live Countdown Timer */}
          <CountdownTimer theme={theme} />

          {/* Event Details Grid */}
          <div>
            <h2
              className={`text-center font-display text-lg sm:text-xl font-extrabold mb-3.5 ${
                isSpace ? 'text-yellow-300' : 'text-purple-900'
              }`}
            >
              {isSpace ? 'Mission Details' : 'Party Details'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-start gap-3.5 rounded-2xl p-4 border-2 transition-transform hover:-translate-y-0.5 ${
                      isSpace
                        ? 'bg-slate-900/70 border-indigo-700/70'
                        : 'bg-gradient-to-br from-white to-pink-50/50 border-pink-100 shadow-sm'
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isSpace ? item.spaceColor : item.kingdomColor
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`font-display text-xs font-bold uppercase tracking-wider ${
                          isSpace ? 'text-cyan-300/90' : 'text-slate-400'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p
                        className={`font-display text-sm sm:text-base font-bold leading-snug break-words ${
                          isSpace ? 'text-white' : 'text-slate-800'
                        }`}
                      >
                        {item.value}
                      </p>
                      {item.sub && (
                        <p
                          className={`mt-0.5 text-xs font-semibold leading-snug ${
                            isSpace ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {item.sub}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Host Note */}
          <div
            className={`rounded-2xl p-4 sm:p-5 text-center border-2 border-dashed ${
              isSpace
                ? 'bg-indigo-900/40 border-cyan-400/40 text-cyan-100'
                : 'bg-amber-50/85 border-amber-300 text-amber-900'
            }`}
          >
            <p className="text-sm sm:text-base font-bold leading-relaxed">
              “{config.hostNote}”
            </p>
          </div>

          {/* RSVP Status Banner (if already submitted) */}
          {rsvpRecord && (
            <div
              className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${
                isSpace
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}
            >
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

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenRsvp}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 font-display text-lg font-extrabold ${
                isSpace
                  ? 'bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 text-slate-950 btn-toy-space'
                  : 'bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 text-white btn-toy-kingdom'
              }`}
            >
              <PartyPopper className="w-5 h-5" />
              <span>{rsvpRecord ? 'Update RSVP' : config.ctaRsvp}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                birthdayAudio.playPopSound('sparkle');
                celebrationConfetti(config.confettiColors);
              }}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-base font-bold border-2 transition-colors ${
                isSpace
                  ? 'bg-slate-800/80 border-cyan-400/40 text-cyan-200 hover:bg-slate-700'
                  : 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100'
              }`}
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
