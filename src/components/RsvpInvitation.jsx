import React, { useCallback, useEffect, useRef, useState } from 'react';
import { COUPLE, getDodgeMessages, getPersuasionStages } from '../data/weddingData';

const CELEBRATION_EMOJIS = ['🎉', '💍', '🪷', '🥂', '🥁', '💃', '🕺', '❤️', '✨', '🎊', '💐'];

export default function RsvpInvitation({ phase }) {
  const isMarried = phase === 'married';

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

  const cleanName = guestName.trim() || 'Dear Guest';
  const persuasionStages = getPersuasionStages(cleanName, isMarried);
  const dodgeMessages = getDodgeMessages(cleanName, isMarried);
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

    // Relative bounds of the Yes button inside the arena (includes CSS scale transform)
    const yx = yesRect.left - arenaRect.left;
    const yy = yesRect.top - arenaRect.top;
    const yw = yesRect.width;
    const yh = yesRect.height;
    const gap = 18;

    // Build strictly non-overlapping safe rectangles around the Yes button
    const rawZones = [
      // Above Yes
      { minX: pad, maxX: arenaW - nw - pad, minY: pad, maxY: yy - gap - nh },
      // Below Yes
      { minX: pad, maxX: arenaW - nw - pad, minY: yy + yh + gap, maxY: arenaH - nh - pad },
      // Left of Yes
      { minX: pad, maxX: yx - gap - nw, minY: pad, maxY: arenaH - nh - pad },
      // Right of Yes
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
      // Fallback: place at farthest corner from Yes center
      bestX = yx + yw / 2 > arenaW / 2 ? pad : Math.max(pad, arenaW - nw - pad);
      bestY = yy + yh / 2 > arenaH / 2 ? pad : Math.max(pad, arenaH - nh - pad);
    }

    setNoPos({ x: bestX, y: bestY });
    setDodgeCount((d) => d + 1);
    setShakeKey((k) => k + 1);
  }, [noPos]);

  useEffect(() => {
    if (isRunaway && !noPos) {
      // Wait for Yes scale transition & arena height expansion before calculating safe bounds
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

  return (
    <section id="rsvp" className="rsvp-section">
      <div className="section-header">
        <span className="section-eyebrow">
          {isMarried ? `Thank You • #${COUPLE.monogram}` : `Save Our Dates • #${COUPLE.monogram}`}
        </span>
        <h2 className="section-title">
          {isMarried ? 'Share Your Warm Blessings' : 'Be Part of Our Celebration'}
        </h2>
        <p className="section-subtitle">
          {isMarried
            ? `Thank you for filling ${COUPLE.groom} & ${COUPLE.bride}’s wedding with unforgettable memories and blessings.`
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
            <div className="rsvp-mood-orb">
              <span>{isMarried ? '💐✨' : '💌✨'}</span>
            </div>

            <h3 className="rsvp-question">May we know your good name?</h3>
            <p className="rsvp-subquestion">
              {isMarried
                ? `Enter your name below and tap the arrow to receive a thank-you keepsake from ${COUPLE.groom} & ${COUPLE.bride}.`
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
                  placeholder="Enter your name..."
                  aria-label="Enter your name"
                  className="name-start-input"
                />
                <button
                  type="submit"
                  className="name-arrow-btn"
                  aria-label="Continue with your name"
                  title="Continue"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
              {nameError && (
                <p className="name-error-hint">Please enter your name first, then tap →</p>
              )}
            </form>
          </div>
        ) : !accepted ? (
          <div className="rsvp-card-inner">
            <div className="rsvp-mood-orb" key={shakeKey}>
              <span>{isRunaway ? '😜🪷✨' : currentStage ? currentStage.emoji : isMarried ? '🙏💍✨' : '💍🪔✨'}</span>
            </div>

            <h3 className="rsvp-question">
              {isMarried
                ? `${cleanName}, did you join or bless Abhilash & Saroj’s wedding?`
                : `${cleanName}, are you able to come to the marriage?`}
            </h3>
            <p className="rsvp-subquestion">
              {isMarried
                ? 'Our celebrations concluded joyfully on 29 January 2027. Your presence and good wishes mean the world to our families.'
                : 'We would be honoured to welcome you across Tilakotsav (26 Jan, 7:00 PM), Haldi & Mehndi (27 Jan), Barat Prasthan (28 Jan, 6:00 PM), and Brahm Muhurat Phere & Bidai (29 Jan 2027).'}
            </p>

            {(currentStage || isRunaway) && (
              <div className="persuasion-banner" key={`msg-${shakeKey}`}>
                <strong className="persuasion-title">
                  {isRunaway
                    ? isMarried
                      ? `Only blessings accepted now, ${cleanName}! 😄💍`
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
                    ? 'Yes, Sending Blessings! ❤️✨'
                    : 'Yes, I am coming! 🎉❤️'
                  : currentStage
                    ? currentStage.yesLabel
                    : isMarried
                      ? 'Yes, Sending My Blessings! 🙏❤️'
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
                {isRunaway ? 'No 😔' : currentStage ? currentStage.noLabel : "No, I can't 😔"}
              </button>
            </div>
          </div>
        ) : (
          <div className="rsvp-success-view">
            <div className="success-emoji-ribbon" aria-hidden="true">
              🎉 💍 🪷 🥂 🥁 💃 🕺 ❤️ ✨ 🎊
            </div>

            <h3 className="success-heading">
              {isMarried ? `🙏 Thank You So Much, ${cleanName}! ❤️` : `🥳 Welcome, ${cleanName}! 🎉`}
            </h3>

            <p className="success-message">
              {isMarried ? (
                <>
                  Thank you wholeheartedly, <strong>{cleanName}</strong>, for your warm love, blessings, and wishes as{' '}
                  <strong>{COUPLE.groom}</strong> &amp; <strong>{COUPLE.bride}</strong> embark on their happily
                  married life! 🌸💍✨ Your kindness made 26 to 29 January 2027 truly unforgettable! 🙏❤️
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
                <span>{isMarried ? `🪷 #${COUPLE.monogram} GRATITUDE KEEPSAKE` : `🪷 #${COUPLE.monogram} WEDDING INVITATION`}</span>
                <span>{isMarried ? 'HAPPILY MARRIED ❤️' : 'WELCOMED WITH JOY ❤️'}</span>
              </div>
              <div className="vip-pass-body">
                <p className="vip-guest-name">{cleanName} &amp; Family 🎉</p>
                <p className="vip-couple-line">
                  {isMarried
                    ? `With Gratitude • ${COUPLE.groom} ❤️ ${COUPLE.bride}`
                    : `Honoured Guest • ${COUPLE.groom} weds ${COUPLE.bride}`}
                </p>
                <div className="vip-badges-row">
                  <span>🪔 26 Jan • Tilakotsav (7:00 PM)</span>
                  <span>🌿 27 Jan • Haldi &amp; Mehndi</span>
                  <span>🐎 28 Jan • Barat (6:00 PM)</span>
                  <span>🔥 29 Jan • Brahm Muhurat Phere &amp; Bidai</span>
                </div>
              </div>
            </div>

            <div className="success-actions">
              <button type="button" className="btn-royal-primary" onClick={launchEmojiBurst}>
                Shower More Blessings &amp; Emojis! 🎊✨
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
