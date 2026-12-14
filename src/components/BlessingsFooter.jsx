import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { COUPLE } from '../data/weddingData';

function BlessingHandSvg({ side }) {
  return (
    <svg
      viewBox="0 0 140 90"
      className={`blessing-hand-svg ${side === 'right' ? 'is-mirrored' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Wrist & golden bangles */}
      <path d="M4 34 L36 32 L36 62 L4 64 Z" fill="#c98b63" />
      <rect x="24" y="29" width="6" height="36" rx="3" fill="#d4af37" stroke="#6b3e11" strokeWidth="1.2" />
      <rect x="31" y="29" width="5" height="36" rx="2.5" fill="#d9381e" stroke="#6b3e11" strokeWidth="1.1" />
      <rect x="37" y="29" width="5" height="36" rx="2.5" fill="#f6e27a" stroke="#6b3e11" strokeWidth="1.1" />
      {/* Open palm & gentle fingers releasing petals */}
      <path
        d="M42 32 C56 26, 72 24, 92 26 C106 27, 118 32, 122 37 C124 41, 114 43, 102 41 C114 44, 126 49, 124 54 C122 58, 109 57, 98 54 C108 58, 116 63, 113 67 C110 71, 96 67, 86 63 C72 64, 56 64, 42 62 Z"
        fill="#d89b72"
        stroke="#7a4424"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Subtle mehndi floral motif on back of hand */}
      <circle cx="64" cy="46" r="6" stroke="#8b1e24" strokeWidth="1.2" fill="none" opacity="0.7" />
      <circle cx="64" cy="46" r="2" fill="#8b1e24" opacity="0.75" />
    </svg>
  );
}

function PetalGraphic({ kind }) {
  if (kind === 'marigold') {
    return (
      <svg viewBox="0 0 32 32" className="petal-svg" aria-hidden="true">
        <path
          d="M16 3 C21 6, 28 10, 27 16 C28 22, 22 28, 16 29 C10 28, 4 22, 5 16 C4 10, 11 6, 16 3 Z"
          fill="url(#blessingMarigoldGrad)"
          stroke="#b85408"
          strokeWidth="0.9"
        />
      </svg>
    );
  }
  if (kind === 'jasmine') {
    return (
      <svg viewBox="0 0 28 28" className="petal-svg" aria-hidden="true">
        <path
          d="M14 2 C19 9, 21 17, 14 25 C7 17, 9 9, 14 2 Z"
          fill="#fff9ec"
          stroke="#e3cfa0"
          strokeWidth="0.9"
        />
      </svg>
    );
  }
  // Crimson / Rose petal
  return (
    <svg viewBox="0 0 30 30" className="petal-svg" aria-hidden="true">
      <path
        d="M15 3 C23 5, 27 14, 22 22 C18 27, 10 27, 7 21 C3 14, 7 5, 15 3 Z"
        fill="url(#blessingRoseGrad)"
        stroke="#7a1120"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export default function BlessingsFooter({ phase, lang = 'en' }) {
  const isMarried = phase === 'married';
  const isHi = lang === 'hi';

  const [showerWave, setShowerWave] = useState(null);
  const [blessedNote, setBlessedNote] = useState(false);
  const clearTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
    };
  }, []);

  const sendBlessing = () => {
    setBlessedNote(true);
    if (clearTimerRef.current) clearTimeout(clearTimerRef.current);

    const kinds = ['rose', 'marigold', 'rose', 'jasmine', 'marigold'];
    const petals = Array.from({ length: 44 }, (_, idx) => {
      const fromLeft = idx % 2 === 0;
      const startX = fromLeft ? 7 + Math.random() * 14 : 79 + Math.random() * 14;
      const driftVw = fromLeft ? 10 + Math.random() * 34 : -(10 + Math.random() * 34);
      const swayVw = (Math.random() - 0.5) * 10;
      return {
        id: `${Date.now()}-${idx}`,
        kind: kinds[idx % kinds.length],
        startX,
        startY: 11 + Math.random() * 9,
        driftX: `${driftVw.toFixed(1)}vw`,
        swayX: `${swayVw.toFixed(1)}vw`,
        delay: 0.12 + Math.random() * 0.65,
        duration: 2.2 + Math.random() * 1.2,
        scale: 0.78 + Math.random() * 0.56,
        rotEnd: (Math.random() > 0.5 ? 1 : -1) * (220 + Math.random() * 260),
      };
    });

    setShowerWave({ key: Date.now(), petals });
    clearTimerRef.current = setTimeout(() => {
      setShowerWave(null);
    }, 4200);
  };

  const overlayNode =
    showerWave && typeof document !== 'undefined'
      ? createPortal(
          <div key={showerWave.key} className="blessing-shower-overlay" aria-hidden="true">
            <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
              <defs>
                <radialGradient id="blessingMarigoldGrad" cx="45%" cy="40%">
                  <stop offset="0%" stopColor="#ffd34e" />
                  <stop offset="65%" stopColor="#f58a1f" />
                  <stop offset="100%" stopColor="#d95b0d" />
                </radialGradient>
                <linearGradient id="blessingRoseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff6b81" />
                  <stop offset="55%" stopColor="#d92638" />
                  <stop offset="100%" stopColor="#8c0f22" />
                </linearGradient>
              </defs>
            </svg>
            <div className="blessing-hand blessing-hand-left">
              <BlessingHandSvg side="left" />
            </div>
            <div className="blessing-hand blessing-hand-right">
              <BlessingHandSvg side="right" />
            </div>

            {showerWave.petals.map((p) => (
              <span
                key={p.id}
                className="real-petal-drop"
                style={{
                  left: `${p.startX}%`,
                  top: `${p.startY}%`,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.duration}s`,
                  '--drift-x': p.driftX,
                  '--sway-x': p.swayX,
                  '--rot-end': `${p.rotEnd}deg`,
                  '--petal-scale': p.scale,
                }}
              >
                <PetalGraphic kind={p.kind} />
              </span>
            ))}
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {overlayNode}

      <footer className="royal-footer">
        <div className="blessing-box">
          <div className="footer-sticker-wrap">
            <img
              src="./src/assets/stickers/celestial-diya.png"
              alt=""
              aria-hidden="true"
              className="footer-side-decor"
            />
            <img
              src="./src/assets/stickers/ceremony-garland-thanks.png"
              alt={`${COUPLE.groom} and ${COUPLE.bride}`}
              className="footer-sticker-img"
            />
            <img
              src="./src/assets/stickers/celestial-moon-mandala.png"
              alt=""
              aria-hidden="true"
              className="footer-side-decor"
            />
          </div>

          <span className="section-eyebrow">
            {isMarried
              ? isHi
                ? 'हार्दिक आभार'
                : 'With Heartfelt Gratitude'
              : isHi
                ? 'शुभाशीर्वाद अर्पित करें'
                : 'Shower Your Blessings'}
          </span>
          <h3 className="blessing-title">
            {isMarried
              ? isHi
                ? `नवदंपति #${COUPLE.monogram} को आशीर्वाद देने के लिए धन्यवाद`
                : `Thank You for Blessing Newlyweds #${COUPLE.monogram}`
              : isHi
                ? `#${COUPLE.monogram} को पावन पुष्प-आशीष अर्पित करें`
                : `Send Sacred Petals to #${COUPLE.monogram}`}
          </h3>
          <p className="blessing-sub">
            {isMarried ? (
              isHi ? (
                <>
                  <strong>{COUPLE.groomHindi}</strong> एवं <strong>{COUPLE.brideHindi}</strong> के मंगलमय दाम्पत्य जीवन
                  हेतु अपना आशीर्वाद देने के लिए सभी का हृदय से आभार।
                </>
              ) : (
                <>
                  We are deeply grateful to everyone who blessed <strong>{COUPLE.groom}</strong> &amp;{' '}
                  <strong>{COUPLE.bride}</strong> as they began their forever together.
                </>
              )
            ) : isHi ? (
              <>
                <strong>{COUPLE.groomHindi}</strong> एवं <strong>{COUPLE.brideHindi}</strong> के सुखद भविष्य के लिए
                स्नेहिल पुष्प अर्पित करें।
              </>
            ) : (
              <>
                Tap below to shower marigold &amp; lotus blessings upon <strong>{COUPLE.groom}</strong> &amp;{' '}
                <strong>{COUPLE.bride}</strong>.
              </>
            )}
          </p>

          <button type="button" className="btn-royal-primary" onClick={sendBlessing}>
            {isHi ? '🪷 शुभाशीष पुष्प अर्पित करें' : '🪷 Shower Blessing Petals'}
          </button>

          {blessedNote && (
            <p className="blessed-thank-note">
              {isHi ? '✨ आपके पावन शुभाशीष के लिए सप्रेम आभार ❤️' : '✨ Thank you for your heartfelt blessings ❤️'}
            </p>
          )}
        </div>

        <div className="footer-bottom">
          <p className="footer-couple">
            #{COUPLE.monogram} •{' '}
            {isHi ? `${COUPLE.groomHindi} ❤️ ${COUPLE.brideHindi}` : `${COUPLE.groom} ❤️ ${COUPLE.bride}`} •{' '}
            {isMarried
              ? isHi
                ? 'शुभ परिणय सम्पन्न (29 जनवरी 2027)'
                : 'Happily Married Since 29 Jan 2027'
              : isHi
                ? COUPLE.dateSpanHindi
                : COUPLE.dateSpan}
          </p>
          <p className="footer-dates">
            {isHi
              ? 'तिलकोत्सव: मकान क्र. 114, वार्ड क्र. 10, गायत्री नगर, रीवा (म.प्र.) • विवाह स्थल: श्रद्धा मैरिज गार्डन, बाईपास रोड, इटौरा, रीवा (म.प्र.)'
              : 'Tilakotsav: House No. 114, Ward No. 10, Gayatri Nagar, Rewa (M.P.) • Vivah Sthal: Shradha Marriage Garden, Bypass Road, Itaura, Rewa (M.P.)'}
          </p>
        </div>
      </footer>
    </>
  );
}
