import React, { useRef, useState } from 'react';
import { COUPLE } from '../data/weddingData';
import { FloralCorner, MandalaCrest } from './WeddingIcons';

export default function CouplePatrika({ phase }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [opened, setOpened] = useState(false);

  const isMarried = phase === 'married';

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
          {isMarried ? 'With Heartfelt Gratitude' : 'Cordial Family Invitation'}
        </span>
        <h2 className="section-title">
          {isMarried ? 'Thank You for Your Blessings' : 'With Blessings of Both Families'}
        </h2>
        <p className="section-subtitle">
          {isMarried ? (
            <>
              Our families extend sincere gratitude to everyone who graced and blessed the sacred union of{' '}
              <strong>{COUPLE.groom}</strong> &amp; <strong>{COUPLE.bride}</strong>.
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
          <span className="family-role">Groom’s Family</span>
          <h3 className="family-person">{COUPLE.groom}</h3>
          <p className="family-parents">
            Beloved Son of
            <br />
            <strong>{COUPLE.groomMother}</strong> &amp; <strong>{COUPLE.groomFather}</strong>
          </p>
        </div>

        <div className="family-crest-mid">
          <span>{COUPLE.monogram}</span>
        </div>

        <div className="family-card">
          <span className="family-role">Bride’s Family</span>
          <h3 className="family-person">{COUPLE.bride}</h3>
          <p className="family-parents">
            Beloved Daughter of
            <br />
            <strong>{COUPLE.brideMother}</strong> &amp; <strong>{COUPLE.brideFather}</strong>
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
          aria-label="Wedding invitation card"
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
          {/* FRONT FACE */}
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
                {COUPLE.groom} <span>&amp;</span> {COUPLE.bride}
              </h3>
              <p className="patrika-dates">{COUPLE.dateSpan} • Rewa (M.P.)</p>
            </div>
          </div>

          {/* BACK FACE */}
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
                {isMarried ? 'With Eternal Gratitude • Rewa (M.P.)' : 'Sneha Nimantran • Rewa (M.P.)'}
              </span>
              <h3 className="patrika-back-heading">
                {isMarried ? 'Forever Grateful' : 'With Joy & Gratitude'}
              </h3>
              <p className="patrika-verse">
                {isMarried
                  ? 'Thank you for showering your love, laughter, and sacred blessings across Tilakotsav, Haldi & Mehndi, the Barat, Brahm Muhurat Phere, and Bidai. Your warmth will be cherished forever.'
                  : 'Your presence, laughter, and blessings will make every sacred moment unforgettable — from Tilakotsav at Gayatri Nagar to the grand Barat, Brahm Muhurat Phere, and Bidai at Shradha Marriage Garden.'}
              </p>

              <div className="patrika-mini-schedule">
                <div>
                  <strong>26 Jan • 7:00 PM</strong>
                  <span>Tilakotsav</span>
                </div>
                <div>
                  <strong>27 Jan</strong>
                  <span>Haldi &amp; Mehndi</span>
                </div>
                <div>
                  <strong>28 Jan • 6:00 PM</strong>
                  <span>Barat Prasthan</span>
                </div>
                <div>
                  <strong>29 Jan • Dawn</strong>
                  <span>Brahm Muhurat Phere &amp; Bidai</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
