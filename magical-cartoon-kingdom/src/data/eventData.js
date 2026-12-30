function getUpcomingPartyDate() {
  const target = new Date();
  target.setDate(target.getDate() + 24);
  target.setHours(16, 0, 0, 0);
  return target;
}

export const PARTY_TARGET_DATE = getUpcomingPartyDate();

export const CONFETTI_COLORS = ['#FF6B9D', '#FFD166', '#06D6A0', '#4CC9F0', '#A855F7', '#FB923C'];

export const VENUE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Sunshine+Garden+Pavilion+Bengaluru';

export const BABY_PHOTOS = [
  {
    id: 'p1',
    src: '/photos/baby-1.jpg',
    rotate: '-2deg',
    caption: {
      kn: 'ನಮ್ಮ ಮುದ್ದು ರಾಜಕುಮಾರ',
      en: 'Our Little Birthday Star',
    },
  },
  {
    id: 'p2',
    src: '/photos/baby-2.jpg',
    rotate: '2deg',
    caption: {
      kn: 'ಕೇಕ್ ಮತ್ತು ಸಂತೋಷದ ಕ್ಷಣ',
      en: 'Cake & Happy Claps',
    },
  },
  {
    id: 'p3',
    src: '/photos/baby-3.jpg',
    rotate: '-1.5deg',
    caption: {
      kn: 'ಬಲೂನ್‌ಗಳೊಂದಿಗೆ ಆಟ',
      en: 'Giggles & Balloons',
    },
  },
];

