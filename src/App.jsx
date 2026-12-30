import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DemoSwitcher } from './components/DemoSwitcher';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { BirthdayCard } from './components/BirthdayCard';
import { RsvpModal } from './components/RsvpModal';
import { MusicToggle } from './components/MusicToggle';
import { KingdomFloatingDecor } from './components/mascots/KingdomMascots';
import { SpaceFloatingDecor } from './components/mascots/SpaceMascots';

export default function App() {
  const [activeTheme, setActiveTheme] = useState('kingdom');
  const [openedByTheme, setOpenedByTheme] = useState({ kingdom: false, space: false });
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [rsvpRecord, setRsvpRecord] = useState(null);

  const isOpened = openedByTheme[activeTheme];

  const handleOpenEnvelope = () => {
    setOpenedByTheme((prev) => ({ ...prev, [activeTheme]: true }));
  };

  const handleReplayEnvelope = () => {
    setOpenedByTheme((prev) => ({ ...prev, [activeTheme]: false }));
  };

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${
        activeTheme === 'space' ? 'space-bg text-white' : 'kingdom-bg text-slate-800'
      }`}
    >
      {/* Interactive Theme Background Decor */}
      {activeTheme === 'space' ? <SpaceFloatingDecor /> : <KingdomFloatingDecor />}

      {/* Top Marketing Demo Switcher */}
      <DemoSwitcher
        activeTheme={activeTheme}
        onSelectTheme={setActiveTheme}
        isOpened={isOpened}
        onReplayEnvelope={handleReplayEnvelope}
      />

      {/* Envelope Reveal -> Full Birthday Card */}
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <EnvelopeReveal
            key={`env-${activeTheme}`}
            theme={activeTheme}
            onOpen={handleOpenEnvelope}
          />
        ) : (
          <BirthdayCard
            key={`card-${activeTheme}`}
            theme={activeTheme}
            onOpenRsvp={() => setIsRsvpOpen(true)}
            rsvpRecord={rsvpRecord}
          />
        )}
      </AnimatePresence>

      {/* Kid-Friendly RSVP Modal */}
      <RsvpModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
        theme={activeTheme}
        onSubmitted={(record) => setRsvpRecord(record)}
      />

      {/* Fixed Bouncing Happy Birthday Music Toggle */}
      <MusicToggle theme={activeTheme} />
    </div>
  );
}
