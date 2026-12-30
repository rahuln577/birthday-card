import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { burstConfetti } from '../../utils/confetti';
import { birthdayAudio } from '../../utils/birthdayAudio';

export function AstronautKitty({ className = 'w-28 h-32 sm:w-36 sm:h-40' }) {
  return (
    <motion.div
      className={`inline-block select-none cursor-pointer ${className}`}
      animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.09, rotate: [0, -5, 5, 0] }}
      whileTap={{ scale: 0.94 }}
      onClick={(e) => {
        birthdayAudio.playPopSound('sparkle');
        burstConfetti({
          x: e.clientX,
          y: e.clientY,
          count: 28,
          colors: ['#38BDF8', '#FACC15', '#F472B6', '#A78BFA'],
          shapes: ['star', 'circle'],
          speed: 9,
        });
      }}
      title="Tap Astronaut Kitty!"
    >
      <svg viewBox="0 0 170 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_16px_rgba(56,189,248,0.4)]">
        {/* Spacesuit Body */}
        <rect x="48" y="114" width="74" height="58" rx="26" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="3.5" />
        {/* Chest Control Panel */}
        <rect x="66" y="130" width="38" height="22" rx="7" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="76" cy="141" r="4" fill="#FACC15" />
        <circle cx="88" cy="141" r="4" fill="#F472B6" />
        <rect x="96" y="138" width="4" height="6" rx="1" fill="#34D399" />

        {/* Waving Space Arm */}
        <g className="mascot-wave">
          <ellipse cx="32" cy="126" rx="13" ry="18" transform="rotate(-32 32 126)" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="26" cy="116" r="8" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        </g>
        <ellipse cx="136" cy="138" rx="12" ry="16" transform="rotate(24 136 138)" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="3" />

        {/* Space Boots */}
        <ellipse cx="66" cy="174" rx="13" ry="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
        <ellipse cx="104" cy="174" rx="13" ry="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />

        {/* Helmet Outer Glow Ring */}
        <circle cx="85" cy="74" r="48" fill="#E0F2FE" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="4" />

        {/* Cute Kitty Ears inside Helmet */}
        <polygon points="56,52 63,32 76,46" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="114,52 107,32 94,46" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" strokeLinejoin="round" />

        {/* Kitty Face */}
        <circle cx="85" cy="76" r="30" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.8" />
        {/* Whiskers */}
        <path d="M52 76 H63 M53 83 H63 M107 76 H118 M107 83 H117" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />

        {/* Blinking Eyes */}
        <g className="mascot-eye">
          <circle cx="73" cy="72" r="5" fill="#1E1B4B" />
          <circle cx="71.5" cy="70" r="1.8" fill="#FFFFFF" />
        </g>
        <g className="mascot-eye">
          <circle cx="97" cy="72" r="5" fill="#1E1B4B" />
          <circle cx="95.5" cy="70" r="1.8" fill="#FFFFFF" />
        </g>

        {/* Kitty Nose & Smile */}
        <polygon points="85,82 81,78 89,78" fill="#F472B6" />
        <path d="M78 86 Q85 92 92 86" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <ellipse cx="64" cy="82" rx="5" ry="3" fill="#FDA4AF" opacity="0.85" />
        <ellipse cx="106" cy="82" rx="5" ry="3" fill="#FDA4AF" opacity="0.85" />

        {/* Helmet Visor Reflection */}
        <path d="M52 54 Q66 36 88 38" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </svg>
    </motion.div>
  );
}