export const TRANSLATIONS = {
  kn: {
    langName: 'ಕನ್ನಡ',
    themeName: 'ಮ್ಯಾಜಿಕಲ್ ಕಾರ್ಟೂನ್ ಕಿಂಗ್‌ಡಮ್',
    invitedEyebrow: 'ಹುಟ್ಟುಹಬ್ಬದ ಸಂಭ್ರಮಕ್ಕೆ ಸುಸ್ವಾಗತ',
    childName: 'ಆರವ್‌ನ 1ನೇ ಹುಟ್ಟುಹಬ್ಬ!',
    tagline: 'ಕಾಮನಬಿಲ್ಲು ಬಲೂನ್‌ಗಳು, ಮ್ಯಾಜಿಕ್ ಕೇಕ್ ಮತ್ತು ಮುದ್ದು ಸ್ನೇಹಿತರೊಂದಿಗೆ ಸಂಭ್ರಮ!',
    tapHint: 'ಸಲಹೆ: ಬಲೂನ್‌ಗಳು, ಫೋಟೋಗಳು ಮತ್ತು ಮುದ್ದು ಸ್ನೇಹಿತರ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ!',
    envelopeTitle: 'ನಿಮಗೆ ಪ್ರೀತಿಯ ಆಹ್ವಾನ!',
    envelopeSubtitle: 'ಆರವ್‌ನ ಹುಟ್ಟುಹಬ್ಬದ ಆಹ್ವಾನ ಪತ್ರಿಕೆಯನ್ನು ತೆರೆಯಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
    ctaOpen: 'ಆಹ್ವಾನ ತೆರೆಯಿರಿ',
    opening: 'ತೆರೆಯಲಾಗುತ್ತಿದೆ...',
    musicHint: 'ತೆರೆದಾಗ ಮಧುರ ಹುಟ್ಟುಹಬ್ಬದ ಸಂಗೀತ ಆರಂಭವಾಗುತ್ತದೆ',
    replay: 'ಮತ್ತೆ ತೆರೆಯಿರಿ',
    galleryTitle: 'ಆರವ್‌ನ ಮುದ್ದಾದ ಕ್ಷಣಗಳು',
    gallerySub: 'ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಫೋಟೋ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ',
    countdownTitle: 'ಸಂಭ್ರಮಕ್ಕೆ ಉಳಿದ ಸಮಯ',
    units: { days: 'ದಿನಗಳು', hours: 'ಗಂಟೆಗಳು', mins: 'ನಿಮಿಷಗಳು', secs: 'ಸೆಕೆಂಡುಗಳು' },
    detailsTitle: 'ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳು',
    labels: {
      date: 'ದಿನಾಂಕ',
      time: 'ಸಮಯ',
      venue: 'ಸ್ಥಳ',
      dressCode: 'ಉಡುಗೆ',
    },
    dateLabel: PARTY_TARGET_DATE.toLocaleDateString('kn-IN', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    timeLabel: 'ಸಂಜೆ 4:00 – 7:00 ಗಂಟೆ',
    venueName: 'ಸನ್‌ಶೈನ್ ಗಾರ್ಡನ್ ಪೆವಿಲಿಯನ್',
    venueAddress: '42 ರೇನ್‌ಬೋ ಮೆಡೋ ಲೇನ್, ಬ್ಲಾಸಮ್ ಪಾರ್ಕ್, ಬೆಂಗಳೂರು',
    openMap: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ನೋಡಿ',
    dressCode: 'ಬಣ್ಣಬಣ್ಣದ ಉಡುಗೆ ಮತ್ತು ಪಾರ್ಟಿ ಟೋಪಿ',
    hostNote: 'ನಗು, ಆಟ, ಬಬಲ್ ಮ್ಯಾಜಿಕ್ ಮತ್ತು ರುಚಿಯಾದ ಕಾಮನಬಿಲ್ಲು ಕೇಕ್‌ಗಾಗಿ ಕುಟುಂಬ ಸಮೇತ ಬನ್ನಿ!',
    ctaRsvp: 'RSVP ಮಾಡಿ!',
    ctaUpdateRsvp: 'RSVP ಬದಲಾಯಿಸಿ',
    popConfetti: 'ಕನ್ಫೆಟ್ಟಿ ಸಿಡಿಸಿ!',
    rsvpSaved: (name, attending, count) =>
      attending === 'yes'
        ? `${name} ಅವರ RSVP ಉಳಿಸಲಾಗಿದೆ (ಬರುತ್ತಿದ್ದೇವೆ · ${count} ${count === 1 ? 'ಮಗು' : 'ಮಕ್ಕಳು'})`
        : `${name} ಅವರ RSVP ಉಳಿಸಲಾಗಿದೆ (ಬರಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ)`,
    musicOn: 'ಸಂಗೀತ ಆನ್',
    musicOff: 'ಸಂಗೀತ ಪ್ಲೇ',
    musicAriaOn: 'ಹುಟ್ಟುಹಬ್ಬದ ಸಂಗೀತ ನಿಲ್ಲಿಸಿ',
    musicAriaOff: 'ಹುಟ್ಟುಹಬ್ಬದ ಸಂಗೀತ ಪ್ಲೇ ಮಾಡಿ',
    rsvp: {
      title: 'ಪಾರ್ಟಿ RSVP',
      subtitle: 'ಆರವ್‌ನ 1ನೇ ಹುಟ್ಟುಹಬ್ಬಕ್ಕೆ ನೀವು ಬರುತ್ತಿದ್ದೀರಾ ತಿಳಿಸಿ',
      nameLabel: 'ಅತಿಥಿ / ಕುಟುಂಬದ ಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ಮಾಯಾ ಮತ್ತು ಲಿಯೋ ಕುಟುಂಬ',
      nameError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ!',
      attendingLabel: 'ನೀವು ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಬರುತ್ತಿದ್ದೀರಾ?',
      yesBtn: 'ಹೌದು, ಖಂಡಿತ ಬರುತ್ತೇವೆ!',
      noBtn: 'ಕ್ಷಮಿಸಿ, ಬರಲು ಸಾಧ್ಯವಿಲ್ಲ',
      kidsLabel: 'ಮಕ್ಕಳ ಸಂಖ್ಯೆ',
      submitBtn: 'RSVP ಕಳುಹಿಸಿ!',
      successYesTitle: 'ಸೂಪರ್! ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಲು ಕಾಯುತ್ತಿದ್ದೇವೆ!',
      successNoTitle: 'ತಿಳಿಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು!',
      successYesMsg: (name, count) =>
        `ಧನ್ಯವಾದಗಳು ${name}! ಆರವ್‌ನ ಹುಟ್ಟುಹಬ್ಬಕ್ಕೆ ${count} ${count === 1 ? 'ಮಗುವಿನ' : 'ಮಕ್ಕಳ'} ಸ್ಥಾನವನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.`,
      successNoMsg: (name) => `ನಿಮ್ಮನ್ನು ಮಿಸ್ ಮಾಡಿಕೊಳ್ಳುತ್ತೇವೆ, ${name}! ಆರವ್ ಕಡೆಯಿಂದ ಪ್ರೀತಿಯ ಶುಭಾಶಯಗಳು.`,
      backBtn: 'ಆಹ್ವಾನಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    },
  },
  en: {
    langName: 'English',
    themeName: 'Magical Cartoon Kingdom',
    invitedEyebrow: "You're Invited to Celebrate",
    childName: "Aarav's 1st Birthday!",
    tagline: 'Rainbow Balloons, Magic Cake & Forest Friends!',
    tapHint: 'Tip: Tap the balloons, baby photos & party friends for magic confetti!',
    envelopeTitle: 'You Are Invited!',
    envelopeSubtitle: "Tap to open Aarav's magical birthday card",
    ctaOpen: 'Open Invitation',
    opening: 'Opening...',
    musicHint: 'Plays cheerful Happy Birthday music when opened',
    replay: 'Replay',
    galleryTitle: "Aarav's Little Moments",
    gallerySub: 'Tap any photo to view it up close',
    countdownTitle: 'Party Countdown',
    units: { days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs' },
    detailsTitle: 'Party Details',
    labels: {
      date: 'Date',
      time: 'Time',
      venue: 'Venue',
      dressCode: 'Dress Code',
    },
    dateLabel: PARTY_TARGET_DATE.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    timeLabel: '4:00 PM – 7:00 PM',
    venueName: 'Sunshine Garden Pavilion',
    venueAddress: '42 Rainbow Meadow Lane, Blossom Park, Bengaluru',
    openMap: 'Open in Google Maps',
    dressCode: 'Bright Colors & Party Hats',
    hostNote: 'Bring your biggest smile for face painting, bubble magic, and a giant rainbow cake!',
    ctaRsvp: 'RSVP Now!',
    ctaUpdateRsvp: 'Update RSVP',
    popConfetti: 'Pop Confetti!',
    rsvpSaved: (name, attending, count) =>
      attending === 'yes'
        ? `RSVP saved for ${name} (Attending · ${count} ${count === 1 ? 'kid' : 'kids'})`
        : `RSVP saved for ${name} (Unable to attend)`,
    musicOn: 'Music On',
    musicOff: 'Play Music',
    musicAriaOn: 'Mute Happy Birthday music',
    musicAriaOff: 'Play Happy Birthday music',
    rsvp: {
      title: 'Party RSVP',
      subtitle: "Let us know if you can join Aarav's 1st Birthday!",
      nameLabel: 'Guest / Family Name',
      namePlaceholder: "e.g., Maya & Leo's Family",
      nameError: 'Please enter your name so Aarav knows who is coming!',
      attendingLabel: 'Will you be attending?',
      yesBtn: "Yes, we're in!",
      noBtn: "Sorry, can't make it",
      kidsLabel: 'Number of Kids',
      submitBtn: 'Send RSVP!',
      successYesTitle: 'Woohoo! See You There!',
      successNoTitle: 'Thanks for Letting Us Know!',
      successYesMsg: (name, count) =>
        `Yay ${name}! We saved ${count} ${count === 1 ? 'kid spot' : 'kid spots'} for Aarav's 1st Birthday!`,
      successNoMsg: (name) => `We'll miss you, ${name}! Sending big birthday hugs from Aarav.`,
      backBtn: 'Back to Invitation',
    },
  },
};
