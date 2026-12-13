export const COUPLE = {
  monogram: 'AbhiSa',
  groom: 'Abhilash Sahu',
  bride: 'Saroj Sahu',
  groomParents: 'S/o Mrs. Gouri Sahu & Mr. Indra Kumar Sahu',
  brideParents: 'D/o Mrs. Shyamvati Sahu & Mr. Govind Prasad Sahu',
  groomMother: 'Mrs. Gouri Sahu',
  groomFather: 'Mr. Indra Kumar Sahu',
  brideMother: 'Mrs. Shyamvati Sahu',
  brideFather: 'Mr. Govind Prasad Sahu',
  ganeshInvocation: '॥ श्री गणेशाय नमः ॥',
  vakratundaLine1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
  vakratundaLine2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
  mangalLine1: 'मंगलं भगवान विष्णुः, मंगलं गरुडध्वजः ।',
  mangalLine2: 'मंगलं पुण्डरीकाक्षः, मंगलाय तनो हरिः ॥',
  titleHindi: 'शुभ विवाह • Shubh Vivah',
  tagline: 'Two souls, two loving families, and four unforgettable days of sacred celebration.',
  postWeddingTagline:
    'Happily Married! Thank you from the bottom of our hearts for your love, presence, and blessings.',
  dateSpan: '26 to 29 January 2027',
};

// Tilak starts 26 Jan 7:00 PM; Bidai finishes on 29 Jan 2027 (after 29 Jan, wedding is complete)
export const WEDDING_START_MS = new Date('2027-01-26T19:00:00+05:30').getTime();
export const WEDDING_END_MS = new Date('2027-01-29T23:59:59+05:30').getTime();

export function getEffectiveNow() {
  try {
    const params = new URLSearchParams(window.location.search);
    const override = params.get('date');
    if (override) {
      const parsed = Date.parse(override);
      if (!Number.isNaN(parsed)) return parsed;
    }
  } catch {}
  return Date.now();
}

export function getWeddingPhase(nowMs = getEffectiveNow()) {
  if (nowMs > WEDDING_END_MS) return 'married';
  if (nowMs >= WEDDING_START_MS) return 'ongoing';
  return 'upcoming';
}

export const VENUES = {
  tilak: {
    id: 'tilak-venue',
    label: 'Tilakotsav Venue',
    title: 'Sahu Residence, Gayatri Nagar',
    address: 'Our House, House No. 114, Ward No. 10, Gayatri Nagar, Behind APSU University, Rewa (M.P.)',
    mapsUrl:
      'https://www.google.com/maps/place/Gayatri+Nagar,+Arun+Nagar,+Ajigarha,+Madhya+Pradesh+486003/@24.5634244,81.3301514,17z',
    functionsNote: 'Tilakotsav (26 Jan 2027 • 7:00 PM till your arrival)',
  },
  vivah: {
    id: 'vivah-venue',
    label: 'Vivah Sthal',
    title: 'Shradha Marriage Garden',
    address: 'Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shradha%20Marriage%20Garden%20Bypass%20Road%20Itaura%20Rewa%20Madhya%20Pradesh',
    functionsNote: 'Barat (6:00 PM), Brahm Muhurat Phere & Bidai (28 to 29 Jan 2027)',
  },
};

export const WEDDING_FUNCTIONS = [
  {
    id: 'tilak',
    dayLabel: 'Day 01',
    date: '26 January 2027',
    weekday: 'Tuesday',
    timeSlot: '7:00 PM till your arrival',
    title: 'Tilakotsav',
    subtitle: 'Sacred Tilak & Family Welcome',
    venueName: 'House No. 114, Ward No. 10, Gayatri Nagar, Behind APSU University, Rewa (M.P.)',
    mapsUrl:
      'https://www.google.com/maps/place/Gayatri+Nagar,+Arun+Nagar,+Ajigarha,+Madhya+Pradesh+486003/@24.5634244,81.3301514,17z',
    accent: '#e04f3e',
    glow: 'rgba(224, 79, 62, 0.35)',
    description:
      'An auspicious evening marking the union of both families with Vedic Tilak blessings, traditional folk melodies, and a warm celebratory dinner beginning at 7:00 PM until your gracious arrival.',
    highlights: ['Vedic Tilak & Aarti', '7:00 PM Till Your Arrival', 'Family Milan & Dinner'],
  },
  {
    id: 'haldi-mehndi',
    dayLabel: 'Day 02',
    date: '27 January 2027',
    weekday: 'Wednesday',
    timeSlot: 'Day & Sunset Celebration',
    title: 'Haldi & Mehndi',
    subtitle: 'Turmeric Glow & Henna Hues',
    venueName: 'Rewa Celebration Courtyard',
    mapsUrl:
      'https://www.google.com/maps/place/Gayatri+Nagar,+Arun+Nagar,+Ajigarha,+Madhya+Pradesh+486003/@24.5634244,81.3301514,17z',
    accent: '#f5b727',
    glow: 'rgba(245, 183, 39, 0.35)',
    description:
      'Sun-kissed turmeric blessings bathed in marigold petals, followed by intricate bridal & guest mehndi artistry, dholki rhythms, and joyful laughter.',
    highlights: ['Phoolon Ki Haldi', 'Mehndi Courtyard', 'Dholki & Sangeet'],
  },
  {
    id: 'barat',
    dayLabel: 'Day 03',
    date: '28 January 2027',
    weekday: 'Thursday',
    timeSlot: 'Barat Prasthan Samay • 6:00 PM',
    title: 'Marriage Barat Prasthan',
    subtitle: 'Grand Royal Procession',
    venueName: 'Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shradha%20Marriage%20Garden%20Bypass%20Road%20Itaura%20Rewa%20Madhya%20Pradesh',
    accent: '#ff7b3b',
    glow: 'rgba(255, 123, 59, 0.36)',
    description:
      'The royal Baraat procession departs promptly at 6:00 PM with shimmering lights, joyous dhol-nagara, dancing friends and family, culminating in a grand Dwar Puja & Jaimala at Shradha Marriage Garden.',
    highlights: ['Barat Prasthan at 6:00 PM', 'Musical Procession', 'Dwar Puja & Jaimala'],
  },
  {
    id: 'phere',
    dayLabel: 'Day 04 • Dawn',
    date: '29 January 2027',
    weekday: 'Friday',
    timeSlot: 'Brahm Muhurat • Sacred Dawn',
    title: 'Marriage Phere',
    subtitle: 'Saptapadi Around the Sacred Fire',
    venueName: 'Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shradha%20Marriage%20Garden%20Bypass%20Road%20Itaura%20Rewa%20Madhya%20Pradesh',
    accent: '#f0c75e',
    glow: 'rgba(240, 199, 94, 0.42)',
    description:
      'Under the serene pre-dawn sky of Brahm Muhurat, Abhilash Sahu & Saroj Sahu take seven sacred vows around the holy Agni amidst Vedic chants and elders’ blessings.',
    highlights: ['Brahm Muhurat Lagna', 'Kanyadaan & Saptapadi', 'Sindoor & Mangalsutra'],
  },
  {
    id: 'bidai',
    dayLabel: 'Day 04 • Morning',
    date: '29 January 2027',
    weekday: 'Friday',
    timeSlot: 'Morning • Following Phere',
    title: 'Bidai',
    subtitle: 'Heartfelt Farewell & New Beginning',
    venueName: 'Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shradha%20Marriage%20Garden%20Bypass%20Road%20Itaura%20Rewa%20Madhya%20Pradesh',
    accent: '#e88ca5',
    glow: 'rgba(232, 140, 165, 0.35)',
    description:
      'A tender farewell filled with warm hugs, showered petals, and heartfelt blessings as the newlyweds begin their lifelong journey together.',
    highlights: ['Elders’ Blessings', 'Petal & Akshat Shower', 'Warm Farewell'],
  },
];

