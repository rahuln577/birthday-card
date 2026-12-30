import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, MailOpen } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';
import { AstronautKitty, FriendlyRocket } from './SpaceMascots';
import { celebrationConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function EnvelopeReveal({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpenClick = () => {
    if (opening) return;
    setOpening(true);
    birthdayAudio.playPopSound('sparkle');
    birthdayAudio.start();
    celebrationConfetti(EVENT_CONFIG.confettiColors);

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
      className="relative z-10 flex flex-col items-center justify-center px-4 py-10 min-h-screen"
    >
      <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-xs sm:text-sm font-bold shadow-sm border bg-indigo-900/75 text-yellow-300 border-cyan-400/40">
        <Rocket className="w-4 h-4 text-cyan-300" />
        <span>{EVENT_CONFIG.themeName}</span>
      </div>

      <div className="flex items-end justify-center gap-4 sm:gap-8 -mb-5 z-10">
        <AstronautKitty className="w-24 h-28 sm:w-32 sm:h-36" />
        <FriendlyRocket className="w-16 h-24 sm:w-20 sm:h-28" />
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
        aria-label={EVENT_CONFIG.ctaOpen}
        whileHover={{ scale: 1.03, y: -4 }}
        whileTap={{ scale: 0.97 }}
        className="relative w-full max-w-md cursor-pointer rounded-3xl p-6 sm:p-8 text-center border-4 shadow-2xl overflow-hidden select-none bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 border-cyan-400/60 shadow-cyan-500/20"
      >
        <motion.div
          animate={opening ? { rotateX: -165, opacity: 0.3 } : { rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-28 bg-gradient-to-b from-cyan-500/25 to-transparent"
        >
          <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full">
            <polygon points="0,0 400,0 200,92" fill="rgba(56, 189, 248, 0.22)" />
          </svg>
        </motion.div>

        <motion.div
          animate={opening ? { scale: 1.4, opacity: 0 } : { scale: [1, 1.09, 1] }}
          transition={opening ? { duration: 0.35 } : { duration: 2, repeat: Infinity }}
          className="relative z-10 mx-auto mb-4 mt-4 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full shadow-lg border-4 bg-gradient-to-br from-yellow-300 to-amber-400 border-cyan-300 text-slate-950"
        >
          <MailOpen className="w-8 h-8 sm:w-9 sm:h-9" />
        </motion.div>

        <h1 className="relative z-10 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
          {EVENT_CONFIG.envelopeTitle}
        </h1>

        <p className="relative z-10 mt-2 text-sm sm:text-base font-semibold text-cyan-200">
          {EVENT_CONFIG.envelopeSubtitle}
        </p>

        <div className="relative z-10 mt-6">
          <span className="inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 font-display text-base sm:text-lg font-extrabold bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 text-slate-950 btn-toy-space">
            <Rocket className="w-5 h-5" />
            <span>{opening ? 'Launching...' : EVENT_CONFIG.ctaOpen}</span>
          </span>
        </div>

        <p className="relative z-10 mt-4 text-xs font-semibold text-indigo-300">
          Plays cheerful Happy Birthday music when opened
        </p>
      </motion.div>
    </motion.section>
  );
}
