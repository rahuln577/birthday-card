import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { BirthdayCard } from './components/BirthdayCard';
import { RsvpModal } from './components/RsvpModal';
import { MusicToggle } from './components/MusicToggle';
import { KingdomFloatingDecor } from './components/KingdomMascots';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [rsvpRecord, setRsvpRecord] = useState(null);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden kingdom-bg text-slate-800">
      <KingdomFloatingDecor />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <EnvelopeReveal key="envelope" onOpen={() => setIsOpened(true)} />
        ) : (
          <BirthdayCard
            key="card"
            onOpenRsvp={() => setIsRsvpOpen(true)}
            onReplayEnvelope={() => setIsOpened(false)}
            rsvpRecord={rsvpRecord}
          />
        )}
      </AnimatePresence>

      <RsvpModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
        onSubmitted={(record) => setRsvpRecord(record)}
      />

      <MusicToggle />
    </div>
  );
}
