import React, { useRef, useState } from 'react';
import { COUPLE } from '../data/weddingData';
import { FloralCorner, MandalaCrest } from './WeddingIcons';

export default function RoyalScrollIntro({ lang = 'en', onFirstInteract, onOpenComplete }) {
  const [stage, setStage] = useState('rolled'); // 'rolled' | 'unrolling' | 'fading'
  const [pullPx, setPullPx] = useState(0);
  const dragRef = useRef({ active: false, startY: 0, moved: false });
  const isHi = lang === 'hi';

  const MAX_PULL = 72;

  const triggerUnroll = () => {
    if (stage !== 'rolled') return;
    if (onFirstInteract) onFirstInteract();
    setPullPx(MAX_PULL);
    setStage('unrolling');
    setTimeout(() => {
      setStage('fading');
      setTimeout(() => {
        onOpenComplete();
      }, 520);
    }, 2400);
  };

  const handleSkipToPage = (e) => {
    e.stopPropagation();
    setStage('fading');
    setTimeout(() => {
      onOpenComplete();
    }, 320);
  };

  const handleThreadPointerDown = (e) => {
    if (stage !== 'rolled') return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = { active: true, startY: e.clientY, moved: false };
  };

  const handleThreadPointerMove = (e) => {
    if (!dragRef.current.active || stage !== 'rolled') return;
    const dy = Math.max(0, e.clientY - dragRef.current.startY);
    if (dy > 6) dragRef.current.moved = true;
    const clamped = Math.min(MAX_PULL, dy);
    setPullPx(clamped);
    if (clamped >= MAX_PULL * 0.72) {
      dragRef.current.active = false;
      triggerUnroll();
    }
  };

  const handleThreadPointerUp = () => {
    if (!dragRef.current.active || stage !== 'rolled') return;
    dragRef.current.active = false;
    if (!dragRef.current.moved || pullPx >= 24) {
      triggerUnroll();
    } else {
      setPullPx(0);
    }
  };

  const isOpen = stage !== 'rolled';

  return (
    <div className={`scroll-intro-overlay ${stage === 'fading' ? 'is-fading' : ''}`}>
      <div className="scroll-intro-scene">
        <p className={`scroll-top-ganesh ${isOpen ? 'is-subtle' : ''}`}>{COUPLE.ganeshInvocation}</p>

        <blockquote className={`scroll-exterior-shloka ${isOpen ? 'is-subtle' : ''}`}>
          <span>{COUPLE.vakratundaLine1}</span>
          <span>{COUPLE.vakratundaLine2}</span>
        </blockquote>

        <div
          className={`rajpatra-scroll ${isOpen ? 'is-unrolled' : ''}`}
          onClick={triggerUnroll}
          role="button"
          tabIndex={0}
          aria-label={isHi ? 'शाही आमंत्रण पत्र खोलने के लिए डोरी खींचें या स्पर्श करें' : 'Pull thread or tap to unroll royal wedding scroll'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerUnroll();
            }
          }}
        >
          {/* Top Brass & Rosewood Scroll Roller */}
          <div className="scroll-roller scroll-roller-top">
            <span className="roller-cap cap-left" />
            <span className="roller-bar" />
            <span className="roller-cap cap-right" />
          </div>

          {/* Unrolling Parchment Body */}
          <div className="scroll-parchment-body">
            <FloralCorner className="corner-ornament corner-tl" />
            <FloralCorner className="corner-ornament corner-tr" />
            <FloralCorner className="corner-ornament corner-bl" />
            <FloralCorner className="corner-ornament corner-br" />

            <div className="scroll-parchment-content">
              <span className="inner-letter-tag">{COUPLE.monogram} • शुभ विवाह</span>

              <blockquote className="inner-mangal-shloka">
                <span>{COUPLE.mangalLine1}</span>
                <span>{COUPLE.mangalLine2}</span>
              </blockquote>

              <p className="inner-couple-line">
                {isHi ? `${COUPLE.groomHindi} ❤️ ${COUPLE.brideHindi}` : `${COUPLE.groom} ❤️ ${COUPLE.bride}`}
              </p>
              <p className="inner-date-line">{isHi ? COUPLE.dateSpanHindi : COUPLE.dateSpan}</p>

              {stage === 'unrolling' && (
                <button type="button" className="inner-enter-btn" onClick={handleSkipToPage}>
                  {isHi ? 'निमंत्रण देखें →' : 'Enter Invitation →'}
                </button>
              )}
            </div>
          </div>

          {/* Sacred Mauli Ribbon & Pull-Thread Seal (visible while rolled) */}
          <div className={`scroll-ribbon-band ${isOpen ? 'is-untied' : ''}`}>
            <div className="ribbon-strip" />
            <div className="scroll-wax-seal">
              <MandalaCrest className="seal-mandala" />
              <span className="seal-monogram">{COUPLE.monogram}</span>
            </div>

            <div
              className="pull-thread-assembly"
              onPointerDown={handleThreadPointerDown}
              onPointerMove={handleThreadPointerMove}
              onPointerUp={handleThreadPointerUp}
              onPointerCancel={handleThreadPointerUp}
              style={{ transform: `translateY(${pullPx}px)` }}
            >
              <div className="thread-cord" style={{ height: `${28 + pullPx * 0.5}px` }} />
              <div className="thread-tassel">
                <span>{isHi ? 'खींचें ↓' : 'Pull ↓'}</span>
              </div>
            </div>
          </div>

          {/* Bottom Brass & Rosewood Scroll Roller */}
          <div className="scroll-roller scroll-roller-bottom">
            <span className="roller-cap cap-left" />
            <span className="roller-bar" />
            <span className="roller-cap cap-right" />
          </div>
        </div>

        <p className="scroll-tap-hint">
          {stage === 'rolled'
            ? isHi
              ? '✨ डोरी को नीचे खींचें या शाही पत्र खोलने के लिए स्पर्श करें ✨'
              : '✨ Pull the golden thread or tap the royal scroll to unroll ✨'
            : isHi
              ? 'शुभ पत्र खुल रहा है…'
              : 'Unrolling Shubh Nimantran…'}
        </p>
      </div>
    </div>
  );
}