export function AstroDino({ className = 'w-26 h-32 sm:w-32 sm:h-40' }) {
  return (
    <motion.div
      className={`inline-block select-none cursor-pointer ${className}`}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      whileHover={{ scale: 1.09, rotate: [0, 4, -4, 0] }}
      whileTap={{ scale: 0.94 }}
      onClick={(e) => {
        birthdayAudio.playPopSound('sparkle');
        burstConfetti({
          x: e.clientX,
          y: e.clientY,
          count: 28,
          colors: ['#34D399', '#FACC15', '#38BDF8', '#F472B6'],
          shapes: ['star', 'circle'],
          speed: 9,
        });
      }}
      title="Tap Astro Dino!"
    >
      <svg viewBox="0 0 165 185" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_16px_rgba(52,211,153,0.4)]">
        {/* Jetpack Flame */}
        <motion.path
          d="M36 146 Q28 164 42 174 Q48 158 44 146 Z"
          fill="#FACC15"
          animate={{ scaleY: [0.9, 1.25, 0.9] }}
          transition={{ duration: 0.4, repeat: Infinity }}
          style={{ transformOrigin: '40px 148px' }}
        />
        {/* Jetpack */}
        <rect x="26" y="106" width="22" height="42" rx="9" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />

        {/* Dino Tail */}
        <path d="M48 148 Q26 156 22 138 Q36 134 52 132 Z" fill="#34D399" stroke="#065F46" strokeWidth="3" strokeLinejoin="round" />

        {/* Dino Body */}
        <ellipse cx="88" cy="138" rx="34" ry="30" fill="#34D399" stroke="#065F46" strokeWidth="3" />
        <ellipse cx="94" cy="142" rx="18" ry="18" fill="#A7F3D0" />
        {/* Star Badge */}
        <circle cx="94" cy="138" r="7" fill="#FACC15" stroke="#B45309" strokeWidth="2" />

        {/* Helmet Bubble */}
        <circle cx="88" cy="72" r="44" fill="#A7F3D0" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="3.8" />

        {/* Dino Spikes */}
        <polygon points="56,56 46,48 59,44" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        <polygon points="62,42 56,30 70,34" fill="#FACC15" stroke="#B45309" strokeWidth="2" />

        {/* Dino Head */}
        <ellipse cx="90" cy="76" rx="30" ry="26" fill="#34D399" stroke="#065F46" strokeWidth="3" />
        <g className="mascot-eye-delayed">
          <circle cx="80" cy="70" r="5" fill="#0F172A" />
          <circle cx="78.5" cy="68" r="1.8" fill="#FFFFFF" />
        </g>
        <g className="mascot-eye-delayed">
          <circle cx="104" cy="70" r="5" fill="#0F172A" />
          <circle cx="102.5" cy="68" r="1.8" fill="#FFFFFF" />
        </g>
        <path d="M79 84 Q92 92 105 84" stroke="#064E3B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <ellipse cx="70" cy="80" rx="5" ry="3" fill="#FDA4AF" opacity="0.85" />
        <ellipse cx="112" cy="80" rx="5" ry="3" fill="#FDA4AF" opacity="0.85" />

        {/* Visor Shine */}
        <path d="M58 50 Q74 34 96 36" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      </svg>
    </motion.div>
  );
}

export function FriendlyRocket({ className = 'w-20 h-28 sm:w-24 sm:h-32' }) {
  return (
    <motion.div
      className={`inline-block select-none cursor-pointer ${className}`}
      animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.12, y: -18 }}
      whileTap={{ scale: 0.92 }}
      onClick={(e) => {
        birthdayAudio.playPopSound('sparkle');
        burstConfetti({
          x: e.clientX,
          y: e.clientY,
          count: 34,
          colors: ['#FACC15', '#38BDF8', '#FB7185', '#FFFFFF'],
          shapes: ['star', 'circle'],
          speed: 11,
        });
      }}
      title="Tap Rocket to Blast Off!"
    >
      <svg viewBox="0 0 120 165" fill="none" className="w-full h-full drop-shadow-[0_0_18px_rgba(250,204,21,0.45)]">
        {/* Flame */}
        <motion.path
          d="M46 122 Q60 162 74 122 Z"
          fill="#F97316"
          animate={{ scaleY: [0.85, 1.25, 0.85] }}
          transition={{ duration: 0.35, repeat: Infinity }}
          style={{ transformOrigin: '60px 122px' }}
        />
        <path d="M52 122 Q60 146 68 122 Z" fill="#FDE047" />
        {/* Fins */}
        <path d="M34 90 L16 118 L38 112 Z" fill="#F43F5E" stroke="#881337" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M86 90 L104 118 L82 112 Z" fill="#F43F5E" stroke="#881337" strokeWidth="2.8" strokeLinejoin="round" />
        {/* Rocket Body */}
        <path d="M60 14 C82 34 88 70 84 120 H36 C32 70 38 34 60 14 Z" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="3.2" />
        {/* Nose Cone */}
        <path d="M60 14 C72 26 78 40 80 50 H40 C42 40 48 26 60 14 Z" fill="#F43F5E" />
        {/* Window */}
        <circle cx="60" cy="76" r="15" fill="#38BDF8" stroke="#FACC15" strokeWidth="4" />
        <circle cx="55" cy="71" r="4" fill="#FFFFFF" opacity="0.85" />
      </svg>
    </motion.div>
  );
}

