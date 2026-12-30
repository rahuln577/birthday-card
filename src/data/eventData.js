// Compute a future party date ~24 days from today so the live countdown is always active
function getUpcomingPartyDate() {
  const target = new Date();
  target.setDate(target.getDate() + 24);
  target.setHours(16, 0, 0, 0);
  return target;
}

export const PARTY_TARGET_DATE = getUpcomingPartyDate();

export function formatPartyDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'Saturday',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).replace(/^[A-Za-z]+/, date.toLocaleDateString('en-US', { weekday: 'long' }));
}

export const DEMO_THEMES = {
  kingdom: {
    id: 'kingdom',
    name: 'Magical Cartoon Kingdom',
    shortName: 'Cartoon Kingdom',
    badge: 'Demo 1 · Bright & Playful',
    childName: "Aarav's 6th Birthday!",
    tagline: 'Rainbow Balloons, Magic Cake & Forest Friends!',
    dateLabel: PARTY_TARGET_DATE.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    timeLabel: '4:00 PM – 7:00 PM',
    venueName: 'Sunshine Garden Pavilion',
    venueAddress: '42 Rainbow Meadow Lane, Blossom Park',
    dressCode: 'Bright Colors & Party Hats',
    hostNote: 'Bring your biggest smile for face painting, bubble magic, and a giant rainbow cake!',
    envelopeTitle: 'You Are Invited!',
    envelopeSubtitle: 'Tap to open Aarav’s magical birthday card',
    ctaOpen: 'Open Invitation',
    ctaRsvp: 'RSVP Now!',
    confettiColors: ['#FF6B9D', '#FFD166', '#06D6A0', '#4CC9F0', '#A855F7', '#FB923C'],
  },
  space: {
    id: 'space',
    name: 'Superstar Space Adventure',
    shortName: 'Space Adventure',
    badge: 'Demo 2 · Vibrant & Cosmic',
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
  },
};