export const getPersuasionStages = (name, isMarried = false) =>
  isMarried
    ? [
        {
          emoji: '🥺💛',
          title: `Wait, ${name}… won’t you still bless the newlyweds?`,
          message: `Abhilash & Saroj are happily married now! Even if you couldn’t make it in person, ${name}, your warm blessings mean everything to both families. 🙏✨`,
          yesLabel: 'Sending My Blessings! ❤️',
          noLabel: 'No 😔',
        },
        {
          emoji: '💐✨',
          title: `A single blessing brightens their new journey, ${name}!`,
          message: `From Tilakotsav to Brahm Muhurat Phere on 29 January 2027, every good wish stays forever in our hearts. Share your love with #AbhiSa, ${name}! 💍🪷`,
          yesLabel: 'Bless AbhiSa! 🥳',
          noLabel: 'No 😢',
        },
        {
          emoji: '🙏❤️',
          title: `One heartfelt click for the newlyweds, ${name}…`,
          message: `Abhilash Sahu & Saroj Sahu sincerely thank everyone for their love. Let us cherish your warm wishes too! ✨`,
          yesLabel: 'Yes, Endless Blessings! 💍❤️',
          noLabel: 'No',
        },
      ]
    : [
        {
          emoji: '🥺💔',
          title: `Wait, ${name}… really?!`,
          message: `Abhilash & Saroj’s celebration without you, ${name}? Who is going to light up the Barat dance floor at 6:00 PM on 28 January?! Please reconsider, you truly should come! 💃🥁`,
          yesLabel: 'Okay, I’m Coming! 🎉',
          noLabel: 'Still No 😔',
        },
        {
          emoji: '🍮💛',
          title: `Think of Tilakotsav & Haldi, ${name}!`,
          message: `Tilakotsav starts at 7:00 PM till your arrival on 26 Jan, Haldi & Mehndi glow on 27 Jan, and endless sweets await! Don’t miss out, ${name}, say Yes! 🙏✨`,
          yesLabel: 'Count Me In! 🥳',
          noLabel: 'Can’t Make It 😢',
        },
        {
          emoji: '🌸🪔',
          title: `One heartfelt request, ${name}…`,
          message: `On 29 January during Brahm Muhurat Phere at Shradha Marriage Garden, your presence and blessings mean everything to both families. Please say Yes! ❤️💍`,
          yesLabel: 'Yes, I’ll Be There! 💍❤️',
          noLabel: 'No…',
        },
      ];

export const getDodgeMessages = (name, isMarried = false) =>
  isMarried
    ? [
        `The newlyweds would still love your blessings, ${name}! 💛 Tap Yes to send your wishes! ✨`,
        `Love & blessings are always welcome, ${name}! 🪷❤️ Share your warm wishes with #AbhiSa!`,
        `Only heartfelt blessings accepted now, ${name}! 😄💍 Tap Yes!`,
      ]
    : [
        `Nice try, ${name}! 😉 Even the "No" button insists you come celebrate with us! 🎉`,
        `Too quick for you, ${name}! 🏃💨 Your spot in the 6:00 PM Barat is already reserved! 🥁❤️`,
        `Oops, missed it! 😄 Looks like destiny wants you at Shradha Marriage Garden, tap Yes! 🪷✨`,
        `No excuses allowed, ${name}! 💐 Abhilash & Saroj are waiting to welcome you!`,
        `Every road leads to Rewa on 26 to 29 Jan 2027, ${name}! 🎊 Tap that golden Yes button! ❤️`,
      ];