const COSMIC_STARS = [
  { id: 's1', left: '8%', top: '16%', size: 22, delay: 0 },
  { id: 's2', left: '22%', top: '10%', size: 16, delay: 0.7 },
  { id: 's3', left: '78%', top: '12%', size: 20, delay: 1.2 },
  { id: 's4', left: '91%', top: '24%', size: 24, delay: 0.4 },
  { id: 's5', left: '12%', top: '48%', size: 18, delay: 1.6 },
  { id: 's6', left: '88%', top: '54%', size: 22, delay: 0.9 },
  { id: 's7', left: '16%', top: '80%', size: 20, delay: 1.1 },
  { id: 's8', left: '84%', top: '82%', size: 18, delay: 0.3 },
];

const POP_METEORS = [
  { id: 'm1', left: '6%', top: '30%', color: '#FACC15', ring: '#38BDF8' },
  { id: 'm2', left: '86%', top: '38%', color: '#F472B6', ring: '#FDE047' },
  { id: 'm3', left: '8%', top: '68%', color: '#38BDF8', ring: '#A78BFA' },
];

export function SpaceFloatingDecor() {
  const [poppedMeteors, setPoppedMeteors] = useState({});

  const sparkleStar = (e) => {
    e.stopPropagation();
    birthdayAudio.playPopSound('sparkle');
    burstConfetti({
      x: e.clientX,
      y: e.clientY,
      count: 18,
      colors: ['#FACC15', '#38BDF8', '#FFFFFF', '#F472B6'],
      shapes: ['star'],
      speed: 7,
    });
  };

  const popMeteor = (m, e) => {
    e.stopPropagation();
    if (poppedMeteors[m.id]) return;
    birthdayAudio.playPopSound('pop');
    burstConfetti({
      x: e.clientX,
      y: e.clientY,
      count: 34,
      colors: [m.color, m.ring, '#FFFFFF', '#FACC15'],
      shapes: ['star', 'circle'],
      speed: 10,
    });
    setPoppedMeteors((prev) => ({ ...prev, [m.id]: true }));
    window.setTimeout(() => {
      setPoppedMeteors((prev) => ({ ...prev, [m.id]: false }));
    }, 3200);
  };

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Subtle Nebula Glows */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-indigo-500/25 blur-3xl" />

      {/* Interactive Twinkling Stars */}
      {COSMIC_STARS.map((star) => (
        <motion.button
          key={star.id}
          type="button"
          aria-label="Sparkle star"
          onClick={sparkleStar}
          style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
          className="pointer-events-auto absolute cursor-pointer focus:outline-none"
          animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.55, 1, 0.55], rotate: [0, 15, 0] }}
          transition={{ duration: 2.8 + star.delay, repeat: Infinity, ease: 'easeInOut', delay: star.delay }}
          whileHover={{ scale: 1.6, rotate: 45 }}
          whileTap={{ scale: 0.8 }}
        >
          <svg viewBox="0 0 24 24" fill="#FDE047" className="w-full h-full drop-shadow-[0_0_8px_rgba(250,204,21,0.85)]">
            <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
          </svg>
        </motion.button>
      ))}

      {/* Smiling Ringed Planets / Poppable Cosmic Meteors */}
      {POP_METEORS.map((m, idx) => {
        const isPopped = !!poppedMeteors[m.id];
        return (
          <motion.button
            key={m.id}
            type="button"
            aria-label="Pop cosmic planet"
            onClick={(e) => popMeteor(m, e)}
            style={{ left: m.left, top: m.top }}
            className="pointer-events-auto absolute w-14 h-14 sm:w-16 sm:h-16 cursor-pointer focus:outline-none"
            animate={
              isPopped
                ? { scale: 0, opacity: 0 }
                : { y: [0, -14, 0], rotate: [-6, 6, -6], scale: 1, opacity: 0.92 }
            }
            transition={
              isPopped
                ? { duration: 0.2 }
                : { duration: 5 + idx, repeat: Infinity, ease: 'easeInOut' }
            }
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.85 }}
          >
            <svg viewBox="0 0 80 80" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(56,189,248,0.45)]">
              <ellipse cx="40" cy="42" rx="34" ry="11" transform="rotate(-18 40 42)" stroke={m.ring} strokeWidth="4.5" opacity="0.85" />
              <circle cx="40" cy="40" r="20" fill={m.color} />
              <circle cx="34" cy="36" r="2.5" fill="#0F172A" />
              <circle cx="46" cy="36" r="2.5" fill="#0F172A" />
              <path d="M35 44 Q40 49 45 44" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            </svg>
          </motion.button>
        );
      })}
    </div>
  );
}
