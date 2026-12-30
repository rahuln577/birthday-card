import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Rocket, MailOpen } from 'lucide-react';
import { DEMO_THEMES } from '../data/eventData';
import { PartyBear, HappyBunny } from './mascots/KingdomMascots';
import { AstronautKitty, FriendlyRocket } from './mascots/SpaceMascots';
import { celebrationConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function EnvelopeReveal({ theme, onOpen }) {
  const [opening, setOpening] = useState(false);
  const config = DEMO_THEMES[theme];
  const isSpace = theme === 'space';

  const handleOpenClick = () => {
    if (opening) return;
    setOpening(true);
    birthdayAudio.playPopSound('sparkle');
    birthdayAudio.start();
    celebrationConfetti(config.confettiColors);

    window.setTimeout(() => {
      onOpen();
    }, 620);
  };

  return (
    <motion.section
      key={`envelope-${theme}`}
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.08, y: -24 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 flex flex-col items-center justify-center px-4 py-8 sm:py-12 min-h-[calc(100vh-88px)]"
    >
      {/* Demo Badge */}
      <div
        className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-xs sm:text-sm font-bold shadow-sm border ${
          isSpace
            ? 'bg-indigo-900/75 text-yellow-300 border-cyan-400/40'
            : 'bg-white/90 text-pink-600 border-pink-200'
        }`}
      >
        {isSpace ? <Rocket className="w-4 h-4 text-cyan-300" /> : <Sparkles className="w-4 h-4 text-amber-400" />}
        <span>{config.badge}</span>
      </div>

      {/* Peeking Mascots Above Envelope */}
      <div className="flex items-end justify-center gap-4 sm:gap-8 -mb-5 z-10">
        {isSpace ? (
          <>
            <AstronautKitty className="w-24 h-28 sm:w-32 sm:h-36" />
            <FriendlyRocket className="w-16 h-24 sm:w-20 sm:h-28" />
          </>
        ) : (
          <>
            <PartyBear className="w-24 h-28 sm:w-32 sm:h-36" />
            <HappyBunny className="w-20 h-28 sm:w-28 sm:h-36" />
          </>
        )}
      </div>

      {/* Interactive Envelope / Cosmic Capsule */}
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
        aria-label={config.ctaOpen}
        whileHover={{ scale: 1.03, y: -4 }}
        whileTap={{ scale: 0.97 }}
        className={`relative w-full max-w-md cursor-pointer rounded-3xl p-6 sm:p-8 text-center border-4 shadow-2xl overflow-hidden select-none ${
          isSpace
            ? 'bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 border-cyan-400/60 shadow-cyan-500/20'
            : 'bg-gradient-to-br from-white via-pink-50 to-amber-50 border-white shadow-pink-300/45'
        }`}
      >
        {/* Decorative Envelope Flap */}
        <motion.div
          animate={opening ? { rotateX: -165, opacity: 0.3 } : { rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center' }}
          className={`pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-28 ${
            isSpace
              ? 'bg-gradient-to-b from-cyan-500/25 to-transparent'
              : 'bg-gradient-to-b from-pink-200/70 to-transparent'
          }`}
        >
          <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full">
            <polygon
              points="0,0 400,0 200,92"
              fill={isSpace ? 'rgba(56, 189, 248, 0.22)' : 'rgba(244, 114, 182, 0.26)'}
            />
          </svg>
        </motion.div>

        {/* Center Seal */}
        <motion.div
          animate={opening ? { scale: 1.4, opacity: 0 } : { scale: [1, 1.09, 1] }}
          transition={opening ? { duration: 0.35 } : { duration: 2, repeat: Infinity }}
          className={`relative z-10 mx-auto mb-4 mt-4 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full shadow-lg border-4 ${
            isSpace
              ? 'bg-gradient-to-br from-yellow-300 to-amber-400 border-cyan-300 text-slate-950'
              : 'bg-gradient-to-br from-pink-500 to-rose-400 border-amber-200 text-white'
          }`}
        >
          <MailOpen className="w-8 h-8 sm:w-9 sm:h-9" />
        </motion.div>

        <h1
          className={`relative z-10 font-display text-2xl sm:text-4xl font-extrabold tracking-tight ${
            isSpace ? 'text-white' : 'text-purple-900'
          }`}
        >
          {config.envelopeTitle}
        </h1>

        <p
          className={`relative z-10 mt-2 text-sm sm:text-base font-semibold ${
            isSpace ? 'text-cyan-200' : 'text-slate-600'
          }`}
        >
          {config.envelopeSubtitle}
        </p>

        {/* Big Toy CTA Button */}
        <div className="relative z-10 mt-6">
          <span
            className={`inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 font-display text-base sm:text-lg font-extrabold ${
              isSpace
                ? 'bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 text-slate-950 btn-toy-space'
                : 'bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 text-white btn-toy-kingdom'
            }`}
          >
            {isSpace ? <Rocket className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
            <span>{opening ? 'Opening...' : config.ctaOpen}</span>
          </span>
        </div>

        <p
          className={`relative z-10 mt-4 text-xs font-semibold ${
            isSpace ? 'text-indigo-300' : 'text-pink-500/90'
          }`}
        >
          Plays cheerful Happy Birthday music when opened
        </p>
      </motion.div>
    </motion.section>
  );
}
