import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { birthdayAudio } from '../utils/birthdayAudio';

export function MusicToggle({ theme }) {
  const [isPlaying, setIsPlaying] = useState(birthdayAudio.isPlaying());
  const isSpace = theme === 'space';

  useEffect(() => {
    return birthdayAudio.subscribe(setIsPlaying);
  }, []);

  return (
    <motion.button
      type="button"
      onClick={() => birthdayAudio.toggle()}
      aria-label={isPlaying ? 'Mute Happy Birthday music' : 'Play Happy Birthday music'}
      aria-pressed={isPlaying}
      animate={isPlaying ? { y: [0, -5, 0] } : { y: 0 }}
      transition={isPlaying ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : {}}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full px-4 py-3 font-display text-sm font-bold shadow-xl border-2 transition-colors ${
        isSpace
          ? isPlaying
            ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 border-yellow-300 shadow-cyan-500/30'
            : 'bg-slate-900/90 text-cyan-200 border-cyan-400/50 hover:bg-slate-800'
          : isPlaying
            ? 'bg-gradient-to-r from-pink-500 to-amber-400 text-white border-white shadow-pink-400/40'
            : 'bg-white/95 text-pink-600 border-pink-300 hover:bg-pink-50'
      }`}
    >
      <span className="relative flex items-center justify-center">
        {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        {isPlaying && (
          <motion.span
            className="absolute -top-2.5 -right-2"
            animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            <Music className="w-3 h-3" />
          </motion.span>
        )}
      </span>
      <span className="hidden xs:inline sm:inline">
        {isPlaying ? 'Music On' : 'Play Music'}
      </span>
    </motion.button>
  );
}
