import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { burstConfetti } from '../../utils/confetti';
import { birthdayAudio } from '../../utils/birthdayAudio';

export function PartyBear({ className = 'w-28 h-32 sm:w-36 sm:h-40' }) {
  return (
    <motion.div
      className={`inline-block select-none cursor-pointer ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.08, rotate: [-2, 3, 0] }}
      whileTap={{ scale: 0.94 }}
      onClick={(e) => {
        birthdayAudio.playPopSound('sparkle');
        burstConfetti({
          x: e.clientX,
          y: e.clientY,
          count: 24,
          colors: ['#FF6B9D', '#FFD166', '#4CC9F0', '#A855F7'],
          speed: 8,
        });
      }}
      title="Tap Party Bear!"
    >
      <svg viewBox="0 0 160 185" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Party Hat */}
        <polygon points="80,8 54,54 106,54" fill="#FF6B9D" stroke="#9D174D" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="80" cy="10" r="8" fill="#FFD166" stroke="#D97706" strokeWidth="2.5" />
        <circle cx="72" cy="36" r="4" fill="#FEF08A" />
        <circle cx="87" cy="44" r="3.5" fill="#7DD3FC" />
        <circle cx="81" cy="25" r="3" fill="#FFFFFF" />

        {/* Bear Ears */}
        <circle cx="44" cy="60" r="18" fill="#C68642" stroke="#78350F" strokeWidth="3" />
        <circle cx="44" cy="60" r="9" fill="#FDE68A" />
        <circle cx="116" cy="60" r="18" fill="#C68642" stroke="#78350F" strokeWidth="3" />
        <circle cx="116" cy="60" r="9" fill="#FDE68A" />

        {/* Body */}
        <ellipse cx="80" cy="144" rx="40" ry="34" fill="#C68642" stroke="#78350F" strokeWidth="3" />
        <ellipse cx="80" cy="146" rx="24" ry="22" fill="#FDE68A" />

        {/* Waving Left Paw */}
        <g className="mascot-wave">
          <ellipse cx="32" cy="126" rx="14" ry="18" transform="rotate(-28 32 126)" fill="#C68642" stroke="#78350F" strokeWidth="3" />
          <circle cx="30" cy="124" r="6" fill="#FDE68A" />
        </g>

        {/* Right Paw */}
        <ellipse cx="124" cy="140" rx="13" ry="16" transform="rotate(20 124 140)" fill="#C68642" stroke="#78350F" strokeWidth="3" />

        {/* Bow Tie */}
        <polygon points="80,126 65,118 65,134" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="80,126 95,118 95,134" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="80" cy="126" r="5" fill="#FFD166" stroke="#B45309" strokeWidth="2" />

        {/* Head */}
        <circle cx="80" cy="86" r="39" fill="#C68642" stroke="#78350F" strokeWidth="3" />
        {/* Snout */}
        <ellipse cx="80" cy="96" rx="19" ry="14" fill="#FEF3C7" />
        <ellipse cx="80" cy="91" rx="7" ry="5" fill="#451A03" />
        {/* Smile */}
        <path d="M72 100 Q80 108 88 100" stroke="#451A03" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Blinking Eyes */}
        <g className="mascot-eye">
          <circle cx="64" cy="80" r="5.5" fill="#1E1B4B" />
          <circle cx="62" cy="78" r="2" fill="#FFFFFF" />
        </g>
        <g className="mascot-eye">
          <circle cx="96" cy="80" r="5.5" fill="#1E1B4B" />
          <circle cx="94" cy="78" r="2" fill="#FFFFFF" />
        </g>

        {/* Rosy Cheeks */}
        <ellipse cx="53" cy="92" rx="7" ry="4.5" fill="#FDA4AF" opacity="0.8" />
        <ellipse cx="107" cy="92" rx="7" ry="4.5" fill="#FDA4AF" opacity="0.8" />
      </svg>
    </motion.div>
  );
}

export function HappyBunny({ className = 'w-24 h-32 sm:w-32 sm:h-40' }) {
  return (
    <motion.div
      className={`inline-block select-none cursor-pointer ${className}`}
      animate={{ y: [0, -11, 0] }}
      transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
      whileTap={{ scale: 0.94 }}
      onClick={(e) => {
        birthdayAudio.playPopSound('sparkle');
        burstConfetti({
          x: e.clientX,
          y: e.clientY,
          count: 24,
          colors: ['#A855F7', '#F472B6', '#34D399', '#FBBF24'],
          speed: 8,
        });
      }}
      title="Tap Happy Bunny!"
    >
      <svg viewBox="0 0 150 195" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Long Bunny Ears */}
        <ellipse cx="54" cy="48" rx="13" ry="36" transform="rotate(-12 54 48)" fill="#FFF1F2" stroke="#9D174D" strokeWidth="3" />
        <ellipse cx="54" cy="50" rx="6.5" ry="24" transform="rotate(-12 54 50)" fill="#FBCFE8" />
        <ellipse cx="96" cy="48" rx="13" ry="36" transform="rotate(12 96 48)" fill="#FFF1F2" stroke="#9D174D" strokeWidth="3" />
        <ellipse cx="96" cy="50" rx="6.5" ry="24" transform="rotate(12 96 50)" fill="#FBCFE8" />

        {/* Mini Party Hat between ears */}
        <polygon points="75,26 61,60 89,60" fill="#A855F7" stroke="#581C87" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="75" cy="24" r="6" fill="#34D399" stroke="#065F46" strokeWidth="2" />

        {/* Body */}
        <ellipse cx="75" cy="152" rx="34" ry="30" fill="#FFF1F2" stroke="#9D174D" strokeWidth="3" />
        <ellipse cx="75" cy="154" rx="20" ry="18" fill="#FCE7F3" />

        {/* Waving Right Paw */}
        <g className="mascot-wave">
          <ellipse cx="116" cy="136" rx="11" ry="15" transform="rotate(28 116 136)" fill="#FFF1F2" stroke="#9D174D" strokeWidth="3" />
        </g>
        <ellipse cx="38" cy="148" rx="11" ry="14" transform="rotate(-18 38 148)" fill="#FFF1F2" stroke="#9D174D" strokeWidth="3" />

        {/* Head */}
        <circle cx="75" cy="96" r="35" fill="#FFF1F2" stroke="#9D174D" strokeWidth="3" />

        {/* Blinking Eyes */}
        <g className="mascot-eye-delayed">
          <circle cx="61" cy="90" r="5" fill="#3B0764" />
          <circle cx="59.5" cy="88" r="1.8" fill="#FFFFFF" />
        </g>
        <g className="mascot-eye-delayed">
          <circle cx="89" cy="90" r="5" fill="#3B0764" />
          <circle cx="87.5" cy="88" r="1.8" fill="#FFFFFF" />
        </g>

        {/* Cute Pink Nose & Smile */}
        <polygon points="75,103 70,98 80,98" fill="#EC4899" />
        <path d="M67 106 Q75 113 83 106" stroke="#831843" strokeWidth="2.8" strokeLinecap="round" fill="none" />

        {/* Rosy Cheeks */}
        <ellipse cx="51" cy="100" rx="6.5" ry="4" fill="#F9A8D4" opacity="0.85" />
        <ellipse cx="99" cy="100" rx="6.5" ry="4" fill="#F9A8D4" opacity="0.85" />
      </svg>
    </motion.div>
  );
}

export function PlayfulPuppy({ className = 'w-24 h-28 sm:w-32 sm:h-36' }) {
  return (
    <motion.div
      className={`inline-block select-none cursor-pointer ${className}`}
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      whileHover={{ scale: 1.08, rotate: [0, 4, -4, 0] }}
      whileTap={{ scale: 0.94 }}
      onClick={(e) => {
        birthdayAudio.playPopSound('sparkle');
        burstConfetti({
          x: e.clientX,
          y: e.clientY,
          count: 24,
          colors: ['#FB923C', '#FACC15', '#38BDF8', '#F472B6'],
          speed: 8,
        });
      }}
      title="Tap Playful Puppy!"
    >
      <svg viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Crown */}
        <polygon points="58,44 65,20 80,34 95,20 102,44" fill="#FACC15" stroke="#B45309" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="80" cy="36" r="3.5" fill="#EC4899" />

        {/* Floppy Ears */}
        <ellipse cx="38" cy="84" rx="16" ry="28" transform="rotate(14 38 84)" fill="#B45309" stroke="#78350F" strokeWidth="3" />
        <ellipse cx="122" cy="84" rx="16" ry="28" transform="rotate(-14 122 84)" fill="#B45309" stroke="#78350F" strokeWidth="3" />

        {/* Body */}
        <ellipse cx="80" cy="142" rx="34" ry="28" fill="#FBBF24" stroke="#78350F" strokeWidth="3" />
        <ellipse cx="80" cy="144" rx="19" ry="17" fill="#FEF3C7" />
        {/* Red Collar */}
        <rect x="54" y="114" width="52" height="10" rx="5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
        <circle cx="80" cy="123" r="5" fill="#FDE047" stroke="#A16207" strokeWidth="2" />

        {/* Head */}
        <circle cx="80" cy="82" r="36" fill="#FBBF24" stroke="#78350F" strokeWidth="3" />
        {/* Cute Eye Patch */}
        <ellipse cx="64" cy="78" rx="13" ry="11" fill="#D97706" opacity="0.5" />

        {/* Eyes */}
        <g className="mascot-eye">
          <circle cx="64" cy="78" r="5" fill="#1E1B4B" />
          <circle cx="62.5" cy="76" r="1.8" fill="#FFFFFF" />
        </g>
        <g className="mascot-eye">
          <circle cx="96" cy="78" r="5" fill="#1E1B4B" />
          <circle cx="94.5" cy="76" r="1.8" fill="#FFFFFF" />
        </g>

        {/* Snout & Happy Tongue */}
        <ellipse cx="80" cy="92" rx="16" ry="11" fill="#FEF3C7" />
        <ellipse cx="80" cy="88" rx="6.5" ry="4.5" fill="#451A03" />
        <path d="M72 95 Q80 102 88 95" stroke="#451A03" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M76 99 Q80 109 84 99" fill="#FB7185" stroke="#BE123C" strokeWidth="1.8" />
      </svg>
    </motion.div>
  );
}

const BALLOON_ITEMS = [
  { id: 'b1', color: '#FF6B9D', accent: '#FBCFE8', left: '6%', top: '14%', delay: 0 },
  { id: 'b2', color: '#38BDF8', accent: '#BAE6FD', left: '87%', top: '18%', delay: 0.7 },
  { id: 'b3', color: '#FFD166', accent: '#FEF08A', left: '10%', top: '54%', delay: 1.2 },
  { id: 'b4', color: '#A855F7', accent: '#E9D5FF', left: '88%', top: '58%', delay: 0.4 },
  { id: 'b5', color: '#34D399', accent: '#A7F3D0', left: '82%', top: '82%', delay: 1.6 },
];

export function KingdomFloatingDecor() {
  const [poppedIds, setPoppedIds] = useState({});

  const handlePop = (balloon, event) => {
    event.stopPropagation();
    if (poppedIds[balloon.id]) return;

    birthdayAudio.playPopSound('pop');
    burstConfetti({
      x: event.clientX,
      y: event.clientY,
      count: 30,
      colors: [balloon.color, '#FFD166', '#FFFFFF', '#38BDF8'],
      speed: 9,
    });

    setPoppedIds((prev) => ({ ...prev, [balloon.id]: true }));
    window.setTimeout(() => {
      setPoppedIds((prev) => ({ ...prev, [balloon.id]: false }));
    }, 3200);
  };

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Soft Pastel Clouds */}
      <motion.svg
        viewBox="0 0 200 90"
        className="absolute top-16 left-[4%] w-32 sm:w-48 opacity-85"
        animate={{ x: [0, 18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M35 72 H165 C180 72 190 61 190 48 C190 36 180 26 168 26 C164 12 150 4 134 6 C122 8 113 15 108 24 C101 16 89 12 77 16 C64 20 56 31 55 43 C42 42 30 50 30 62 C30 68 32 72 35 72 Z"
          fill="#FFFFFF"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 200 90"
        className="absolute top-28 right-[5%] w-28 sm:w-44 opacity-80"
        animate={{ x: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M35 72 H165 C180 72 190 61 190 48 C190 36 180 26 168 26 C164 12 150 4 134 6 C122 8 113 15 108 24 C101 16 89 12 77 16 C64 20 56 31 55 43 C42 42 30 50 30 62 C30 68 32 72 35 72 Z"
          fill="#FFFFFF"
        />
      </motion.svg>

      {/* Interactive Poppable Balloons */}
      {BALLOON_ITEMS.map((b) => {
        const isPopped = !!poppedIds[b.id];
        return (
          <motion.button
            key={b.id}
            type="button"
            aria-label="Pop floating balloon"
            onClick={(e) => handlePop(b, e)}
            style={{ left: b.left, top: b.top }}
            className="pointer-events-auto absolute w-11 h-16 sm:w-14 sm:h-20 cursor-pointer focus:outline-none"
            animate={
              isPopped
                ? { scale: 0, opacity: 0 }
                : { y: [0, -16, 0], rotate: [-4, 4, -4], scale: 1, opacity: 0.92 }
            }
            transition={
              isPopped
                ? { duration: 0.2 }
                : { duration: 4.5 + b.delay, repeat: Infinity, ease: 'easeInOut', delay: b.delay }
            }
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
          >
            <svg viewBox="0 0 70 105" fill="none" className="w-full h-full drop-shadow-md">
              <path d="M35 72 Q30 86 38 98" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <ellipse cx="35" cy="36" rx="26" ry="32" fill={b.color} />
              <ellipse cx="26" cy="25" rx="7" ry="11" transform="rotate(-20 26 25)" fill={b.accent} opacity="0.7" />
              <polygon points="35,67 30,73 40,73" fill={b.color} />
            </svg>
          </motion.button>
        );
      })}
    </div>
  );
}
