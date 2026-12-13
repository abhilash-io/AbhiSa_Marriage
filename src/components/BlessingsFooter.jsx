import React, { useState } from 'react';
import { COUPLE } from '../data/weddingData';

export default function BlessingsFooter({ phase }) {
  const isMarried = phase === 'married';

  const [blessingsCount, setBlessingsCount] = useState(() => {
    try {
      const saved = localStorage.getItem('abhisa_blessings_count');
      return saved ? parseInt(saved, 10) || 108 : 108;
    } catch {
      return 108;
    }
  });
  const [floatingPetals, setFloatingPetals] = useState([]);

  const sendBlessing = () => {
    const next = blessingsCount + 1;
    setBlessingsCount(next);
    try {
      localStorage.setItem('abhisa_blessings_count', String(next));
    } catch {}

    const burst = Array.from({ length: 8 }, (_, idx) => ({
      id: `${Date.now()}-${idx}`,
      emoji: ['🪷', '🌼', '✨', '❤️'][idx % 4],
      offsetX: (Math.random() - 0.5) * 180,
      delay: idx * 0.05,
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

        <span className="section-eyebrow">
          {isMarried ? 'With Heartfelt Gratitude' : 'Shower Your Blessings'}
        </span>
        <h3 className="blessing-title">
          {isMarried
            ? `Thank You for Blessing Newlyweds #${COUPLE.monogram}`
            : `Send Sacred Petals to #${COUPLE.monogram}`}
        </h3>
        <p className="blessing-sub">
          {isMarried ? (
            <>
              We are deeply grateful to everyone who blessed <strong>{COUPLE.groom}</strong> &amp;{' '}
              <strong>{COUPLE.bride}</strong> as they began their forever together.
            </>
          ) : (
            <>
              Tap below to shower marigold &amp; lotus blessings upon <strong>{COUPLE.groom}</strong> &amp;{' '}
              <strong>{COUPLE.bride}</strong>.
            </>
          )}
        </p>

        <button type="button" className="btn-royal-primary" onClick={sendBlessing}>
          🪷 Shower Blessing Petals ({blessingsCount})
        </button>
      </div>

      <div className="footer-bottom">
        <p className="footer-couple">
          #{COUPLE.monogram} • {COUPLE.groom} ❤️ {COUPLE.bride} •{' '}
          {isMarried ? 'Happily Married Since 29 Jan 2027' : COUPLE.dateSpan}
        </p>
        <p className="footer-dates">
          Tilakotsav: House No. 114, Ward No. 10, Gayatri Nagar, Rewa (M.P.) • Vivah Sthal: Shradha Marriage Garden,
          Bypass Road, Itaura, Rewa (M.P.)
        </p>
      </div>
    </footer>
  );
}
