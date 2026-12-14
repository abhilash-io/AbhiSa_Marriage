export const COUPLE = {
  monogram: 'AbhiSa',
  groom: 'Abhilash Sahu',
  bride: 'Saroj Sahu',
  groomHindi: 'अभिलाष साहू',
  brideHindi: 'सरोज साहू',
  groomParents: 'S/o Mrs. Gouri Sahu & Mr. Indra Kumar Sahu',
  brideParents: 'D/o Mrs. Shyamvati Sahu & Mr. Govind Prasad Sahu',
  groomParentsHindi: 'सुपुत्र: श्रीमती गौरी साहू एवं श्री इन्द्र कुमार साहू',
  brideParentsHindi: 'सुपुत्री: श्रीमती श्यामवती साहू एवं श्री गोविन्द प्रसाद साहू',
  groomMother: 'Mrs. Gouri Sahu',
  groomFather: 'Mr. Indra Kumar Sahu',
  brideMother: 'Mrs. Shyamvati Sahu',
  brideFather: 'Mr. Govind Prasad Sahu',
  groomMotherHindi: 'श्रीमती गौरी साहू',
  groomFatherHindi: 'श्री इन्द्र कुमार साहू',
  brideMotherHindi: 'श्रीमती श्यामवती साहू',
  brideFatherHindi: 'श्री गोविन्द प्रसाद साहू',
  ganeshInvocation: '॥ श्री गणेशाय नमः ॥',
  vakratundaLine1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
  vakratundaLine2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
  mangalLine1: 'मंगलं भगवान विष्णुः, मंगलं गरुडध्वजः ।',
  mangalLine2: 'मंगलं पुण्डरीकाक्षः, मंगलाय तनो हरिः ॥',
  titleHindi: 'शुभ विवाह • Shubh Vivah',
  titleHindiOnly: 'शुभ विवाह • सपरिवार स्नेह निमंत्रण',
  tagline: 'Two souls, two loving families, and four unforgettable days of sacred celebration.',
  taglineHindi: 'दो हृदयों का पावन संगम, पारिवारिक स्नेह और मांगलिक उत्सव के चार अविस्मरणीय दिन।',
  postWeddingTagline:
    'Happily Married! Thank you from the bottom of our hearts for your love, presence, and blessings.',
  postWeddingTaglineHindi:
    'सुखद वैवाहिक जीवन! आपके अपार स्नेह, गरिमामयी उपस्थिति और आशीर्वाद के लिए हृदय से धन्यवाद।',
  dateSpan: '26 to 29 January 2027',
  dateSpanHindi: '26 से 29 जनवरी 2027',
};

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
    labelHindi: 'तिलकोत्सव स्थल',
    title: 'Sahu Residence, Gayatri Nagar',
    titleHindi: 'साहू निवास, गायत्री नगर',
    address: 'Our House, House No. 114, Ward No. 10, Gayatri Nagar, Behind APSU University, Rewa (M.P.)',
    addressHindi: 'निज निवास, मकान क्र. 114, वार्ड क्र. 10, गायत्री नगर, ए.पी.एस.यू. विश्वविद्यालय के पीछे, रीवा (म.प्र.)',
    mapsUrl:
      'https://www.google.com/maps/place/Gayatri+Nagar,+Arun+Nagar,+Ajigarha,+Madhya+Pradesh+486003/@24.5634244,81.3301514,17z',
    functionsNote: 'Tilakotsav (26 Jan 2027 • 7:00 PM till your arrival)',
    functionsNoteHindi: 'तिलकोत्सव (26 जनवरी 2027 • सायं 7:00 बजे से आपके आगमन तक)',
  },
  vivah: {
    id: 'vivah-venue',
    label: 'Vivah Sthal',
    labelHindi: 'विवाह स्थल',
    title: 'Shradha Marriage Garden',
    titleHindi: 'श्रद्धा मैरिज गार्डन',
    address: 'Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)',
    addressHindi: 'श्रद्धा मैरिज गार्डन, बाईपास रोड, इटौरा, रीवा (म.प्र.)',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shradha%20Marriage%20Garden%20Bypass%20Road%20Itaura%20Rewa%20Madhya%20Pradesh',
    functionsNote: 'Barat (6:00 PM), Brahm Muhurat Phere & Bidai (28 to 29 Jan 2027)',
    functionsNoteHindi: 'बारात (सायं 6:00 बजे), ब्रह्म मुहूर्त फेरे एवं विदाई (28 से 29 जनवरी 2027)',
  },
};

