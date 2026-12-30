function getUpcomingPartyDate() {
  const target = new Date();
  target.setDate(target.getDate() + 24);
  target.setHours(16, 0, 0, 0);
  return target;
}

export const PARTY_TARGET_DATE = getUpcomingPartyDate();

export const EVENT_CONFIG = {
  themeName: 'Superstar Space Adventure',
  childName: "Aarav's 6th Birthday!",
  tagline: 'Blast Off for Galactic Games, Starlight Cake & Fun!',
  dateLabel: PARTY_TARGET_DATE.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }),
  timeLabel: '4:00 PM – 7:00 PM',
  venueName: 'Starlight Galaxy Clubhouse',
  venueAddress: '88 Cosmic Orbit Way, Discovery Dome',
  dressCode: 'Space Suits, Stars & Neon Glow',
  hostNote: 'Mission control says get ready for zero-gravity games, glow stickers, and a rocket cake!',
  envelopeTitle: 'Cosmic Mission Invite!',
  envelopeSubtitle: 'Tap the starlight capsule to launch Aarav’s party',
  ctaOpen: 'Launch Invitation',
  ctaRsvp: 'Join the Crew (RSVP)',
  confettiColors: ['#38BDF8', '#FACC15', '#F472B6', '#A78BFA', '#34D399', '#FB923C'],
};
