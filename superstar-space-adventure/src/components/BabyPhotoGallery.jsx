import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Star } from 'lucide-react';
import { BABY_PHOTOS, CONFETTI_COLORS } from '../data/eventData';
import { burstConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function BabyPhotoGallery({ lang, t }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const handleOpenPhoto = (photo, e) => {
    birthdayAudio.playPopSound('sparkle');
    burstConfetti({
      x: e.clientX,
      y: e.clientY,
      count: 24,
      colors: CONFETTI_COLORS,
      shapes: ['star', 'circle'],
      speed: 8,
    });
    setSelectedPhoto(photo);
  };

  return (
    <section aria-label={t.galleryTitle}>
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-1.5 text-cyan-300 font-display text-lg sm:text-xl font-extrabold">
          <Camera className="w-5 h-5" />
          <h2 className="text-yellow-300">{t.galleryTitle}</h2>
        </div>
        <p className="text-xs sm:text-sm font-semibold text-cyan-200/80 mt-0.5">{t.gallerySub}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {BABY_PHOTOS.map((photo) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={(e) => handleOpenPhoto(photo, e)}
            whileHover={{ scale: 1.04, rotate: 0, y: -4 }}
            whileTap={{ scale: 0.96 }}
            style={{ rotate: photo.rotate }}
            className="group relative rounded-2xl bg-slate-900/90 p-2.5 pb-4 shadow-lg border-2 border-cyan-400/40 text-center focus:outline-none focus:ring-2 focus:ring-yellow-300"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-indigo-950">
              <img
                src={photo.src}
                alt={photo.caption[lang]}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-2.5 flex items-center justify-center gap-1 font-display text-xs sm:text-sm font-bold text-cyan-100">
              <Star className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300 shrink-0" />
              <span>{photo.caption[lang]}</span>
            </p>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-indigo-950 p-3 sm:p-4 border-4 border-cyan-400/60 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo"
                className="absolute -top-3 -right-3 rounded-full bg-yellow-300 text-slate-950 p-2 shadow-lg hover:bg-yellow-400"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption[lang]}
                className="w-full max-h-[70vh] object-cover rounded-2xl"
              />
              <p className="mt-3 text-center font-display text-base sm:text-lg font-extrabold text-yellow-300">
                {selectedPhoto.caption[lang]}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