export const WEDDING_FUNCTIONS = [
  {
    id: 'tilak',
    dayLabel: 'Day 01',
    dayLabelHindi: 'प्रथम दिवस',
    date: '26 January 2027',
    dateHindi: '26 जनवरी 2027',
    weekday: 'Tuesday',
    weekdayHindi: 'मंगलवार',
    timeSlot: '7:00 PM till your arrival',
    timeSlotHindi: 'सायं 7:00 बजे से आपके आगमन तक',
    title: 'Tilakotsav',
    titleHindi: 'तिलकोत्सव',
    subtitle: 'Sacred Tilak & Family Welcome',
    subtitleHindi: 'पावन तिलक एवं पारिवारिक स्वागत',
    venueName: 'House No. 114, Ward No. 10, Gayatri Nagar, Behind APSU University, Rewa (M.P.)',
    venueNameHindi: 'मकान क्र. 114, वार्ड क्र. 10, गायत्री नगर, ए.पी.एस.यू. विश्वविद्यालय के पीछे, रीवा (म.प्र.)',
    mapsUrl:
      'https://www.google.com/maps/place/Gayatri+Nagar,+Arun+Nagar,+Ajigarha,+Madhya+Pradesh+486003/@24.5634244,81.3301514,17z',
    accent: '#e04f3e',
    glow: 'rgba(224, 79, 62, 0.35)',
    description:
      'An auspicious evening marking the union of both families with Vedic Tilak blessings, traditional folk melodies, and a warm celebratory dinner beginning at 7:00 PM until your gracious arrival.',
    descriptionHindi:
      'वैदिक मंत्रोच्चार, चंदन-कुमकुम तिलक, दोनों परिवारों के आत्मीय स्नेह मिलन और पारंपरिक मंगल गीतों के साथ सायं 7:00 बजे से आपके आगमन तक मांगलिक उत्सव व प्रीतिभोज।',
    highlights: ['Vedic Tilak & Aarti', '7:00 PM Till Your Arrival', 'Family Milan & Dinner'],
    highlightsHindi: ['वैदिक तिलक एवं आरती', 'सायं 7:00 बजे से आपके आगमन तक', 'परिवार मिलन एवं प्रीतिभोज'],
  },
  {
    id: 'haldi-mehndi',
    dayLabel: 'Day 02',
    dayLabelHindi: 'द्वितीय दिवस',
    date: '27 January 2027',
    dateHindi: '27 जनवरी 2027',
    weekday: 'Wednesday',
    weekdayHindi: 'बुधवार',
    timeSlot: 'Day & Sunset Celebration',
    timeSlotHindi: 'प्रातः एवं संध्या उत्सव',
    title: 'Haldi & Mehndi',
    titleHindi: 'हल्दी एवं मेहंदी',
    subtitle: 'Turmeric Glow & Henna Hues',
    subtitleHindi: 'हल्दी की रस्म एवं मेहंदी की बहार',
    venueName: 'Rewa Celebration Courtyard',
    venueNameHindi: 'रीवा उत्सव प्रांगण',
    mapsUrl:
      'https://www.google.com/maps/place/Gayatri+Nagar,+Arun+Nagar,+Ajigarha,+Madhya+Pradesh+486003/@24.5634244,81.3301514,17z',
    accent: '#f5b727',
    glow: 'rgba(245, 183, 39, 0.35)',
    description:
      'Sun-kissed turmeric blessings bathed in marigold petals, followed by intricate bridal & guest mehndi artistry, dholki rhythms, and joyful laughter.',
    descriptionHindi:
      'गेंदे के फूलों की वर्षा के बीच पावन हल्दी की रस्म, सुनहरी शाम में सजी मेहंदी, ढोलक की थाप और मंगल गीतों से भरा आनंदमय दिन।',
    highlights: ['Phoolon Ki Haldi', 'Mehndi Courtyard', 'Dholki & Sangeet'],
    highlightsHindi: ['फूलों की हल्दी', 'स्नेह मेहंदी उत्सव', 'ढोलक एवं संगीत'],
  },
  {
    id: 'barat',
    dayLabel: 'Day 03',
    dayLabelHindi: 'तृतीय दिवस',
    date: '28 January 2027',
    dateHindi: '28 जनवरी 2027',
    weekday: 'Thursday',
    weekdayHindi: 'गुरुवार',
    timeSlot: 'Barat Prasthan Samay • 6:00 PM',
    timeSlotHindi: 'बारात प्रस्थान समय • सायं 6:00 बजे',
    title: 'Marriage Barat Prasthan',
    titleHindi: 'शुभ बारात प्रस्थान',
    subtitle: 'Grand Royal Procession',
    subtitleHindi: 'शाही बारात एवं द्वारपूजा',
    venueName: 'Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)',
    venueNameHindi: 'श्रद्धा मैरिज गार्डन, बाईपास रोड, इटौरा, रीवा (म.प्र.)',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shradha%20Marriage%20Garden%20Bypass%20Road%20Itaura%20Rewa%20Madhya%20Pradesh',
    accent: '#ff7b3b',
    glow: 'rgba(255, 123, 59, 0.36)',
    description:
      'The royal Baraat procession departs promptly at 6:00 PM with shimmering lights, joyous dhol-nagara, dancing friends and family, culminating in a grand Dwar Puja & Jaimala at Shradha Marriage Garden.',
    descriptionHindi:
      'अभिलाष साहू की भव्य बारात सायं 6:00 बजे बैंड-बाजे, आतिशबाज़ी और अपनों के नृत्य-उल्लास के साथ प्रस्थान कर श्रद्धा मैरिज गार्डन में द्वारपूजा व जयमाला में सम्मिलित होगी।',
    highlights: ['Barat Prasthan at 6:00 PM', 'Musical Procession', 'Dwar Puja & Jaimala'],
    highlightsHindi: ['सायं 6:00 बजे प्रस्थान', 'भव्य बारात शोभायात्रा', 'द्वारपूजा एवं जयमाला'],
  },
  {
    id: 'phere',
    dayLabel: 'Day 04 • Dawn',
    dayLabelHindi: 'चतुर्थ दिवस • भोर',
    date: '29 January 2027',
    dateHindi: '29 जनवरी 2027',
    weekday: 'Friday',
    weekdayHindi: 'शुक्रवार',
    timeSlot: 'Brahm Muhurat • Sacred Dawn',
    timeSlotHindi: 'ब्रह्म मुहूर्त • पावन वेला',
    title: 'Marriage Phere',
    titleHindi: 'शुभ विवाह फेरे',
    subtitle: 'Saptapadi Around the Sacred Fire',
    subtitleHindi: 'पावन अग्नि के समक्ष सप्तपदी',
    venueName: 'Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)',
    venueNameHindi: 'श्रद्धा मैरिज गार्डन, बाईपास रोड, इटौरा, रीवा (म.प्र.)',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shradha%20Marriage%20Garden%20Bypass%20Road%20Itaura%20Rewa%20Madhya%20Pradesh',
    accent: '#f0c75e',
    glow: 'rgba(240, 199, 94, 0.42)',
    description:
      'Under the serene pre-dawn sky of Brahm Muhurat, Abhilash Sahu & Saroj Sahu take seven sacred vows around the holy Agni amidst Vedic chants and elders’ blessings.',
    descriptionHindi:
      'ब्रह्म मुहूर्त की शांत, पवित्र वेला में वैदिक मंत्रों और गुरुजनों के आशीर्वाद के बीच अभिलाष साहू एवं सरोज साहू के पाणिग्रहण व सप्तपदी के सात पावन वचन।',
    highlights: ['Brahm Muhurat Lagna', 'Kanyadaan & Saptapadi', 'Sindoor & Mangalsutra'],
    highlightsHindi: ['पावन ब्रह्म मुहूर्त लग्न', 'कन्यादान एवं सप्तपदी', 'सिंदूरदान एवं मंगलसूत्र'],
  },
  {
    id: 'bidai',
    dayLabel: 'Day 04 • Morning',
    dayLabelHindi: 'चतुर्थ दिवस • प्रातः',
    date: '29 January 2027',
    dateHindi: '29 जनवरी 2027',
    weekday: 'Friday',
    weekdayHindi: 'शुक्रवार',
    timeSlot: 'Morning • Following Phere',
    timeSlotHindi: 'प्रातःकाल • फेरों के उपरांत',
    title: 'Bidai',
    titleHindi: 'विदाई एवं आशीर्वाद',
    subtitle: 'Heartfelt Farewell & New Beginning',
    subtitleHindi: 'नवजीवन का मंगल शुभारंभ',
    venueName: 'Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)',
    venueNameHindi: 'श्रद्धा मैरिज गार्डन, बाईपास रोड, इटौरा, रीवा (म.प्र.)',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shradha%20Marriage%20Garden%20Bypass%20Road%20Itaura%20Rewa%20Madhya%20Pradesh',
    accent: '#e88ca5',
    glow: 'rgba(232, 140, 165, 0.35)',
    description:
      'A tender farewell filled with warm hugs, showered petals, and heartfelt blessings as the newlyweds begin their lifelong journey together.',
    descriptionHindi:
      'बड़ों के स्नेहिल आशीर्वाद, अक्षत-पुष्प वर्षा और मंगल शुभकामनाओं के साथ नवदंपति के सुखद गृहस्थ जीवन की पावन शुरुआत।',
    highlights: ['Elders’ Blessings', 'Petal & Akshat Shower', 'Warm Farewell'],
    highlightsHindi: ['गुरुजनों का आशीर्वाद', 'पुष्प एवं अक्षत वर्षा', 'भावपूर्ण विदाई'],
  },
];

