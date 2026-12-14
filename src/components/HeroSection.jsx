import React, { useEffect, useState } from 'react';
import { COUPLE, WEDDING_END_MS, WEDDING_START_MS, getEffectiveNow } from '../data/weddingData';
import { FloralCorner, MandalaCrest } from './WeddingIcons';

function getTimeDiff(targetMs, nowMs) {
  const diff = Math.max(0, targetMs - nowMs);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function HeroSection({ scrollY, phase, lang = 'en' }) {
  const [nowMs, setNowMs] = useState(getEffectiveNow);
  const isHi = lang === 'hi';

  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(getEffectiveNow());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const isMarried = phase === 'married';
  const isOngoing = phase === 'ongoing';

  const targetMs = isOngoing ? WEDDING_END_MS : WEDDING_START_MS;
  const countdown = getTimeDiff(targetMs, nowMs);
  const marriedDays = Math.max(1, Math.floor((nowMs - WEDDING_END_MS) / (1000 * 60 * 60 * 24)) + 1);

  const heroProgress = Math.min(1, scrollY / 700);
  const rotateX = heroProgress * 14;
  const translateZ = -heroProgress * 130;
  const opacity = Math.max(0.18, 1 - heroProgress * 0.85);
  const splitOffset = heroProgress * 64;

  const units = isHi
    ? [
        { label: 'दिन', value: String(countdown.days).padStart(2, '0') },
        { label: 'घंटे', value: String(countdown.hours).padStart(2, '0') },
        { label: 'मिनट', value: String(countdown.minutes).padStart(2, '0') },
        { label: 'सेकंड', value: String(countdown.seconds).padStart(2, '0') },
      ]
    : [
        { label: 'Days', value: String(countdown.days).padStart(2, '0') },
        { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
        { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
        { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
      ];

  return (
    <section id="hero" className="hero-section">
      <div
        className="hero-3d-stage"
        style={{
          transform: `perspective(1200px) rotateX(${rotateX}deg) translateZ(${translateZ}px)`,
          opacity,
        }}
      >
        <div className="hero-arch-card">
          <FloralCorner className="corner-ornament corner-tl" />
          <FloralCorner className="corner-ornament corner-tr" />
          <FloralCorner className="corner-ornament corner-bl" />
          <FloralCorner className="corner-ornament corner-br" />

          <div
            className="hero-side-crest hero-side-left"
            style={{ transform: `translate3d(-${splitOffset}px, 0, 20px) rotate(-${heroProgress * 18}deg)` }}
          >
            <MandalaCrest className="w-28 h-28" />
          </div>
          <div
            className="hero-side-crest hero-side-right"
            style={{ transform: `translate3d(${splitOffset}px, 0, 20px) rotate(${heroProgress * 18}deg)` }}
          >
            <MandalaCrest className="w-28 h-28" />
          </div>

          <img
            src="./src/assets/stickers/celestial-diya.png"
            alt=""
            aria-hidden="true"
            className="hero-corner-sticker hero-sticker-left"
          />
          <img
            src="./src/assets/stickers/celestial-kalash.png"
            alt=""
            aria-hidden="true"
            className="hero-corner-sticker hero-sticker-right"
          />

          <p className="hero-sanskrit">{COUPLE.ganeshInvocation}</p>

          <blockquote className="hero-shloka">
            <span>{COUPLE.vakratundaLine1}</span>
            <span>{COUPLE.vakratundaLine2}</span>
          </blockquote>

          <span className="hero-kicker">
            #{COUPLE.monogram} •{' '}
            {isMarried
              ? isHi
                ? 'सुखद वैवाहिक जीवन • शुभाशीष हेतु धन्यवाद'
                : 'Happily Married • Thank You for Your Blessings'
              : isHi
                ? COUPLE.titleHindiOnly
                : COUPLE.titleHindi}
          </span>

          <h1 className="hero-couple-title">
            <span className="couple-name">{isHi ? COUPLE.groomHindi : COUPLE.groom}</span>
            <span className="couple-parents-line">{isHi ? COUPLE.groomParentsHindi : COUPLE.groomParents}</span>
            <span className="couple-weds-badge">
              <span className="weds-line" />
              <span className={isHi ? 'weds-hindi-label' : 'weds-script'}>
                {isMarried ? (isHi ? 'परिणय सम्पन्न' : 'married') : isHi ? 'संग' : 'weds'}
              </span>
              <span className="weds-line" />
            </span>
            <span className="couple-name">{isHi ? COUPLE.brideHindi : COUPLE.bride}</span>
            <span className="couple-parents-line">{isHi ? COUPLE.brideParentsHindi : COUPLE.brideParents}</span>
          </h1>

          <p className="hero-tagline">
            {isMarried
              ? isHi
                ? COUPLE.postWeddingTaglineHindi
                : COUPLE.postWeddingTagline
              : isHi
                ? COUPLE.taglineHindi
                : COUPLE.tagline}
          </p>

          <div className="hero-date-pill">
            {isHi ? (
              <>
                <span>🪔 तिलकोत्सव • 26 जन. (सायं 7:00 बजे)</span>
                <span className="dot-sep">•</span>
                <span>🌿 हल्दी एवं मेहंदी • 27 जन.</span>
                <span className="dot-sep">•</span>
                <span>🐎 बारात प्रस्थान • 28 जन. (सायं 6:00 बजे)</span>
                <span className="dot-sep">•</span>
                <span>🔥 ब्रह्म मुहूर्त फेरे व विदाई • 29 जनवरी 2027</span>
              </>
            ) : (
              <>
                <span>🪔 Tilakotsav • 26 Jan (7:00 PM)</span>
                <span className="dot-sep">•</span>
                <span>🌿 Haldi &amp; Mehndi • 27 Jan</span>
                <span className="dot-sep">•</span>
                <span>🐎 Barat Prasthan • 28 Jan (6:00 PM)</span>
                <span className="dot-sep">•</span>
                <span>🔥 Brahm Muhurat Phere &amp; Bidai • 29 Jan 2027</span>
              </>
            )}
          </div>

          {isMarried ? (
            <div className="married-status-banner" role="status">
              <div className="married-status-badge">
                {isHi ? '💍 शुभ परिणय सम्पन्न • 29 जनवरी 2027 ✨' : '💍 Happily Married • 29 January 2027 ✨'}
              </div>
              <p className="married-status-sub">
                {isHi
                  ? `सुखद दाम्पत्य जीवन का ${marriedDays}वाँ दिवस! नवजीवन को आशीर्वाद देने के लिए हृदय से धन्यवाद! 🙏❤️`
                  : `Day ${marriedDays} of blissful togetherness! Thank you for blessing our new beginning! 🙏❤️`}
              </p>
            </div>
          ) : (
            <>
              {isOngoing && (
                <p className="ongoing-banner">
                  {isHi ? '🪔 शुभ विवाह के मांगलिक उत्सव चल रहे हैं! ✨' : '🪔 Sacred Wedding Celebrations Are Happening Now! ✨'}
                </p>
              )}
              <div className="countdown-grid" aria-label={isHi ? 'शुभ विवाह शेष समय' : 'Countdown to Wedding Celebration'}>
                {units.map((u, idx) => (
                  <div
                    key={u.label}
                    className="countdown-3d-tile"
                    style={{
                      transform: `translateZ(${(4 - idx) * 8}px)`,
                    }}
                  >
                    <span className="countdown-num">{u.value}</span>
                    <span className="countdown-label">{u.label}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="scroll-cue" style={{ opacity: Math.max(0, 1 - heroProgress * 3) }}>
        <span>
          {isMarried
            ? isHi
              ? 'विवाह की मधुर स्मृतियाँ देखने हेतु नीचे स्क्रॉल करें'
              : 'Scroll down to relive our wedding memories'
            : isHi
              ? 'समारोह देखने हेतु नीचे स्क्रॉल करें'
              : 'Scroll down to explore the celebrations'}
        </span>
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
      </div>
    </section>
  );
}
