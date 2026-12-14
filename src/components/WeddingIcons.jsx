import React from 'react';

export function MandalaCrest({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
      <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
      <circle cx="60" cy="60" r="14" stroke="currentColor" strokeWidth="1.4" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <path
            d="M60 10 C65 24, 65 34, 60 44 C55 34, 55 24, 60 10 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <circle cx="60" cy="6" r="1.6" fill="currentColor" />
        </g>
      ))}
      <circle cx="60" cy="60" r="5" fill="currentColor" />
    </svg>
  );
}

export function FloralCorner({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <path d="M4 76 V18 C4 10, 10 4, 18 4 H76" stroke="currentColor" strokeWidth="1.5" opacity="0.65" />
      <path d="M12 76 V22 C12 16, 16 12, 22 12 H76" stroke="currentColor" strokeWidth="0.9" opacity="0.35" />
      <circle cx="14" cy="14" r="3" fill="currentColor" opacity="0.8" />
      <path d="M22 4 C26 10, 32 10, 36 4" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
      <path d="M4 22 C10 26, 10 32, 4 36" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
    </svg>
  );
}