export const getPersuasionStages = (name, isMarried = false, lang = 'en') => {
  if (lang === 'hi') {
    return isMarried
      ? [
          {
            emoji: '🥺💛',
            title: `अरे ${name} जी... नवदंपति को आशीर्वाद तो दे दीजिए!`,
            message: `अभिलाष और सरोज का शुभ विवाह सम्पन्न हो चुका है! यदि आप कार्यक्रम में नहीं आ सके, तब भी ${name} जी आपका शुभाशीष हमारे लिए अनमोल है। 🙏✨`,
            yesLabel: 'शुभाशीर्वाद भेजें! ❤️',
            noLabel: 'नहीं 😔',
          },
          {
            emoji: '💐✨',
            title: `आपकी शुभकामनाएँ बहुत विशेष हैं, ${name} जी!`,
            message: `तिलकोत्सव से लेकर 29 जनवरी 2027 के ब्रह्म मुहूर्त फेरों तक आपका स्नेह सदैव याद रहेगा। कृपया अपना आशीर्वाद अवश्य दें! 💍🪷`,
            yesLabel: 'अभिलाष-सरोज को आशीर्वाद दें! 🥳',
            noLabel: 'नहीं 😢',
          },
          {
            emoji: '🙏❤️',
            title: `हृदय से एक स्नेहिल निवेदन, ${name} जी...`,
            message: `अभिलाष साहू एवं सरोज साहू सभी अपनों के प्रेम के लिए आभारी हैं। आइए, अपनी मंगल कामनाएँ साझा करें! ✨`,
            yesLabel: 'हाँ, ढेर सारा आशीर्वाद! 💍❤️',
            noLabel: 'नहीं',
          },
        ]
      : [
          {
            emoji: '🥺💔',
            title: `अरे ${name} जी... ऐसा मत कहिए!`,
            message: `आपके बिना अभिलाष और सरोज की बारात अधूरी रहेगी, ${name} जी! 28 जनवरी को शाम 6:00 बजे बारात में रौनक कैसे जमेगी? कृपया फिर सोचिए, आपको ज़रूर पधारना है! 💃🥁`,
            yesLabel: 'ठीक है, अवश्य आएँगे! 🎉',
            noLabel: 'अभी भी नहीं 😔',
          },
          {
            emoji: '🍮💛',
            title: `तिलकोत्सव और हल्दी-मेहंदी भी तो है, ${name} जी!`,
            message: `26 जनवरी को सायं 7 बजे से तिलकोत्सव, 27 जनवरी को हल्दी-मेहंदी और स्वादिष्ट मिठाइयाँ आपका इंतज़ार कर रही हैं! ना मत कहिए, ${name} जी! 🙏✨`,
            yesLabel: 'चलिए पक्का, आएँगे! 🥳',
            noLabel: 'आना कठिन है 😢',
          },
          {
            emoji: '🌸🪔',
            title: `दिल से एक आखिरी विनती, ${name} जी...`,
            message: `29 जनवरी को श्रद्धा मैरिज गार्डन में ब्रह्म मुहूर्त के पावन फेरों में आपकी उपस्थिति और आशीर्वाद दोनों परिवारों के लिए अमूल्य हैं। कृपया हाँ कह दीजिए! ❤️💍`,
            yesLabel: 'हाँ, अवश्य पधारेंगे! 💍❤️',
            noLabel: 'नहीं...',
          },
        ];
  }

  return isMarried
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
};

