import React, { useState } from 'react';
import { COUPLE } from '../data/weddingData';

export default function BlessingsFooter({ phase, lang = 'en' }) {
  const isMarried = phase === 'married';
  const isHi = lang === 'hi';

  const [floatingPetals, setFloatingPetals] = useState([]);
  const [blessedNote, setBlessedNote] = useState(false);

  const sendBlessing = () => {
    setBlessedNote(true);
    const burst = Array.from({ length: 10 }, (_, idx) => ({
      id: `${Date.now()}-${idx}`,
      emoji: ['🪷', '🌼', '✨', '❤️'][idx % 4],
      offsetX: (Math.random() - 0.5) * 200,
      delay: idx * 0.045,
    }));
    setFloatingPetals(burst);
    setTimeout(() => setFloatingPetals([]), 1600);
  };

  return (
    <footer className="royal-footer">
      <div className="blessing-box">
        <div className="petal-burst-anchor" aria-hidden="true">
          {floatingPetals.map((p) => (
            <span
              key={p.id}
              className="floating-petal"
              style={{
                '--px': `${p.offsetX}px`,
                animationDelay: `${p.delay}s`,
              }}
            >
              {p.emoji}
            </span>
          ))}
        </div>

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
  );
}
