// Central place to personalize the site. Edit here, not in components.
export const siteConfig = {
  recipient: {
    fullName: 'Indriana Mika Gressia Siagian',
    nickname: 'Gress',
    birthday: '2010-12-14',
    celebration: '2026-12-14',
    age: 16
  },
  tagline: 'A Little World Made Just for You.',
  signature: 'Made with love by your brother.',

  opening: {
    kicker: 'A Little World Made Just for You',
    title: 'Happy Birthday, Gressia!',
    subtitle: 'Someone special deserves a magical day.',
    dateLabel: '14 · 12 · 2026',
    enterLabel: "Enter Gress's World ♡",
    skipLabel: 'Skip the intro'
  },

  greeting: {
    kicker: 'Section 02 · A Little Note',
    title: 'Happy Sweet Sixteen, Gress!',
    intro:
      'A little envelope, a big wish. Tap the seal when you are ready to read what is inside.',
    message:
      'Today is all about you. May your sixteenth year be filled with happiness, beautiful memories, courage, and endless blessings.',
    buttonLabel: 'Ayo DiTekan ♡',
    hidden: 'Psst... you are the best little sister in the whole world.',
    toLabel: 'To: Gress ♡',
    openHint: 'A letter is waiting inside',
    closeLabel: 'Tutup kartu'
  },

  cake: {
    kicker: 'Section 03 · The Cake',
    title: 'Make a wish, Gress',
    intro:
      'Sixteen candles, one big wish. Blow into your microphone or tap the button — either way, make it a good one.',
    wish: 'Make a wish, Gress! ✨',
    privacy: 'The microphone is only used on this device to hear loudness. Nothing is recorded or sent.'
  },

  gallery: {
    kicker: 'Section 04 · Little Memories',
    title: 'A garden of little memories',
    intro:
      'Every photo is a small window into a life full of love. Tap one to look closer, then use the arrows to wander through them.',
    slotLabel: 'Foto menyusul',
    emptyTitle: 'Your memories will bloom here',
    emptyBody:
      'The sixteen frames are ready and waiting. Add your favourite moments and this garden will fill with colour.'
  },

  game: {
    durationSeconds: 30,
    storageKey: 'gressia-balloon-top-score',
    targetScore: 12,
    kicker: 'Section 05 · Gummy Balloons',
    title: 'Pop the gummy balloons',
    intro:
      'Thirty seconds, one thumb, and a sky full of gummy balloons. Pop as many as you can before they float away.',
    win: 'You popped the sky! Gress, you are officially a balloon legend. 🎈',
    lose: 'The balloons escaped to the moon. One more try? You almost had them. ♡'
  },

  christmas: {
    kicker: 'Section 06 · Christmas Blessings',
    title: 'A quiet night, a full heart',
    intro:
      'Under the same stars, four blessings to carry with you into the new year. Merry Christmas, Gress.',
    closing: 'May His light stay with you all year long.'
  },

  letter: {
    kicker: 'Section 07 · Secret Letter',
    title: 'A letter, sealed with love',
    intro: 'Some words are too big for a greeting card. This one is just for you.',
    sealedLabel: 'For Gress’s eyes only',
    openLabel: 'Buka surat',
    closeLabel: 'Lipat kembali',
    stamp: 'GRESS · 16',
    text: `Dear Gress,\n\nHappy 16th Birthday!\n\nI hope you always remember how special you are.\n\nKeep smiling, keep dreaming, and never stop becoming the best version of yourself.\n\nNo matter how old you get, you will always be my little sister.\n\nThank you for being part of my life.\n\nWith love,\nYour Brother ♡`
  },

  poster: {
    kicker: 'Section 08 · Birthday Artwork',
    title: 'A little artwork for your wall',
    intro:
      'A 4:5 birthday piece made for this day. Tap the frame to see it in full.',
    src: '/assets/images/poster/gressia-birthday-poster.webp',
    alt: 'Special birthday artwork for Gressia, 1080 by 1350 pixels',
    caption: 'Birthday artwork · 1080 × 1350',
    placeholderTitle: 'Birthday artwork',
    placeholderBody: 'The frame is ready for the creator’s design.',
    openLabel: 'Lihat karya'
  },

  final: {
    kicker: 'Section 09 · Final Celebration',
    title: 'Happy 16th Birthday, Gress!',
    message:
      'May this year be softer, brighter, and braver than the last. Keep dreaming in colour, keep laughing out loud, and never forget how deeply you are loved.',
    replayLabel: 'Kembali ke awal',
    shareLabel: 'Bagikan',
    sharedLabel: 'Link copied!',
    shareText: 'A little birthday world made just for Gress ♡'
  },

  music: {
    src: '/assets/music/birthday-song.mp3',
    title: 'Birthday Song',
    // Starts after the visitor taps Enter. Set false to require a manual play tap.
    autoplay: true
  },

  mic: { threshold: 0.12, cooldownMs: 800 },

  features: { gallery: true, game: true, christmas: true, letter: true, poster: true }
}
