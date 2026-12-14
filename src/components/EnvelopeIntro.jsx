import React, { useState } from 'react';
import { COUPLE } from '../data/weddingData';
import { FloralCorner, MandalaCrest } from './WeddingIcons';

export default function EnvelopeIntro({ lang = 'en', onFirstInteract, onOpenComplete }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'fading'
  const isHi = lang === 'hi';

  const handleOpen = () => {
    if (stage !== 'closed') return;
    if (onFirstInteract) onFirstInteract();
    setStage('opening');
    setTimeout(() => {
      setStage('fading');
      setTimeout(() => {
        onOpenComplete();
      }, 520);
    }, 2200);
  };

  const handleSkipToPage = (e) => {
    e.stopPropagation();
    setStage('fading');
    setTimeout(() => {
      onOpenComplete();
    }, 320);
  };

  const isOpen = stage !== 'closed';

  return (
    <div className={`envelope-overlay ${stage === 'fading' ? 'is-fading' : ''}`}>
      <div className={`envelope-scene ${isOpen ? 'scene-open' : ''}`}>
        <p className={`envelope-top-note ${isOpen ? 'note-hidden' : ''}`}>{COUPLE.ganeshInvocation}</p>

        <div
          className={`lifafa-wrapper ${isOpen ? 'is-open' : ''}`}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label={isHi ? 'विवाह निमंत्रण लिफाफा खोलें' : 'Open wedding invitation envelope'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          <div className="lifafa-back" />

          <div className="lifafa-inner-letter">
            <FloralCorner className="corner-ornament corner-tl" />
            <FloralCorner className="corner-ornament corner-tr" />
            <div className="inner-letter-content">
              <span className="inner-letter-tag">{COUPLE.monogram} • शुभ विवाह</span>
              <blockquote className="inner-mangal-shloka">
                <span>{COUPLE.mangalLine1}</span>
                <span>{COUPLE.mangalLine2}</span>
              </blockquote>
              <p className="inner-couple-line">
                {isHi ? `${COUPLE.groomHindi} ❤️ ${COUPLE.brideHindi}` : `${COUPLE.groom} ❤️ ${COUPLE.bride}`}
              </p>
              <p className="inner-date-line">{isHi ? COUPLE.dateSpanHindi : COUPLE.dateSpan}</p>
              {stage === 'opening' && (
                <button type="button" className="inner-enter-btn" onClick={handleSkipToPage}>
                  {isHi ? 'निमंत्रण देखें →' : 'Enter Invitation →'}
                </button>
              )}
            </div>
          </div>

          <div className="lifafa-pocket">
            <div className={`lifafa-front-shloka ${isOpen ? 'is-dimmed' : ''}`}>
              <p className="lifafa-shloka-line">{COUPLE.vakratundaLine1}</p>
              <p className="lifafa-shloka-line">{COUPLE.vakratundaLine2}</p>
            </div>
          </div>

          <div className="lifafa-flap">
            <div className="lifafa-flap-trim" />
          </div>

          <div className={`lifafa-seal ${isOpen ? 'seal-broken' : ''}`}>
            <MandalaCrest className="seal-mandala" />
            <span className="seal-monogram">{COUPLE.monogram}</span>
          </div>
        </div>

        <p className={`envelope-tap-hint ${isOpen ? 'hint-shifted' : ''}`}>
          {stage === 'closed'
            ? isHi
              ? '✨ निमंत्रण खोलने के लिए लिफाफे पर स्पर्श करें ✨'
              : '✨ Tap the envelope to open the invitation ✨'
            : isHi
              ? 'शुभ निमंत्रण खुल रहा है…'
              : 'Opening Shubh Nimantran…'}
        </p>
      </div>
    </div>
  );
}
