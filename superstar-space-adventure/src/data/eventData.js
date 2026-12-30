function getUpcomingPartyDate() {
  const target = new Date();
  target.setDate(target.getDate() + 24);
  target.setHours(16, 0, 0, 0);
  return target;
}

export const PARTY_TARGET_DATE = getUpcomingPartyDate();

export const CONFETTI_COLORS = ['#38BDF8', '#FACC15', '#F472B6', '#A78BFA', '#34D399', '#FB923C'];

export const VENUE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Starlight+Galaxy+Clubhouse+Bengaluru';

export const BABY_PHOTOS = [
  {
    id: 'p1',
    src: '/photos/baby-1.jpg',
    rotate: '-2deg',
    caption: {
      kn: 'ನಮ್ಮ ಪುಟ್ಟ ಸೂಪರ್‌ಸ್ಟಾರ್',
      en: 'Our Little Superstar',
    },
  },
  {
    id: 'p2',
    src: '/photos/baby-2.jpg',
    rotate: '2deg',
    caption: {
      kn: 'ನಕ್ಷತ್ರ ಕೇಕ್ ಸಂಭ್ರಮ',
      en: 'Starlight Cake Joy',
    },
  },
  {
    id: 'p3',
    src: '/photos/baby-3.jpg',
    rotate: '-1.5deg',
    caption: {
      kn: 'ನಕ್ಷತ್ರ ಬಲೂನ್‌ಗಳೊಂದಿಗೆ ಆಟ',
      en: 'Cosmic Balloon Giggles',
    },
  },
];

