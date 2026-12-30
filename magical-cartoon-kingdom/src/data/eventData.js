function getUpcomingPartyDate() {
  const target = new Date();
  target.setDate(target.getDate() + 24);
  target.setHours(16, 0, 0, 0);
  return target;
}

export const PARTY_TARGET_DATE = getUpcomingPartyDate();

export const EVENT_CONFIG = {
  themeName: 'Magical Cartoon Kingdom',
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
};
