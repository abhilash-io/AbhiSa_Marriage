import React, { useEffect, useRef, useState } from 'react';
import { WEDDING_FUNCTIONS } from '../data/weddingData';

const CEREMONY_STICKERS = {
  tilak: './src/assets/stickers/celestial-kalash.png',
  'haldi-mehndi': './src/assets/stickers/ceremony-haldi.png',
  barat: './src/assets/stickers/ceremony-barat.png',
  phere: './src/assets/stickers/celestial-havan.png',
  bidai: './src/assets/stickers/celestial-moon-mandala.png',
};

function EventCard({ fn, index, lang }) {
  const cardRef = useRef(null);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const isHi = lang === 'hi';

  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const vh = window.innerHeight || 800;
      const normalized = Math.max(-1, Math.min(1, (center - vh * 0.5) / (vh * 0.75)));
      setScrollOffset(normalized);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setHoverTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetHover = () => {
    setHoverTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const isEven = index % 2 === 0;
  const scrollRotateX = -scrollOffset * 9;
  const scrollRotateY = scrollOffset * (isEven ? 6 : -6);
  const scrollScale = 1 - Math.abs(scrollOffset) * 0.055;
  const scrollOpacity = Math.max(0.45, 1 - Math.abs(scrollOffset) * 0.45);

  const rx = hoverTilt.active ? hoverTilt.rx : scrollRotateX;
  const ry = hoverTilt.active ? hoverTilt.ry : scrollRotateY;
  const tz = hoverTilt.active ? 20 : (1 - Math.abs(scrollOffset)) * 12;

  const highlights = isHi ? fn.highlightsHindi : fn.highlights;

  return (
    <article
      ref={cardRef}
      className={`timeline-row ${isEven ? 'row-left' : 'row-right'}`}
      style={{ opacity: scrollOpacity }}
    >
      <div className="timeline-node" style={{ borderColor: fn.accent, boxShadow: `0 0 18px ${fn.glow}` }}>
        <span>0{index + 1}</span>
      </div>

      <div
        className="event-card-3d"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetHover}
        style={{
          transform: `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(${tz}px) scale(${
            hoverTilt.active ? 1.02 : scrollScale
          })`,
          borderColor: hoverTilt.active ? fn.accent : 'rgba(212, 175, 55, 0.25)',
          boxShadow: hoverTilt.active
            ? `0 28px 60px rgba(0, 0, 0, 0.55), 0 0 34px ${fn.glow}`
            : '0 20px 44px rgba(0, 0, 0, 0.42)',
        }}
      >
        <div
          className="event-glare"
          style={{
            background: `radial-gradient(circle at ${hoverTilt.gx}% ${hoverTilt.gy}%, ${fn.glow}, transparent 62%)`,
            opacity: hoverTilt.active ? 0.55 : 0.16,
          }}
        />

        <div className="event-card-top">
          <div className="event-sticker-box" style={{ borderColor: fn.glow }}>
            <img
              src={CEREMONY_STICKERS[fn.id]}
              alt={isHi ? fn.titleHindi : fn.title}
              className="event-ceremony-sticker"
            />
          </div>
          <div className="event-meta">
            <span className="event-badge" style={{ color: fn.accent, borderColor: fn.glow }}>
              {isHi ? fn.dayLabelHindi : fn.dayLabel}
            </span>
            <p className="event-date-line">
              <strong>{isHi ? fn.dateHindi : fn.date}</strong> ({isHi ? fn.weekdayHindi : fn.weekday})
            </p>
          </div>
        </div>

        <h3 className="event-title">{isHi ? fn.titleHindi : fn.title}</h3>
        <p className="event-hindi">{isHi ? fn.subtitleHindi : fn.subtitle}</p>
        <p className="event-timeslot">🕰️ {isHi ? fn.timeSlotHindi : fn.timeSlot}</p>
        <p className="event-desc">{isHi ? fn.descriptionHindi : fn.description}</p>
        <p className="event-venue-line">
          <a href={fn.mapsUrl} target="_blank" rel="noopener noreferrer" className="event-map-inline">
            📍 {isHi ? fn.venueNameHindi : fn.venueName} ↗
          </a>
        </p>

        <div className="event-highlights">
          {highlights.map((item) => (
            <span key={item} className="highlight-chip">
              ✦ {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function EventsTimeline({ phase, lang = 'en' }) {
  const isMarried = phase === 'married';
  const isHi = lang === 'hi';

  return (
    <section id="functions" className="events-section">
      <div className="section-header">
        <span className="section-eyebrow">
          {isMarried
            ? isHi
              ? 'मधुर स्मृतियाँ • 26 से 29 जनवरी 2027'
              : 'Cherished Memories • 26 to 29 January 2027'
            : isHi
              ? 'मांगलिक कार्यक्रम • 26 से 29 जनवरी 2027'
              : 'Wedding Itinerary • 26 to 29 January 2027'}
        </span>
        <h2 className="section-title">
          {isMarried
            ? isHi
              ? 'संग बिताए पावन उत्सव'
              : 'Celebrations We Shared Together'
            : isHi
              ? 'शुभ विवाह की पावन रस्में'
              : 'Sacred Wedding Ceremonies'}
        </h2>
        <p className="section-subtitle">
          {isMarried
            ? isHi
              ? 'रीवा में #AbhiSa के प्रत्येक मांगलिक संस्कार में पधारने व आशीर्वाद देने के लिए सभी का हृदय से आभार।'
              : 'Thank you to everyone who graced and blessed every sacred ritual of #AbhiSa in Rewa.'
            : isHi
              ? 'रीवा में आयोजित चार दिवसीय #AbhiSa विवाह उत्सव की प्रत्येक पावन रस्म में सपरिवार सम्मिलित हों।'
              : 'Join us across four joyful days in Rewa as we celebrate every cherished ritual of #AbhiSa.'}
        </p>
      </div>

      <div className="timeline-container">
        <div className="timeline-spine" aria-hidden="true" />
        {WEDDING_FUNCTIONS.map((fn, idx) => (
          <EventCard key={fn.id} fn={fn} index={idx} lang={lang} />
        ))}
      </div>
    </section>
  );
}
