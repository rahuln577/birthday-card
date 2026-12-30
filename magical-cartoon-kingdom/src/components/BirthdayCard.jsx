import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt, Sparkles, PartyPopper, CheckCircle2, RotateCcw, Navigation } from 'lucide-react';
import { CONFETTI_COLORS, BABY_PHOTOS, VENUE_MAP_URL } from '../data/eventData';
import { CountdownTimer } from './CountdownTimer';
import { BabyPhotoGallery } from './BabyPhotoGallery';
import { PartyBear, HappyBunny, PlayfulPuppy } from './KingdomMascots';
import { celebrationConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function BirthdayCard({ lang, t, onOpenRsvp, onReplayEnvelope, rsvpRecord }) {
  const details = [
    { icon: Calendar, label: t.labels.date, value: t.dateLabel, color: 'bg-pink-100 text-pink-600' },
    { icon: Clock, label: t.labels.time, value: t.timeLabel, color: 'bg-amber-100 text-amber-600' },
    {
      icon: MapPin,
      label: t.labels.venue,
      value: t.venueName,
      sub: t.venueAddress,
      mapUrl: VENUE_MAP_URL,
      color: 'bg-emerald-100 text-emerald-600',
    },
    { icon: Shirt, label: t.labels.dressCode, value: t.dressCode, color: 'bg-sky-100 text-sky-600' },
  ];

  return (
    <motion.main
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.96 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-24 pt-16 sm:px-6 sm:pt-16"
    >
      <div className="relative overflow-hidden rounded-[2rem] border-4 shadow-2xl bg-white/92 border-white text-slate-800 shadow-pink-300/40">
        {/* Top Banner */}
        <div className="relative px-5 pt-7 pb-6 sm:px-8 sm:pt-9 text-center bg-gradient-to-r from-pink-100 via-amber-100 to-sky-100 border-b border-pink-200/70">
          <button
            type="button"
            onClick={onReplayEnvelope}
            title={t.replay}
            className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold bg-white/85 text-purple-700 hover:bg-white shadow-sm transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.replay}</span>
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-display text-xs sm:text-sm font-bold shadow-sm bg-white/90 text-pink-600 border border-pink-200">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{t.themeName}</span>
          </div>

          {/* Featured Hero Baby Portrait flanked by Mascots */}
          <div className="mt-5 flex items-end justify-center gap-2 sm:gap-5">
            <HappyBunny className="w-16 h-24 sm:w-24 sm:h-32" />
            <motion.div
              whileHover={{ scale: 1.06 }}
              className="relative h-28 w-28 sm:h-36 sm:w-36 rounded-full p-1.5 bg-gradient-to-tr from-pink-500 via-amber-400 to-sky-400 shadow-xl shrink-0"
            >
              <img
                src={BABY_PHOTOS[0].src}
                alt={t.childName}
                className="h-full w-full rounded-full object-cover border-4 border-white"
              />
            </motion.div>
            <PartyBear className="w-18 h-24 sm:w-26 sm:h-32" />
          </div>

          <p className="mt-4 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-pink-500">
            {t.invitedEyebrow}
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-snug bg-gradient-to-r from-pink-500 via-purple-600 to-sky-500 bg-clip-text text-transparent">
            {t.childName}
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm sm:text-base font-bold text-slate-600">
            {t.tagline}
          </p>

          <div className="mt-3 flex items-center justify-center gap-2">
            <p className="inline-block rounded-full px-3 py-1 text-xs font-bold bg-white/75 text-purple-600">
              {t.tapHint}
            </p>
          </div>
        </div>

        {/* Card Body */}
        <div className="px-5 py-6 sm:px-8 sm:py-8 space-y-7">
          {/* Baby Photos Gallery */}
          <BabyPhotoGallery lang={lang} t={t} />

          {/* Live Countdown Timer */}
          <CountdownTimer t={t} />

          {/* Event Details */}
          <div>
            <h2 className="text-center font-display text-lg sm:text-xl font-extrabold mb-3.5 text-purple-900">
              {t.detailsTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 rounded-2xl p-4 border-2 transition-transform hover:-translate-y-0.5 bg-gradient-to-br from-white to-pink-50/50 border-pink-100 shadow-sm"
                  >
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p className="font-display text-sm sm:text-base font-bold leading-snug break-words text-slate-800">
                        {item.value}
                      </p>
                      {item.sub && (
                        <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-500">
                          {item.sub}
                        </p>
                      )}
                      {item.mapUrl && (
                        <a
                          href={item.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 font-display text-xs font-bold text-white shadow-sm hover:bg-emerald-600 transition-colors"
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

          {/* Host Note + Playful Puppy */}
          <div className="flex flex-col sm:flex-row items-center gap-3 rounded-2xl p-4 sm:p-5 text-center sm:text-left border-2 border-dashed bg-amber-50/85 border-amber-300 text-amber-900">
            <PlayfulPuppy className="w-16 h-20 sm:w-20 sm:h-24 shrink-0" />
            <p className="text-sm sm:text-base font-bold leading-relaxed">“{t.hostNote}”</p>
          </div>

          {rsvpRecord && (
            <div className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 text-center">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{t.rsvpSaved(rsvpRecord.guestName, rsvpRecord.attending, rsvpRecord.kidsCount)}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenRsvp}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 font-display text-lg font-extrabold bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 text-white btn-toy-kingdom"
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
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-base font-bold border-2 transition-colors bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100"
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
