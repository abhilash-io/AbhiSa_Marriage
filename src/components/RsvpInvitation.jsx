import React, { useCallback, useEffect, useRef, useState } from 'react';
import { COUPLE, getDodgeMessages, getPersuasionStages } from '../data/weddingData';

const CELEBRATION_EMOJIS = ['🎉', '💍', '🪷', '🥂', '🥁', '💃', '🕺', '❤️', '✨', '🎊', '💐'];

export default function RsvpInvitation({ phase, lang = 'en' }) {
  const isMarried = phase === 'married';
  const isHi = lang === 'hi';

  const [guestName, setGuestName] = useState('');
  const [nameError, setNameError] = useState(false);
  const [started, setStarted] = useState(false);

  const [noCount, setNoCount] = useState(0);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [noPos, setNoPos] = useState(null);
  const [confetti, setConfetti] = useState([]);

  const arenaRef = useRef(null);
  const yesBtnRef = useRef(null);
  const noBtnRef = useRef(null);
  const nameInputRef = useRef(null);

  const cleanName = guestName.trim() || (isHi ? 'सम्माननीय अतिथि' : 'Dear Guest');
  const persuasionStages = getPersuasionStages(cleanName, isMarried, lang);
  const dodgeMessages = getDodgeMessages(cleanName, isMarried, lang);
  const isRunaway = noCount >= persuasionStages.length;

  const launchEmojiBurst = useCallback(() => {
    const pieces = Array.from({ length: 44 }, (_, idx) => ({
      id: `${Date.now()}-${idx}`,
      emoji: CELEBRATION_EMOJIS[idx % CELEBRATION_EMOJIS.length],
      left: Math.random() * 94 + 3,
      delay: Math.random() * 0.45,
      duration: 2.2 + Math.random() * 1.4,
      drift: (Math.random() - 0.5) * 140,
      scale: 0.9 + Math.random() * 0.8,
    }));
    setConfetti(pieces);
  }, []);

  const handleStartSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(false);
    setStarted(true);
  };

  const moveNoButton = useCallback(() => {
    const arena = arenaRef.current;
    const noBtn = noBtnRef.current;
    const yesBtn = yesBtnRef.current;
    if (!arena || !noBtn) return;

    const arenaRect = arena.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();
    const yesRect = yesBtn ? yesBtn.getBoundingClientRect() : null;

    const pad = 12;
    const nw = noRect.width || 110;
    const nh = noRect.height || 46;
    const arenaW = arenaRect.width;
    const arenaH = arenaRect.height;

    if (!yesRect) {
      const x = pad + Math.random() * Math.max(0, arenaW - nw - pad * 2);
      const y = pad + Math.random() * Math.max(0, arenaH - nh - pad * 2);
      setNoPos({ x, y });
      setDodgeCount((d) => d + 1);
      setShakeKey((k) => k + 1);
      return;
    }

    const yx = yesRect.left - arenaRect.left;
    const yy = yesRect.top - arenaRect.top;
    const yw = yesRect.width;
    const yh = yesRect.height;
    const gap = 18;

    const rawZones = [
      { minX: pad, maxX: arenaW - nw - pad, minY: pad, maxY: yy - gap - nh },
      { minX: pad, maxX: arenaW - nw - pad, minY: yy + yh + gap, maxY: arenaH - nh - pad },
      { minX: pad, maxX: yx - gap - nw, minY: pad, maxY: arenaH - nh - pad },
      { minX: yx + yw + gap, maxX: arenaW - nw - pad, minY: pad, maxY: arenaH - nh - pad },
    ];

    const validZones = rawZones.filter((z) => z.maxX >= z.minX && z.maxY >= z.minY);

    let bestX = pad;
    let bestY = pad;

    if (validZones.length > 0) {
      let bestDist = -1;
      for (let attempt = 0; attempt < 24; attempt++) {
        const zone = validZones[Math.floor(Math.random() * validZones.length)];
        const cx = zone.minX + Math.random() * (zone.maxX - zone.minX);
        const cy = zone.minY + Math.random() * (zone.maxY - zone.minY);
        const dist = noPos ? Math.hypot(cx - noPos.x, cy - noPos.y) : 999;
        if (dist > 85) {
          bestX = cx;
          bestY = cy;
          bestDist = dist;
          break;
        }
        if (dist > bestDist) {
          bestDist = dist;
          bestX = cx;
          bestY = cy;
        }
      }
    } else {
      bestX = yx + yw / 2 > arenaW / 2 ? pad : Math.max(pad, arenaW - nw - pad);
      bestY = yy + yh / 2 > arenaH / 2 ? pad : Math.max(pad, arenaH - nh - pad);
    }

    setNoPos({ x: bestX, y: bestY });
    setDodgeCount((d) => d + 1);
    setShakeKey((k) => k + 1);
  }, [noPos]);

  useEffect(() => {
    if (isRunaway && !noPos) {
      const timer = setTimeout(() => {
        moveNoButton();
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [isRunaway, noPos, moveNoButton]);

  const handleYes = () => {
    setAccepted(true);
    launchEmojiBurst();
  };

  const handleNoClick = (e) => {
    e.preventDefault();
    if (isRunaway) {
      moveNoButton();
      return;
    }
    setNoCount((c) => c + 1);
    setShakeKey((k) => k + 1);
  };

  const currentStage =
    noCount > 0 && noCount <= persuasionStages.length ? persuasionStages[noCount - 1] : null;

  const activeDodgeMsg = dodgeMessages[(dodgeCount > 0 ? dodgeCount - 1 : 0) % dodgeMessages.length];
  const isCompactScreen = typeof window !== 'undefined' && window.innerWidth < 560;
  const yesScale = Math.min(isCompactScreen ? 1.1 : 1.2, 1 + noCount * (isCompactScreen ? 0.035 : 0.06));

  const getActiveSticker = () => {
    if (accepted) {
      return isMarried
        ? './src/assets/stickers/ceremony-garland-thanks.png'
        : './src/assets/stickers/couple-celebrate.png';
    }
    if (!started) return './src/assets/stickers/couple-wave.png';
    if (isRunaway) {
      if (dodgeCount === 0) return './src/assets/stickers/couple-sad-3.png';
      return dodgeCount % 2 === 1
        ? './src/assets/stickers/couple-shocked.png'
        : './src/assets/stickers/couple-sad-3.png';
    }
    if (noCount === 1) return './src/assets/stickers/couple-sad-1.png';
    if (noCount === 2) return './src/assets/stickers/couple-sad-2.png';
    return './src/assets/stickers/couple-heart-hands.png';
  };

  const activeStickerSrc = getActiveSticker();

  return (
    <section id="rsvp" className="rsvp-section">
      <div className="section-header">
        <span className="section-eyebrow">
          {isMarried
            ? isHi
              ? `हार्दिक आभार • #${COUPLE.monogram}`
              : `Thank You • #${COUPLE.monogram}`
            : isHi
              ? `स्नेह आमंत्रण • #${COUPLE.monogram}`
              : `Save Our Dates • #${COUPLE.monogram}`}
        </span>
        <h2 className="section-title">
          {isMarried
            ? isHi
              ? 'अपना स्नेह व आशीर्वाद साझा करें'
              : 'Share Your Warm Blessings'
            : isHi
              ? 'हमारे शुभ उत्सव का हिस्सा बनें'
              : 'Be Part of Our Celebration'}
        </h2>
        <p className="section-subtitle">
          {isMarried
            ? isHi
              ? `${COUPLE.groomHindi} एवं ${COUPLE.brideHindi} के विवाह को अविस्मरणीय स्मृतियों व आशीर्वाद से भरने के लिए धन्यवाद।`
              : `Thank you for filling ${COUPLE.groom} & ${COUPLE.bride}’s wedding with unforgettable memories and blessings.`
            : isHi
              ? `${COUPLE.groomHindi} एवं ${COUPLE.brideHindi} के नवजीवन को आशीर्वाद देने हेतु अपने आगमन की सूचना दें।`
              : `Let ${COUPLE.groom} & ${COUPLE.bride} know you’re coming to bless their new beginning.`}
        </p>
      </div>

      <div className="rsvp-3d-shell">
        {confetti.length > 0 && (
          <div className="emoji-confetti-layer" aria-hidden="true">
            {confetti.map((item) => (
              <span
                key={item.id}
                className="emoji-confetti-piece"
                style={{
                  left: `${item.left}%`,
                  animationDelay: `${item.delay}s`,
                  animationDuration: `${item.duration}s`,
                  '--drift': `${item.drift}px`,
                  fontSize: `${item.scale * 1.65}rem`,
                }}
              >
                {item.emoji}
              </span>
            ))}
          </div>
        )}

        {!started ? (
          <div className="rsvp-card-inner">
            <div className="rsvp-sticker-stage">
              <img
                src={activeStickerSrc}
                alt={`${COUPLE.groom} and ${COUPLE.bride}`}
                className="rsvp-sticker-img"
              />
            </div>

            <h3 className="rsvp-question">
              {isHi ? 'क्या हम आपका शुभ नाम जान सकते हैं?' : 'May we know your good name?'}
            </h3>
            <p className="rsvp-subquestion">
              {isMarried
                ? isHi
                  ? `${COUPLE.groomHindi} एवं ${COUPLE.brideHindi} की ओर से स्नेहभरा आभार पत्र पाने के लिए अपना नाम लिखें और तीर (→) दबाएँ।`
                  : `Enter your name below and tap the arrow to receive a thank-you keepsake from ${COUPLE.groom} & ${COUPLE.bride}.`
                : isHi
                  ? `${COUPLE.groomHindi} एवं ${COUPLE.brideHindi} के विवाह आमंत्रण पर अपनी उपस्थिति की पुष्टि करने के लिए अपना नाम लिखें और तीर (→) दबाएँ।`
                  : `Enter your name below and tap the arrow to respond to ${COUPLE.groom} & ${COUPLE.bride}’s wedding invitation.`}
            </p>

            <form className="name-start-form" onSubmit={handleStartSubmit} noValidate>
              <div className={`name-input-pill ${nameError ? 'has-error' : ''}`}>
                <input
                  ref={nameInputRef}
                  type="text"
                  maxLength={40}
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                  placeholder={isHi ? 'अपना शुभ नाम लिखें...' : 'Enter your name...'}
                  aria-label={isHi ? 'अपना शुभ नाम लिखें' : 'Enter your name'}
                  className="name-start-input"
                />
                <button
                  type="submit"
                  className="name-arrow-btn"
                  aria-label={isHi ? 'आगे बढ़ें' : 'Continue with your name'}
                  title={isHi ? 'आगे बढ़ें' : 'Continue'}
                >
                  <svg viewBox="0 0 24 24" className="arrow-svg" fill="none" aria-hidden="true">
                    <path
                      d="M5 12H19M13 6L19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              {nameError && (
                <p className="name-error-hint">
                  {isHi ? 'कृपया पहले अपना नाम लिखें, फिर → दबाएँ' : 'Please enter your name first, then tap →'}
                </p>
              )}
            </form>
          </div>
        ) : !accepted ? (
          <div className="rsvp-card-inner">
            <div className="rsvp-sticker-stage" key={shakeKey}>
              <img
                src={activeStickerSrc}
                alt={`${COUPLE.groom} and ${COUPLE.bride}`}
                className="rsvp-sticker-img"
              />
            </div>

            <h3 className="rsvp-question">
              {isMarried
                ? isHi
                  ? `${cleanName} जी, क्या आप अभिलाष एवं सरोज के विवाह में सम्मिलित हुए या आशीर्वाद भेजा?`
                  : `${cleanName}, did you join or bless Abhilash & Saroj’s wedding?`
                : isHi
                  ? `${cleanName} जी, क्या आप विवाह समारोह में पधारने की कृपा करेंगे?`
                  : `${cleanName}, are you able to come to the marriage?`}
            </h3>
            <p className="rsvp-subquestion">
              {isMarried
                ? isHi
                  ? '29 जनवरी 2027 को हमारे मांगलिक उत्सव सुखपूर्वक सम्पन्न हुए। आपकी उपस्थिति और शुभकामनाएँ दोनों परिवारों के लिए अमूल्य हैं।'
                  : 'Our celebrations concluded joyfully on 29 January 2027. Your presence and good wishes mean the world to our families.'
                : isHi
                  ? 'तिलकोत्सव (26 जन., सायं 7:00 बजे), हल्दी एवं मेहंदी (27 जन.), बारात प्रस्थान (28 जन., सायं 6:00 बजे) तथा ब्रह्म मुहूर्त के पावन फेरे व विदाई (29 जनवरी 2027) में आपका हृदय से स्वागत है।'
                  : 'We would be honoured to welcome you across Tilakotsav (26 Jan, 7:00 PM), Haldi & Mehndi (27 Jan), Barat Prasthan (28 Jan, 6:00 PM), and Brahm Muhurat Phere & Bidai (29 Jan 2027).'}
            </p>

            {(currentStage || isRunaway) && (
              <div className="persuasion-banner" key={`msg-${shakeKey}`}>
                <strong className="persuasion-title">
                  {isRunaway
                    ? isMarried
                      ? isHi
                        ? `अब केवल आशीर्वाद ही स्वीकार है, ${cleanName} जी! 😄💍`
                        : `Only blessings accepted now, ${cleanName}! 😄💍`
                      : isHi
                        ? `अब केवल "हाँ" ही स्वीकार है, ${cleanName} जी! 😄💍`
                        : `Only "Yes" works now, ${cleanName}! 😄💍`
                    : currentStage.title}
                </strong>
                <p className="persuasion-text">{isRunaway ? activeDodgeMsg : currentStage.message}</p>
              </div>
            )}

            <div ref={arenaRef} className={`rsvp-arena ${isRunaway ? 'runaway-active' : ''}`}>
              <button
                ref={yesBtnRef}
                type="button"
                className="rsvp-btn-yes"
                onClick={handleYes}
                style={{
                  transform: `scale(${yesScale})`,
                }}
              >
                {isRunaway
                  ? isMarried
                    ? isHi
                      ? 'हाँ, शुभाशीष भेज रहे हैं! ❤️✨'
                      : 'Yes, Sending Blessings! ❤️✨'
                    : isHi
                      ? 'हाँ, अवश्य पधारेंगे! 🎉❤️'
                      : 'Yes, I am coming! 🎉❤️'
                  : currentStage
                    ? currentStage.yesLabel
                    : isMarried
                      ? isHi
                        ? 'हाँ, शुभाशीष भेज रहे हैं! 🙏❤️'
                        : 'Yes, Sending My Blessings! 🙏❤️'
                      : isHi
                        ? 'हाँ, अवश्य पधारेंगे! 🎉'
                        : "Yes, I'll be there! 🎉"}
              </button>

              <button
                ref={noBtnRef}
                type="button"
                className={`rsvp-btn-no ${isRunaway ? 'is-runaway' : ''}`}
                onClick={handleNoClick}
                onMouseEnter={isRunaway ? moveNoButton : undefined}
                onPointerDown={
                  isRunaway
                    ? (e) => {
                        e.preventDefault();
                        moveNoButton();
                      }
                    : undefined
                }
                onFocus={isRunaway ? moveNoButton : undefined}
                style={
                  isRunaway && noPos
                    ? {
                        position: 'absolute',
                        left: `${noPos.x}px`,
                        top: `${noPos.y}px`,
                      }
                    : undefined
                }
              >
                {isRunaway
                  ? isHi
                    ? 'नहीं 😔'
                    : 'No 😔'
                  : currentStage
                    ? currentStage.noLabel
                    : isHi
                      ? 'क्षमा करें, आना संभव नहीं 😔'
                      : "No, I can't 😔"}
              </button>
            </div>
          </div>
        ) : (
          <div className="rsvp-success-view">
            <div className="rsvp-sticker-stage is-celebrating">
              <img
                src={activeStickerSrc}
                alt={`${COUPLE.groom} and ${COUPLE.bride} celebrating`}
                className="rsvp-sticker-img"
              />
            </div>
            <div className="success-emoji-ribbon" aria-hidden="true">
              🎉 💍 🪷 🥂 🥁 💃 🕺 ❤️ ✨ 🎊
            </div>

            <h3 className="success-heading">
              {isMarried
                ? isHi
                  ? `🙏 हृदय से धन्यवाद, ${cleanName} जी! ❤️`
                  : `🙏 Thank You So Much, ${cleanName}! ❤️`
                : isHi
                  ? `🥳 आपका हार्दिक स्वागत है, ${cleanName} जी! 🎉`
                  : `🥳 Welcome, ${cleanName}! 🎉`}
            </h3>

            <p className="success-message">
              {isMarried ? (
                isHi ? (
                  <>
                    <strong>{cleanName}</strong> जी, <strong>{COUPLE.groomHindi}</strong> एवं{' '}
                    <strong>{COUPLE.brideHindi}</strong> के नवजीवन को अपने स्नेह, आशीर्वाद और मंगल कामनाओं से सजाने
                    के लिए हृदय से आभार! 🌸💍✨ 26 से 29 जनवरी 2027 का यह पावन उत्सव सदैव स्मरणीय रहेगा! 🙏❤️
                  </>
                ) : (
                  <>
                    Thank you wholeheartedly, <strong>{cleanName}</strong>, for your warm love, blessings, and wishes
                    as <strong>{COUPLE.groom}</strong> &amp; <strong>{COUPLE.bride}</strong> embark on their happily
                    married life! 🌸💍✨ Your kindness made 26 to 29 January 2027 truly unforgettable! 🙏❤️
                  </>
                )
              ) : isHi ? (
                <>
                  आपके साथ यह उत्सव मनाने के लिए हम अत्यंत उत्साहित हैं! 🌸🪔 <strong>तिलकोत्सव</strong> (26 जन.,
                  सायं 7:00 बजे, गायत्री नगर), <strong>हल्दी एवं मेहंदी</strong> (27 जन.),{' '}
                  <strong>बारात प्रस्थान</strong> (28 जन., सायं 6:00 बजे), और{' '}
                  <strong>ब्रह्म मुहूर्त फेरे व विदाई</strong> (29 जनवरी 2027) के लिए{' '}
                  <strong>श्रद्धा मैरिज गार्डन, रीवा</strong> में सपरिवार पधारें! 🥂❤️✨
                </>
              ) : (
                <>
                  We are truly delighted to celebrate with you! 🌸🪔 Get ready for four unforgettable days:{' '}
                  <strong>Tilakotsav</strong> (26 Jan, 7:00 PM at Gayatri Nagar),{' '}
                  <strong>Haldi &amp; Mehndi</strong> (27 Jan), <strong>Barat Prasthan</strong> (28 Jan, 6:00 PM),
                  and <strong>Brahm Muhurat Phere &amp; Bidai</strong> (29 Jan 2027) at{' '}
                  <strong>Shradha Marriage Garden, Rewa</strong>! 🥂❤️✨
                </>
              )}
            </p>

            <div className="vip-pass-3d">
              <div className="vip-pass-top">
                <span>
                  {isMarried
                    ? isHi
                      ? `🪷 #${COUPLE.monogram} हार्दिक आभार पत्र`
                      : `🪷 #${COUPLE.monogram} GRATITUDE KEEPSAKE`
                    : isHi
                      ? `🪷 #${COUPLE.monogram} स्नेह आमंत्रण पत्र`
                      : `🪷 #${COUPLE.monogram} WEDDING INVITATION`}
                </span>
                <span>
                  {isMarried
                    ? isHi
                      ? 'शुभ परिणय सम्पन्न ❤️'
                      : 'HAPPILY MARRIED ❤️'
                    : isHi
                      ? 'सपरिवार स्वागत ❤️'
                      : 'WELCOMED WITH JOY ❤️'}
                </span>
              </div>
              <div className="vip-pass-body">
                <p className="vip-guest-name">
                  {isHi ? `${cleanName} जी सपरिवार 🎉` : `${cleanName} & Family 🎉`}
                </p>
                <p className="vip-couple-line">
                  {isMarried
                    ? isHi
                      ? `सादर आभार • ${COUPLE.groomHindi} ❤️ ${COUPLE.brideHindi}`
                      : `With Gratitude • ${COUPLE.groom} ❤️ ${COUPLE.bride}`
                    : isHi
                      ? `सम्माननीय अतिथि • ${COUPLE.groomHindi} संग ${COUPLE.brideHindi}`
                      : `Honoured Guest • ${COUPLE.groom} weds ${COUPLE.bride}`}
                </p>
                <div className="vip-badges-row">
                  <span>{isHi ? '🪔 26 जन. • तिलकोत्सव (सायं 7:00)' : '🪔 26 Jan • Tilakotsav (7:00 PM)'}</span>
                  <span>{isHi ? '🌿 27 जन. • हल्दी व मेहंदी' : '🌿 27 Jan • Haldi & Mehndi'}</span>
                  <span>{isHi ? '🐎 28 जन. • बारात (सायं 6:00)' : '🐎 28 Jan • Barat (6:00 PM)'}</span>
                  <span>{isHi ? '🔥 29 जन. • ब्रह्म मुहूर्त फेरे व विदाई' : '🔥 29 Jan • Brahm Muhurat Phere & Bidai'}</span>
                </div>
              </div>
            </div>

            <div className="success-actions">
              <button type="button" className="btn-royal-primary" onClick={launchEmojiBurst}>
                {isHi ? 'और अधिक शुभाशीष व इमोजी बरसाएँ! 🎊✨' : 'Shower More Blessings & Emojis! 🎊✨'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
