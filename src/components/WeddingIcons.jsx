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

export function FunctionGlyph({ id, className = 'w-8 h-8' }) {
  switch (id) {
    case 'tilak':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path d="M24 6 C29 15, 29 22, 24 30 C19 22, 19 15, 24 6 Z" fill="currentColor" opacity="0.9" />
          <circle cx="24" cy="36" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M12 40 H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 18 C13 21, 13 27, 16 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          <path d="M32 18 C35 21, 35 27, 32 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'haldi-mehndi':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M24 8 C32 14, 36 22, 34 31 C32 38, 26 41, 24 41 C22 41, 16 38, 14 31 C12 22, 16 14, 24 8 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <circle cx="24" cy="25" r="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="24" cy="25" r="1.8" fill="currentColor" />
          <path d="M24 12 V17 M24 33 V38 M15 25 H18 M30 25 H33" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'barat':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path d="M10 34 L16 16 L24 23 L32 16 L38 34 Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.15" />
          <path d="M8 38 H40" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy="12" r="2.2" fill="currentColor" />
          <circle cx="24" cy="9" r="2.6" fill="currentColor" />
          <circle cx="32" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'phere':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M24 7 C30 15, 33 21, 31 28 C29 33, 19 33, 17 28 C15 21, 18 15, 24 7 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <path d="M24 16 C27 20, 27 25, 24 28 C21 25, 21 20, 24 16 Z" fill="currentColor" />
          <path d="M12 36 H36 L33 41 H15 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'bidai':
    default:
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M24 38 C24 38, 10 29, 10 19 C10 14, 14 11, 18.5 11 C21.2 11, 23.2 12.5, 24 14.5 C24.8 12.5, 26.8 11, 29.5 11 C34 11, 38 14, 38 19 C38 29, 24 38, 24 38 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <path d="M18 22 C20 20, 22 20, 24 22 C26 20, 28 20, 30 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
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
