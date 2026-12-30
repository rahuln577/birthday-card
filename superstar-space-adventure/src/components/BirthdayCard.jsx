import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt, Sparkles, PartyPopper, Rocket, CheckCircle2, RotateCcw, Navigation } from 'lucide-react';
import { CONFETTI_COLORS, BABY_PHOTOS, VENUE_MAP_URL } from '../data/eventData';
import { CountdownTimer } from './CountdownTimer';
import { BabyPhotoGallery } from './BabyPhotoGallery';
import { AstronautKitty, AstroDino, FriendlyRocket } from './SpaceMascots';
import { celebrationConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function BirthdayCard({ lang, t, onOpenRsvp, onReplayEnvelope, rsvpRecord }) {
  const details = [
    { icon: Calendar, label: t.labels.date, value: t.dateLabel, color: 'bg-cyan-500/20 text-cyan-300' },
    { icon: Clock, label: t.labels.time, value: t.timeLabel, color: 'bg-yellow-400/20 text-yellow-300' },
    {
      icon: MapPin,
      label: t.labels.venue,
      value: t.venueName,
      sub: t.venueAddress,
      mapUrl: VENUE_MAP_URL,
      color: 'bg-fuchsia-500/20 text-fuchsia-300',
    },
    { icon: Shirt, label: t.labels.dressCode, value: t.dressCode, color: 'bg-indigo-400/25 text-indigo-200' },
  ];

  return (
    <motion.main
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.96 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-24 pt-16 sm:px-6 sm:pt-16"
    >
      <div className="relative overflow-hidden rounded-[2rem] border-4 shadow-2xl bg-gradient-to-b from-indigo-950/90 via-slate-900/90 to-indigo-950/95 border-cyan-400/50 text-white shadow-cyan-500/20">
        {/* Top Banner */}
        <div className="relative px-5 pt-7 pb-6 sm:px-8 sm:pt-9 text-center bg-gradient-to-r from-indigo-900/80 via-purple-900/70 to-cyan-900/70 border-b border-cyan-400/25">
          <button
            type="button"
            onClick={onReplayEnvelope}
            title={t.replay}
            className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold bg-indigo-800/85 text-cyan-200 hover:bg-indigo-700 shadow-sm transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.replay}</span>
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-display text-xs sm:text-sm font-bold shadow-sm bg-slate-900/70 text-yellow-300 border border-cyan-400/40">
            <Rocket className="w-4 h-4 text-cyan-300" />
            <span>{t.themeName}</span>
          </div>

          {/* Featured Glowing Baby Portrait flanked by Space Mascots */}
          <div className="mt-5 flex items-end justify-center gap-2 sm:gap-5">
            <AstroDino className="w-16 h-22 sm:w-24 sm:h-30" />
            <motion.div
              whileHover={{ scale: 1.06 }}
              className="relative h-28 w-28 sm:h-36 sm:w-36 rounded-full p-1.5 bg-gradient-to-tr from-cyan-400 via-yellow-300 to-fuchsia-400 shadow-[0_0_28px_rgba(56,189,248,0.5)] shrink-0"
            >
              <img
                src={BABY_PHOTOS[0].src}
                alt={t.childName}
                className="h-full w-full rounded-full object-cover border-4 border-indigo-950"
              />
            </motion.div>
            <AstronautKitty className="w-18 h-24 sm:w-26 sm:h-32" />
          </div>

          <p className="mt-4 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-cyan-300">
            {t.invitedEyebrow}
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-snug bg-gradient-to-r from-yellow-300 via-cyan-200 to-pink-300 bg-clip-text text-transparent">
            {t.childName}
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm sm:text-base font-bold text-cyan-100">
            {t.tagline}
          </p>

          <p className="mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold bg-indigo-950/70 text-yellow-200/90">
            {t.tapHint}
          </p>
        </div>

        {/* Card Body */}
        <div className="px-5 py-6 sm:px-8 sm:py-8 space-y-7">
          {/* Baby Photos Gallery */}
          <BabyPhotoGallery lang={lang} t={t} />

          {/* Live Countdown Timer */}
          <CountdownTimer t={t} />

          {/* Event Details */}
          <div>
            <h2 className="text-center font-display text-lg sm:text-xl font-extrabold mb-3.5 text-yellow-300">
              {t.detailsTitle}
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
                      {item.mapUrl && (
                        <a
                          href={item.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-3 py-1 font-display text-xs font-bold text-slate-950 shadow-sm hover:bg-cyan-300 transition-colors"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>{t.openMap}</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Host Note + Friendly Rocket */}
          <div className="flex flex-col sm:flex-row items-center gap-3 rounded-2xl p-4 sm:p-5 text-center sm:text-left border-2 border-dashed bg-indigo-900/40 border-cyan-400/40 text-cyan-100">
            <FriendlyRocket className="w-14 h-20 sm:w-18 sm:h-24 shrink-0" />
            <p className="text-sm sm:text-base font-bold leading-relaxed">“{t.hostNote}”</p>
          </div>

          {rsvpRecord && (
            <div className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 text-center">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{t.rsvpSaved(rsvpRecord.guestName, rsvpRecord.attending, rsvpRecord.kidsCount)}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenRsvp}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 font-display text-lg font-extrabold bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 text-slate-950 btn-toy-space"
            >
              <PartyPopper className="w-5 h-5" />
              <span>{rsvpRecord ? t.ctaUpdateRsvp : t.ctaRsvp}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                birthdayAudio.playPopSound('sparkle');
                celebrationConfetti(CONFETTI_COLORS);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-base font-bold border-2 transition-colors bg-slate-800/80 border-cyan-400/40 text-cyan-200 hover:bg-slate-700"
            >
              <Sparkles className="w-5 h-5" />
              <span>{t.popConfetti}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
