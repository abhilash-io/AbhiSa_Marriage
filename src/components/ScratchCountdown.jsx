import React, { useEffect, useRef, useState } from 'react';

export default function ScratchCountdown({ units, isHi, isOngoing }) {
  const [revealed, setRevealed] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const drawingRef = useRef(false);
  const checkCounterRef = useRef(0);

  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    const box = containerRef.current;
    if (!canvas || !box) return;

    const paintFoil = () => {
      const rect = box.getBoundingClientRect();
      const w = Math.max(240, Math.floor(rect.width));
      const h = Math.max(110, Math.floor(rect.height));
      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#c89e2e');
      grad.addColorStop(0.32, '#f8e59a');
      grad.addColorStop(0.65, '#d4af37');
      grad.addColorStop(1, '#9c7316');

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle royal diagonal shimmer texture
      ctx.strokeStyle = 'rgba(255, 252, 232, 0.22)';
      ctx.lineWidth = 1;
      for (let x = -h; x < w + h; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + h, h);
        ctx.stroke();
      }

      // Embossed foil prompt text
      ctx.fillStyle = '#2b1019';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${w < 340 ? 13 : 15}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
      ctx.fillText(
        isHi ? '✨ शुभ मुहूर्त व समय देखने के लिए यहाँ स्क्रैच करें ✨' : '✨ Scratch here to reveal Wedding Countdown ✨',
        w / 2,
        h / 2 - 12
      );
      ctx.font = `600 ${w < 340 ? 11 : 12}px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif`;
      ctx.fillStyle = 'rgba(43, 16, 25, 0.78)';
      ctx.fillText(
        isHi ? '26 से 29 जनवरी 2027 (या टैप करें)' : '26 to 29 January 2027 (or tap to reveal)',
        w / 2,
        h / 2 + 14
      );
    };

    paintFoil();
    window.addEventListener('resize', paintFoil);
    return () => window.removeEventListener('resize', paintFoil);
  }, [isHi, revealed]);

  const scratchAt = (clientX, clientY) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    checkCounterRef.current += 1;
    if (checkCounterRef.current % 6 === 0) {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 16; // sample every 4th pixel (16 bytes)
      let total = 0;
      for (let i = 3; i < data.length; i += step) {
        total += 1;
        if (data[i] < 128) cleared += 1;
      }
      const pct = Math.round((cleared / Math.max(1, total)) * 100);
      setScratchPct(pct);
      if (pct >= 36) {
        setRevealed(true);
      }
    }
  };

  const handlePointerDown = (e) => {
    drawingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  return (
    <div className="scratch-countdown-wrap">
      {isOngoing && (
        <p className="ongoing-banner">
          {isHi ? '🪔 शुभ विवाह के मांगलिक उत्सव चल रहे हैं! ✨' : '🪔 Sacred Wedding Celebrations Are Happening Now! ✨'}
        </p>
      )}

      <div ref={containerRef} className="scratch-stage">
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

        {!revealed && (
          <div className="scratch-foil-layer">
            <canvas
              ref={canvasRef}
              className="scratch-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label={isHi ? 'तिथि व समय देखने के लिए स्क्रैच करें' : 'Scratch to reveal wedding countdown'}
            />
            <button
              type="button"
              className="scratch-tap-fallback"
              onClick={() => setRevealed(true)}
            >
              {scratchPct > 4
                ? isHi
                  ? `${scratchPct}% खुल गया • पूरा देखें`
                  : `${scratchPct}% scratched • Reveal now`
                : isHi
                  ? 'टैप करके देखें ✨'
                  : 'Tap to reveal ✨'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
