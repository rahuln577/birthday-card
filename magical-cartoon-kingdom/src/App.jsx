import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { TRANSLATIONS } from './data/eventData';
import { LanguageToggle } from './components/LanguageToggle';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { BirthdayCard } from './components/BirthdayCard';
import { RsvpModal } from './components/RsvpModal';
import { MusicToggle } from './components/MusicToggle';
import { KingdomFloatingDecor } from './components/KingdomMascots';

export default function App() {
  const [lang, setLang] = useState('kn'); // Kannada primary by default
  const [isOpened, setIsOpened] = useState(false);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [rsvpRecord, setRsvpRecord] = useState(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${t.childName} — ${t.themeName}`;
  }, [lang, t]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden kingdom-bg text-slate-800">
      <KingdomFloatingDecor />
      <LanguageToggle lang={lang} onChangeLang={setLang} />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <EnvelopeReveal key="envelope" t={t} onOpen={() => setIsOpened(true)} />
        ) : (
          <BirthdayCard
            key="card"
            lang={lang}
            t={t}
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
        t={t}
      />

      <MusicToggle t={t} />
    </div>
  );
}
