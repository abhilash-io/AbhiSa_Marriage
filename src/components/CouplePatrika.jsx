import React, { useRef, useState } from 'react';
import { COUPLE } from '../data/weddingData';
import { FloralCorner, MandalaCrest } from './WeddingIcons';

export default function CouplePatrika({ phase, lang = 'en' }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [opened, setOpened] = useState(false);

  const isMarried = phase === 'married';
  const isHi = lang === 'hi';

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 16;
    const rx = (0.5 - py) * 12;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100 });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <section id="nimantran" className="patrika-section">
      <div className="section-header">
        <span className="section-eyebrow">
          {isMarried
            ? isHi
              ? 'हार्दिक आभार एवं धन्यवाद'
              : 'With Heartfelt Gratitude'
            : isHi
              ? 'सपरिवार स्नेह निमंत्रण'
              : 'Cordial Family Invitation'}
        </span>
        <h2 className="section-title">
          {isMarried
            ? isHi
              ? 'आपके आशीर्वाद हेतु हृदय से धन्यवाद'
              : 'Thank You for Your Blessings'
            : isHi
              ? 'दोनों परिवारों के स्नेह व आशीर्वाद सहित'
              : 'With Blessings of Both Families'}
        </h2>
        <p className="section-subtitle">
          {isMarried ? (
            isHi ? (
              <>
                <strong>{COUPLE.groomHindi}</strong> एवं <strong>{COUPLE.brideHindi}</strong> के पावन परिणय को
                आशीर्वाद व स्नेह से सजाने के लिए दोनों परिवार हृदय से आभारी हैं।
              </>
            ) : (
              <>
                Our families extend sincere gratitude to everyone who graced and blessed the sacred union of{' '}
                <strong>{COUPLE.groom}</strong> &amp; <strong>{COUPLE.bride}</strong>.
              </>
            )
          ) : isHi ? (
            <>
              माता-पिता एवं परिवारजनों के स्नेहिल आशीर्वाद के साथ हम आपको <strong>{COUPLE.groomHindi}</strong> एवं{' '}
              <strong>{COUPLE.brideHindi}</strong> के शुभ विवाह में सपरिवार सादर आमंत्रित करते हैं।
            </>
          ) : (
            <>
              Together with our beloved parents, we warmly invite you and your family to grace the auspicious union of{' '}
              <strong>{COUPLE.groom}</strong> &amp; <strong>{COUPLE.bride}</strong>.
            </>
          )}
        </p>
      </div>

      <div className="families-grid">
        <div className="family-card">
          <span className="family-role">{isHi ? 'वर पक्ष' : 'Groom’s Family'}</span>
          <h3 className="family-person">{isHi ? COUPLE.groomHindi : COUPLE.groom}</h3>
          <p className="family-parents">
            {isHi ? 'सुपुत्र' : 'Beloved Son of'}
            <br />
            <strong>{isHi ? COUPLE.groomMotherHindi : COUPLE.groomMother}</strong> &amp;{' '}
            <strong>{isHi ? COUPLE.groomFatherHindi : COUPLE.groomFather}</strong>
          </p>
        </div>

        <div className="family-crest-mid family-sticker-mid">
          <img
            src="./src/assets/stickers/couple-standing.png"
            alt={`${COUPLE.groom} and ${COUPLE.bride}`}
            className="couple-standing-sticker"
          />
          <span className="sticker-monogram-tag">{COUPLE.monogram}</span>
        </div>

        <div className="family-card">
          <span className="family-role">{isHi ? 'वधू पक्ष' : 'Bride’s Family'}</span>
          <h3 className="family-person">{isHi ? COUPLE.brideHindi : COUPLE.bride}</h3>
          <p className="family-parents">
            {isHi ? 'सुपुत्री' : 'Beloved Daughter of'}
            <br />
            <strong>{isHi ? COUPLE.brideMotherHindi : COUPLE.brideMother}</strong> &amp;{' '}
            <strong>{isHi ? COUPLE.brideFatherHindi : COUPLE.brideFather}</strong>
          </p>
        </div>
      </div>

      <div className="patrika-stage">
        <div
          ref={cardRef}
          className="patrika-tilt-wrapper"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          onClick={() => setOpened((f) => !f)}
          role="button"
          tabIndex={0}
          aria-label={isHi ? 'विवाह निमंत्रण पत्रिका' : 'Wedding invitation card'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setOpened((f) => !f);
            }
          }}
          style={{
            transform: `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (opened ? 180 : 0)}deg)`,
          }}
        >
          <div className="patrika-face patrika-front">
            <div
              className="patrika-glare"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,232,163,0.22), transparent 55%)`,
              }}
            />
            <FloralCorner className="corner-ornament corner-tl" />
            <FloralCorner className="corner-ornament corner-tr" />
            <FloralCorner className="corner-ornament corner-bl" />
            <FloralCorner className="corner-ornament corner-br" />

            <div className="patrika-front-inner">
              <MandalaCrest className="patrika-mandala" />
              <p className="patrika-sanskrit">
                {COUPLE.mangalLine1}
                <br />
                {COUPLE.mangalLine2}
              </p>
              <div className="patrika-monogram-3d">{COUPLE.monogram}</div>
              <h3 className="patrika-names">
                {isHi ? (
                  <>
                    {COUPLE.groomHindi} <span>संग</span> {COUPLE.brideHindi}
                  </>
                ) : (
                  <>
                    {COUPLE.groom} <span>&amp;</span> {COUPLE.bride}
                  </>
                )}
              </h3>
              <p className="patrika-dates">
                {isHi ? `${COUPLE.dateSpanHindi} • रीवा (म.प्र.)` : `${COUPLE.dateSpan} • Rewa (M.P.)`}
              </p>
            </div>
          </div>

          <div className="patrika-face patrika-back">
            <div
              className="patrika-glare"
              style={{
                background: `radial-gradient(circle at ${100 - tilt.gx}% ${tilt.gy}%, rgba(255,232,163,0.22), transparent 55%)`,
              }}
            />
            <FloralCorner className="corner-ornament corner-tl" />
            <FloralCorner className="corner-ornament corner-tr" />
            <FloralCorner className="corner-ornament corner-bl" />
            <FloralCorner className="corner-ornament corner-br" />

            <div className="patrika-back-inner">
              <span className="patrika-back-kicker">
                {isMarried
                  ? isHi
                    ? 'हार्दिक आभार सहित • रीवा (म.प्र.)'
                    : 'With Eternal Gratitude • Rewa (M.P.)'
                  : isHi
                    ? 'स्नेह निमंत्रण • रीवा (म.प्र.)'
                    : 'Sneha Nimantran • Rewa (M.P.)'}
              </span>
              <h3 className="patrika-back-heading">
                {isMarried
                  ? isHi
                    ? 'सदैव आभारी'
                    : 'Forever Grateful'
                  : isHi
                    ? 'सादर आमंत्रण'
                    : 'With Joy & Gratitude'}
              </h3>
              <p className="patrika-verse">
                {isMarried
                  ? isHi
                    ? 'तिलकोत्सव, हल्दी-मेहंदी, भव्य बारात, ब्रह्म मुहूर्त के पावन फेरों और विदाई में आपके स्नेह और शुभाशीष के लिए हृदय से धन्यवाद। आपका प्रेम सदैव स्मरणीय रहेगा।'
                    : 'Thank you for showering your love, laughter, and sacred blessings across Tilakotsav, Haldi & Mehndi, the Barat, Brahm Muhurat Phere, and Bidai. Your warmth will be cherished forever.'
                  : isHi
                    ? 'गायत्री नगर में तिलकोत्सव से लेकर श्रद्धा मैरिज गार्डन में भव्य बारात, ब्रह्म मुहूर्त फेरे और विदाई तक आपकी गरिमामयी उपस्थिति व आशीर्वाद प्रत्येक पल को अविस्मरणीय बनाएंगे।'
                    : 'Your presence, laughter, and blessings will make every sacred moment unforgettable, from Tilakotsav at Gayatri Nagar to the grand Barat, Brahm Muhurat Phere, and Bidai at Shradha Marriage Garden.'}
              </p>

              <div className="patrika-mini-schedule">
                <div>
                  <strong>{isHi ? '26 जन. • सायं 7:00' : '26 Jan • 7:00 PM'}</strong>
                  <span>{isHi ? 'तिलकोत्सव' : 'Tilakotsav'}</span>
                </div>
                <div>
                  <strong>{isHi ? '27 जनवरी' : '27 Jan'}</strong>
                  <span>{isHi ? 'हल्दी एवं मेहंदी' : 'Haldi & Mehndi'}</span>
                </div>
                <div>
                  <strong>{isHi ? '28 जन. • सायं 6:00' : '28 Jan • 6:00 PM'}</strong>
                  <span>{isHi ? 'बारात प्रस्थान' : 'Barat Prasthan'}</span>
                </div>
                <div>
                  <strong>{isHi ? '29 जन. • ब्रह्म मुहूर्त' : '29 Jan • Dawn'}</strong>
                  <span>{isHi ? 'फेरे एवं विदाई' : 'Brahm Muhurat Phere & Bidai'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