export const getDodgeMessages = (name, isMarried = false, lang = 'en') => {
  if (lang === 'hi') {
    return isMarried
      ? [
          `नवदंपति को आपके आशीर्वाद की प्रतीक्षा है, ${name} जी! 💛 शुभकामनाएँ भेजने के लिए हाँ दबाएँ! ✨`,
          `आपका स्नेह व आशीर्वाद सदैव स्वागतयोग्य है, ${name} जी! 🪷❤️`,
          `अब केवल मंगल कामनाएँ ही स्वीकार हैं, ${name} जी! 😄💍 कृपया हाँ चुनें!`,
        ]
      : [
          `अरे वाह ${name} जी! 😉 "नहीं" वाला बटन भी चाहता है कि आप उत्सव में पधारें! 🎉`,
          `बहुत तेज़ हैं आप, ${name} जी! 🏃💨 शाम 6:00 बजे की बारात में आपकी जगह पक्की है! 🥁❤️`,
          `निशाना चूक गया! 😄 लगता है भाग्य भी आपको श्रद्धा मैरिज गार्डन बुला रहा है, हाँ दबाएँ! 🪷✨`,
          `कोई बहाना नहीं चलेगा, ${name} जी! 💐 अभिलाष और सरोज आपका इंतज़ार कर रहे हैं!`,
          `26 से 29 जनवरी 2027 को रीवा में उत्सव का समय है, ${name} जी! 🎊 सुनहरा हाँ बटन दबाएँ! ❤️`,
        ];
  }

  return isMarried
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
};
