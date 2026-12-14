export const RASHI_CONSTELLATIONS = [
  {
    id: 'mesha',
    name: 'Mesha',
    hindi: 'मेष राशि',
    english: 'Aries',
    stars: [
      [-0.65, -0.18, 2.2],
      [-0.12, -0.25, 3.4],
      [0.36, -0.05, 3.0],
      [0.62, 0.25, 2.4],
    ],
    edges: [[0, 1], [1, 2], [2, 3]],
  },
  {
    id: 'vrishabha',
    name: 'Vrishabha',
    hindi: 'वृषभ राशि',
    english: 'Taurus',
    stars: [
      [-0.68, -0.45, 2.5],
      [-0.25, -0.12, 2.8],
      [0.02, 0.05, 3.6],
      [0.35, -0.22, 2.6],
      [0.7, -0.42, 2.3],
      [0.28, 0.35, 2.4],
      [0.62, 0.48, 2.2],
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6]],
  },
  {
    id: 'mithuna',
    name: 'Mithuna',
    hindi: 'मिथुन राशि',
    english: 'Gemini',
    stars: [
      [-0.45, -0.58, 3.3],
      [0.25, -0.54, 3.5],
      [-0.36, -0.1, 2.5],
      [0.22, -0.05, 2.6],
      [-0.48, 0.48, 2.7],
      [0.08, 0.45, 2.5],
      [0.45, 0.52, 2.4],
    ],
    edges: [[0, 2], [2, 4], [1, 3], [3, 5], [3, 6], [2, 3]],
  },
  {
    id: 'karka',
    name: 'Karka',
    hindi: 'कर्क राशि',
    english: 'Cancer',
    stars: [
      [0.0, -0.55, 2.6],
      [-0.04, -0.08, 3.1],
      [-0.48, 0.42, 2.7],
      [0.45, 0.38, 2.5],
    ],
    edges: [[0, 1], [1, 2], [1, 3]],
  },
  {
    id: 'simha',
    name: 'Simha',
    hindi: 'सिंह राशि',
    english: 'Leo',
    stars: [
      [-0.58, -0.42, 2.6],
      [-0.68, -0.15, 2.4],
      [-0.45, 0.08, 2.8],
      [-0.48, 0.38, 3.6],
      [0.12, 0.28, 2.6],
      [0.28, -0.05, 2.7],
      [0.68, 0.16, 3.2],
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 6], [6, 5], [5, 2]],
  },
  {
    id: 'kanya',
    name: 'Kanya',
    hindi: 'कन्या राशि',
    english: 'Virgo',
    stars: [
      [-0.65, -0.25, 2.4],
      [-0.25, -0.12, 2.8],
      [0.12, -0.35, 2.5],
      [0.18, 0.18, 2.7],
      [0.58, 0.42, 3.7],
      [-0.3, 0.4, 2.4],
    ],
    edges: [[0, 1], [1, 2], [1, 3], [3, 4], [1, 5]],
  },
  {
    id: 'tula',
    name: 'Tula',
    hindi: 'तुला राशि',
    english: 'Libra',
    stars: [
      [0.0, -0.52, 3.2],
      [-0.45, -0.05, 3.0],
      [0.46, -0.04, 2.8],
      [-0.32, 0.48, 2.4],
      [0.34, 0.48, 2.4],
    ],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4]],
  },
  {
    id: 'vrishchika',
    name: 'Vrishchika',
    hindi: 'वृश्चिक राशि',
    english: 'Scorpio',
    stars: [
      [-0.55, -0.42, 2.7],
      [-0.62, -0.12, 2.6],
      [-0.48, 0.14, 2.5],
      [-0.22, -0.12, 3.7],
      [0.08, 0.12, 2.6],
      [0.22, 0.42, 2.7],
      [0.48, 0.48, 2.9],
      [0.62, 0.25, 3.0],
    ],
    edges: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]],
  },
  {
    id: 'dhanu',
    name: 'Dhanu',
    hindi: 'धनु राशि',
    english: 'Sagittarius',
    stars: [
      [-0.52, 0.28, 2.7],
      [-0.18, -0.35, 3.0],
      [0.25, -0.38, 2.8],
      [0.52, -0.08, 3.1],
      [0.2, 0.34, 2.9],
      [-0.16, 0.22, 2.6],
      [0.58, 0.36, 2.5],
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [3, 6]],
  },
  {
    id: 'makara',
    name: 'Makara',
    hindi: 'मकर राशि',
    english: 'Capricorn',
    stars: [
      [-0.62, -0.28, 3.0],
      [-0.1, -0.14, 2.6],
      [0.58, -0.32, 3.2],
      [0.34, 0.22, 2.8],
      [-0.08, 0.44, 3.0],
      [-0.42, 0.12, 2.5],
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
  },
  {
    id: 'kumbha',
    name: 'Kumbha',
    hindi: 'कुम्भ राशि',
    english: 'Aquarius',
    stars: [
      [-0.55, -0.35, 2.9],
      [-0.15, -0.45, 3.2],
      [0.22, -0.2, 2.7],
      [0.56, -0.32, 2.6],
      [-0.05, 0.18, 2.8],
      [0.26, 0.48, 2.7],
      [-0.38, 0.44, 2.4],
    ],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [4, 6]],
  },
  {
    id: 'meena',
    name: 'Meena',
    hindi: 'मीन राशि',
    english: 'Pisces',
    stars: [
      [-0.6, -0.32, 2.5],
      [-0.45, -0.46, 2.6],
      [-0.25, -0.15, 2.4],
      [0.05, 0.35, 3.2],
      [0.38, 0.12, 2.5],
      [0.62, -0.12, 2.8],
      [0.52, 0.28, 2.6],
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 4]],
  },
];

