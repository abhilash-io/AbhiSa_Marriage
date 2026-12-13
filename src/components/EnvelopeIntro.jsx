import React, { useState } from 'react';
import { COUPLE } from '../data/weddingData';
import { FloralCorner, MandalaCrest } from './WeddingIcons';

export default function EnvelopeIntro({ onFirstInteract, onOpenComplete }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'fading'

  const handleOpen = () => {
    if (stage !== 'closed') return;
    if (onFirstInteract) onFirstInteract();
    setStage('opening');
    setTimeout(() => {
      setStage('fading');
      setTimeout(() => {
        onOpenComplete();
      }, 520);
    }, 1850);
  };

  const handleSkipToPage = (e) => {
    e.stopPropagation();
    setStage('fading');
    setTimeout(() => {
      onOpenComplete();
    }, 320);
  };

  return (
    <div className={`envelope-overlay ${stage === 'fading' ? 'is-fading' : ''}`}>
      <div className="envelope-scene">
        <p className="envelope-top-note">{COUPLE.ganeshInvocation}</p>

        <div
          className={`lifafa-wrapper ${stage !== 'closed' ? 'is-open' : ''}`}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label="Open wedding invitation envelope"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          {/* Back body of the envelope */}
          <div className="lifafa-back" />

          {/* Inner sacred card rising out when opened — Mangalam Bhagavan Vishnu shloka */}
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
                {COUPLE.groom} ❤️ {COUPLE.bride}
              </p>
              <p className="inner-date-line">{COUPLE.dateSpan}</p>
              {stage === 'opening' && (
                <button type="button" className="inner-enter-btn" onClick={handleSkipToPage}>
                  Enter Invitation →
                </button>
              )}
            </div>
          </div>

          {/* Envelope Front Pocket */}
          <div className="lifafa-pocket">
            <div className="lifafa-front-shloka">
              <p className="lifafa-shloka-line">{COUPLE.vakratundaLine1}</p>
              <p className="lifafa-shloka-line">{COUPLE.vakratundaLine2}</p>
            </div>
          </div>

          {/* Top Flap */}
          <div className="lifafa-flap">
            <div className="lifafa-flap-trim" />
          </div>

          {/* Royal Gold Seal */}
          <div className={`lifafa-seal ${stage !== 'closed' ? 'seal-broken' : ''}`}>
            <MandalaCrest className="seal-mandala" />
            <span className="seal-monogram">{COUPLE.monogram}</span>
          </div>
        </div>

        <p className="envelope-tap-hint">
          {stage === 'closed' ? '✨ Tap the envelope to open the invitation ✨' : 'Opening Shubh Nimantran…'}
        </p>
      </div>
    </div>
  );
}
