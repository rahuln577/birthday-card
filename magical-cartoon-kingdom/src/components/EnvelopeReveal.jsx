import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MailOpen } from 'lucide-react';
import { CONFETTI_COLORS, BABY_PHOTOS } from '../data/eventData';
import { PartyBear, HappyBunny } from './KingdomMascots';
import { celebrationConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function EnvelopeReveal({ onOpen, t }) {
  const [opening, setOpening] = useState(false);

  const handleOpenClick = () => {
    if (opening) return;
    setOpening(true);
    birthdayAudio.playPopSound('sparkle');
    birthdayAudio.start();
    celebrationConfetti(CONFETTI_COLORS);

    window.setTimeout(() => {
      onOpen();
    }, 620);
  };

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.08, y: -24 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 flex flex-col items-center justify-center px-4 pt-16 pb-10 min-h-screen"
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-xs sm:text-sm font-bold shadow-sm border bg-white/90 text-pink-600 border-pink-200">
        <Sparkles className="w-4 h-4 text-amber-400" />
        <span>{t.themeName}</span>
      </div>

      {/* Peeking Mascots + Circular Baby Portrait */}
      <div className="flex items-end justify-center gap-2 sm:gap-5 -mb-5 z-10">
        <PartyBear className="w-20 h-24 sm:w-28 sm:h-32" />
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="h-24 w-24 sm:h-28 sm:w-28 rounded-full p-1 bg-gradient-to-tr from-pink-500 via-amber-400 to-sky-400 shadow-lg mb-2"
        >
          <img
            src={BABY_PHOTOS[0].src}
            alt={t.childName}
            className="h-full w-full rounded-full object-cover border-2 border-white"
          />
        </motion.div>
        <HappyBunny className="w-18 h-24 sm:w-24 sm:h-32" />
      </div>

      <motion.div
        onClick={handleOpenClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenClick();
          }
        }}
        aria-label={t.ctaOpen}
        whileHover={{ scale: 1.03, y: -4 }}
        whileTap={{ scale: 0.97 }}
        className="relative w-full max-w-md cursor-pointer rounded-3xl p-6 sm:p-8 text-center border-4 shadow-2xl overflow-hidden select-none bg-gradient-to-br from-white via-pink-50 to-amber-50 border-white shadow-pink-300/45"
      >
        <motion.div
          animate={opening ? { rotateX: -165, opacity: 0.3 } : { rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-28 bg-gradient-to-b from-pink-200/70 to-transparent"
        >
          <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full">
            <polygon points="0,0 400,0 200,92" fill="rgba(244, 114, 182, 0.26)" />
          </svg>
        </motion.div>

        <motion.div
          animate={opening ? { scale: 1.4, opacity: 0 } : { scale: [1, 1.09, 1] }}
          transition={opening ? { duration: 0.35 } : { duration: 2, repeat: Infinity }}
          className="relative z-10 mx-auto mb-4 mt-4 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full shadow-lg border-4 bg-gradient-to-br from-pink-500 to-rose-400 border-amber-200 text-white"
        >
          <MailOpen className="w-8 h-8 sm:w-9 sm:h-9" />
        </motion.div>

        <h1 className="relative z-10 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-purple-900 leading-snug">
          {t.envelopeTitle}
        </h1>

        <p className="relative z-10 mt-2 text-sm sm:text-base font-semibold text-slate-600">
          {t.envelopeSubtitle}
        </p>

        <div className="relative z-10 mt-6">
          <span className="inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 font-display text-base sm:text-lg font-extrabold bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 text-white btn-toy-kingdom">
            <Sparkles className="w-5 h-5" />
            <span>{opening ? t.opening : t.ctaOpen}</span>
          </span>
        </div>

        <p className="relative z-10 mt-4 text-xs font-semibold text-pink-500/90">
          {t.musicHint}
        </p>
      </motion.div>
    </motion.section>
  );
}