export const TRANSLATIONS = {
  kn: {
    langName: 'ಕನ್ನಡ',
    themeName: 'ಸೂಪರ್‌ಸ್ಟಾರ್ ಸ್ಪೇಸ್ ಅಡ್ವೆಂಚರ್',
    invitedEyebrow: 'ಬಾಹ್ಯಾಕಾಶ ಹುಟ್ಟುಹಬ್ಬದ ಸಂಭ್ರಮಕ್ಕೆ ಸುಸ್ವಾಗತ',
    childName: 'ಆರವ್‌ನ 1ನೇ ಹುಟ್ಟುಹಬ್ಬ!',
    tagline: 'ನಕ್ಷತ್ರಗಳು, ರಾಕೆಟ್ ಆಟಗಳು ಮತ್ತು ಸ್ಟಾರ್‌ಲೈಟ್ ಕೇಕ್‌ನೊಂದಿಗೆ ಸಂಭ್ರಮ!',
    tapHint: 'ಸಲಹೆ: ನಕ್ಷತ್ರಗಳು, ಗ್ರಹಗಳು, ಫೋಟೋಗಳು ಮತ್ತು ರಾಕೆಟ್ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ!',
    envelopeTitle: 'ಬಾಹ್ಯಾಕಾಶ ಆಹ್ವಾನ ಪತ್ರಿಕೆ!',
    envelopeSubtitle: 'ಆರವ್‌ನ ಹುಟ್ಟುಹಬ್ಬದ ಪಾರ್ಟಿಯನ್ನು ಆರಂಭಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
    ctaOpen: 'ಆಹ್ವಾನ ತೆರೆಯಿರಿ',
    opening: 'ತೆರೆಯಲಾಗುತ್ತಿದೆ...',
    musicHint: 'ತೆರೆದಾಗ ಮಧುರ ಹುಟ್ಟುಹಬ್ಬದ ಸಂಗೀತ ಆರಂಭವಾಗುತ್ತದೆ',
    replay: 'ಮತ್ತೆ ತೆರೆಯಿರಿ',
    galleryTitle: 'ಆರವ್‌ನ ಮುದ್ದಾದ ಕ್ಷಣಗಳು',
    gallerySub: 'ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಫೋಟೋ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ',
    countdownTitle: 'ರಾಕೆಟ್ ಉಡಾವಣೆಗೆ ಉಳಿದ ಸಮಯ',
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
    venueName: 'ಸ್ಟಾರ್‌ಲೈಟ್ ಗ್ಯಾಲಕ್ಸಿ ಕ್ಲಬ್‌ಹೌಸ್',
    venueAddress: '88 ಕಾಸ್ಮಿಕ್ ಆರ್ಬಿಟ್ ವೇ, ಡಿಸ್ಕವರಿ ಡೋಮ್, ಬೆಂಗಳೂರು',
    openMap: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ನೋಡಿ',
    dressCode: 'ಸ್ಪೇಸ್ ಸೂಟ್, ನಕ್ಷತ್ರಗಳು ಮತ್ತು ನಿಯಾನ್ ಬಣ್ಣಗಳು',
    hostNote: 'ನಕ್ಷತ್ರಗಳ ಲೋಕದಲ್ಲಿ ಮೋಜಿನ ಆಟಗಳು, ಗ್ಲೋ ಸ್ಟಿಕ್ಕರ್‌ಗಳು ಮತ್ತು ರಾಕೆಟ್ ಕೇಕ್‌ಗಾಗಿ ಕುಟುಂಬ ಸಮೇತ ಬನ್ನಿ!',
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
      title: 'ಸ್ಪೇಸ್ ಕ್ರೂ RSVP',
      subtitle: 'ಆರವ್‌ನ 1ನೇ ಹುಟ್ಟುಹಬ್ಬಕ್ಕೆ ನೀವು ಬರುತ್ತಿದ್ದೀರಾ ತಿಳಿಸಿ',
      nameLabel: 'ಅತಿಥಿ / ಕುಟುಂಬದ ಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ಮಾಯಾ ಮತ್ತು ಲಿಯೋ ಕುಟುಂಬ',
      nameError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ!',
      attendingLabel: 'ನೀವು ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಬರುತ್ತಿದ್ದೀರಾ?',
      yesBtn: 'ಹೌದು, ಖಂಡಿತ ಬರುತ್ತೇವೆ!',
      noBtn: 'ಕ್ಷಮಿಸಿ, ಬರಲು ಸಾಧ್ಯವಿಲ್ಲ',
      kidsLabel: 'ಮಕ್ಕಳ ಸಂಖ್ಯೆ',
      submitBtn: 'RSVP ಕಳುಹಿಸಿ!',
      successYesTitle: 'ಸೂಪರ್! ಉಡಾವಣೆಗೆ ಸಿದ್ಧರಾಗಿ!',
      successNoTitle: 'ತಿಳಿಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು!',
      successYesMsg: (name, count) =>
        `ಧನ್ಯವಾದಗಳು ${name}! ಆರವ್‌ನ ಹುಟ್ಟುಹಬ್ಬಕ್ಕೆ ${count} ${count === 1 ? 'ಪುಟ್ಟ ಗಗನಯಾತ್ರಿಯ' : 'ಪುಟ್ಟ ಗಗನಯಾತ್ರಿಗಳ'} ಸ್ಥಾನವನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.`,
      successNoMsg: (name) => `ನಿಮ್ಮನ್ನು ಮಿಸ್ ಮಾಡಿಕೊಳ್ಳುತ್ತೇವೆ, ${name}! ಆರವ್ ಕಡೆಯಿಂದ ಪ್ರೀತಿಯ ಶುಭಾಶಯಗಳು.`,
      backBtn: 'ಆಹ್ವಾನಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    },
  },
  en: {
    langName: 'English',
    themeName: 'Superstar Space Adventure',
    invitedEyebrow: "You're Invited to Celebrate",
    childName: "Aarav's 1st Birthday!",
    tagline: 'Blast Off for Galactic Games, Starlight Cake & Fun!',
    tapHint: 'Tip: Tap the stars, planets, baby photos & space crew for cosmic confetti!',
    envelopeTitle: 'Cosmic Mission Invite!',
    envelopeSubtitle: "Tap the starlight capsule to launch Aarav's party",
    ctaOpen: 'Launch Invitation',
    opening: 'Launching...',
    musicHint: 'Plays cheerful Happy Birthday music when opened',
    replay: 'Replay',
    galleryTitle: "Aarav's Little Moments",
    gallerySub: 'Tap any photo to view it up close',
    countdownTitle: 'Countdown to Blast Off',
    units: { days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs' },
    detailsTitle: 'Mission Details',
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
    venueName: 'Starlight Galaxy Clubhouse',
    venueAddress: '88 Cosmic Orbit Way, Discovery Dome, Bengaluru',
    openMap: 'Open in Google Maps',
    dressCode: 'Space Suits, Stars & Neon Glow',
    hostNote: 'Mission control says get ready for zero-gravity games, glow stickers, and a rocket cake!',
    ctaRsvp: 'Join the Crew (RSVP)',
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
      title: 'Crew RSVP',
      subtitle: "Let us know if you can join Aarav's 1st Birthday!",
      nameLabel: 'Guest / Family Name',
      namePlaceholder: "e.g., Maya & Leo's Family",
      nameError: 'Please enter your name so mission control knows who is joining!',
      attendingLabel: 'Will you be attending?',
      yesBtn: "Yes, we're in!",
      noBtn: "Sorry, can't make it",
      kidsLabel: 'Number of Kids',
      submitBtn: 'Send RSVP!',
      successYesTitle: 'Woohoo! Ready for Liftoff!',
      successNoTitle: 'Thanks for Letting Us Know!',
      successYesMsg: (name, count) =>
        `Yay ${name}! We saved ${count} ${count === 1 ? 'astronaut seat' : 'astronaut seats'} for Aarav's 1st Birthday!`,
      successNoMsg: (name) => `We'll miss you, ${name}! Sending cosmic birthday hugs from Aarav.`,
      backBtn: 'Back to Invitation',
    },
  },
};
