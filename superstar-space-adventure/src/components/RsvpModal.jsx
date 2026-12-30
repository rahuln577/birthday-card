import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PartyPopper, CheckCircle2, Minus, Plus, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';
import { celebrationConfetti } from '../utils/confetti';
import { birthdayAudio } from '../utils/birthdayAudio';

export function RsvpModal({ isOpen, onClose, onSubmitted }) {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState('yes');
  const [kidsCount, setKidsCount] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setError('Please enter your name so mission control knows who is joining!');
      return;
    }
    setError('');
    setSubmitted(true);
    birthdayAudio.playPopSound('sparkle');
    if (attending === 'yes') {
      celebrationConfetti(EVENT_CONFIG.confettiColors);
    }
    onSubmitted?.({ guestName: trimmed, attending, kidsCount: attending === 'yes' ? kidsCount : 0 });
  };

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl p-6 sm:p-7 border-4 shadow-2xl bg-gradient-to-b from-indigo-950 to-slate-900 border-cyan-400/60 text-white"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close RSVP modal"
              className="absolute top-4 right-4 rounded-full p-2 transition-colors bg-slate-800 text-cyan-200 hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                  className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-400/20 text-yellow-300 border-2 border-cyan-400"
                >
                  <CheckCircle2 className="w-11 h-11" />
                </motion.div>

                <h2 id="rsvp-modal-title" className="font-display text-2xl sm:text-3xl font-extrabold">
                  {attending === 'yes' ? 'Woohoo! Ready for Liftoff!' : 'Thanks for Letting Us Know!'}
                </h2>

                <p className="mt-2 text-sm sm:text-base font-semibold text-cyan-100">
                  {attending === 'yes'
                    ? `Yay ${guestName}! We saved ${kidsCount} ${kidsCount === 1 ? 'astronaut seat' : 'astronaut seats'} for ${EVENT_CONFIG.childName}`
                    : `We’ll miss you, ${guestName}! Sending cosmic birthday hugs from Aarav.`}
                </p>

                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-6 w-full rounded-2xl py-3 font-display text-base font-extrabold bg-gradient-to-r from-yellow-300 to-amber-400 text-slate-950 btn-toy-space"
                >
                  Back to Invitation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex items-center gap-2.5 mb-1">
                  <PartyPopper className="w-6 h-6 text-yellow-300" />
                  <h2 id="rsvp-modal-title" className="font-display text-2xl font-extrabold">
                    Crew RSVP
                  </h2>
                </div>
                <p className="text-sm font-semibold mb-5 text-cyan-200/90">
                  Let us know if you can join {EVENT_CONFIG.childName}
                </p>

                <div className="mb-4">
                  <label htmlFor="rsvp-guest-name" className="block font-display text-sm font-bold mb-1.5 text-cyan-200">
                    Guest / Family Name
                  </label>
                  <input
                    id="rsvp-guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g., Maya & Leo's Family"
                    className="w-full rounded-2xl px-4 py-3 text-sm sm:text-base font-semibold border-2 focus:outline-none transition-colors bg-slate-800/90 border-indigo-600 text-white placeholder-slate-400 focus:border-cyan-400"
                  />
                  {error && <p className="mt-1.5 text-xs font-bold text-rose-400">{error}</p>}
                </div>

                <div className="mb-4">
                  <span className="block font-display text-sm font-bold mb-1.5 text-cyan-200">
                    Will you be attending?
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`rounded-2xl py-3 px-3 font-display text-sm font-bold border-2 transition-all ${
                        attending === 'yes'
                          ? 'bg-cyan-400 text-slate-950 border-yellow-300 shadow-md'
                          : 'bg-slate-800/80 text-slate-300 border-slate-700'
                      }`}
                    >
                      Yes, we’re in!
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className={`rounded-2xl py-3 px-3 font-display text-sm font-bold border-2 transition-all ${
                        attending === 'no'
                          ? 'bg-rose-500 text-white border-rose-300 shadow-md'
                          : 'bg-slate-800/80 text-slate-300 border-slate-700'
                      }`}
                    >
                      Sorry, can’t make it
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <div className="mb-6">
                    <span className="flex items-center gap-1.5 font-display text-sm font-bold mb-1.5 text-cyan-200">
                      <Users className="w-4 h-4" />
                      Number of Kids
                    </span>
                    <div className="flex items-center justify-between rounded-2xl border-2 px-4 py-2 bg-slate-800/90 border-indigo-600">
                      <button
                        type="button"
                        aria-label="Decrease number of kids"
                        onClick={() => setKidsCount((c) => Math.max(1, c - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-xl font-bold transition-colors bg-indigo-800 text-cyan-200 hover:bg-indigo-700"
                      >
                        <Minus className="w-4 h-4" />
                      </button>

                      <span className="font-display text-2xl font-extrabold">{kidsCount}</span>

                      <button
                        type="button"
                        aria-label="Increase number of kids"
                        onClick={() => setKidsCount((c) => Math.min(10, c + 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-xl font-bold transition-colors bg-indigo-800 text-cyan-200 hover:bg-indigo-700"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-2xl py-3.5 font-display text-base sm:text-lg font-extrabold bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 text-slate-950 btn-toy-space"
                >
                  Send RSVP!
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