// Saptarishi Mandal (Big Dipper / Seven Sages) northern celestial constellation
export const SAPTARISHI_STARS = [
  [-0.78, -0.16, 2.8],
  [-0.48, -0.24, 2.9],
  [-0.22, -0.14, 2.8],
  [0.04, 0.02, 3.1],
  [0.14, 0.34, 2.9],
  [0.54, 0.30, 3.0],
  [0.62, -0.02, 3.2],
];

export const SAPTARISHI_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 3],
];

export const NAKSHATRAS = [
  'Ashwini (अश्विनी)',
  'Bharani (भरणी)',
  'Krittika (कृत्तिका)',
  'Rohini (रोहिणी)',
  'Mrigashira (मृगशिरा)',
  'Ardra (आर्द्रा)',
  'Punarvasu (पुनर्वसु)',
  'Pushya (पुष्य)',
  'Ashlesha (आश्लेषा)',
  'Magha (मघा)',
  'Purva Phalguni (पूर्वा फाल्गुनी)',
  'Uttara Phalguni (उत्तरा फाल्गुनी)',
  'Hasta (हस्त)',
  'Chitra (चित्रा)',
  'Swati (स्वाति)',
  'Vishakha (विशाखा)',
  'Anuradha (अनुराधा)',
  'Jyeshtha (ज्येष्ठा)',
  'Mula (मूल)',
  'Purva Ashadha (पूर्वाषाढ़ा)',
  'Uttara Ashadha (उत्तराषाढ़ा)',
  'Shravana (श्रवण)',
  'Dhanishta (धनिष्ठा)',
  'Shatabhisha (शतभिषा)',
  'Purva Bhadrapada (पूर्वभाद्रपदा)',
  'Uttara Bhadrapada (उत्तरभाद्रपदा)',
  'Revati (रेवती)',
];

/**
 * Computes today's sidereal Moon Rashi & Nakshatra (Lahiri ayanamsa approximation)
 * so the background celestial sky mirrors the daily Hindu Panchang Rashi.
 */
export function getTodaysCelestialInfo(date = new Date()) {
  const j2000Ms = Date.UTC(2000, 0, 1, 12, 0, 0);
  const daysSinceJ2000 = (date.getTime() - j2000Ms) / 86400000;

  const tropicalMoonLon = 218.316 + 13.176396 * daysSinceJ2000;
  const lahiriAyanamsa = 23.85 + 0.01396 * (daysSinceJ2000 / 365.25);
  const siderealLon = (((tropicalMoonLon - lahiriAyanamsa) % 360) + 360) % 360;

  const rashiIndex = Math.floor(siderealLon / 30) % 12;
  const nakshatraIndex = Math.floor(siderealLon / (360 / 27)) % 27;

  return {
    siderealLon,
    rashiIndex,
    nakshatraIndex,
    rashi: RASHI_CONSTELLATIONS[rashiIndex],
    nakshatra: NAKSHATRAS[nakshatraIndex],
  };
}
