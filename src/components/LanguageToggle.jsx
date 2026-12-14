import React from 'react';

export default function LanguageToggle({ lang, onChange }) {
  return (
    <div className="lang-corner-pill" role="group" aria-label="Language selector">
      <button
        type="button"
        className={`lang-pill-btn ${lang === 'en' ? 'is-active' : ''}`}
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
      >
        English
      </button>
      <button
        type="button"
        className={`lang-pill-btn ${lang === 'hi' ? 'is-active' : ''}`}
        onClick={() => onChange('hi')}
        aria-pressed={lang === 'hi'}
      >
        हिन्दी
      </button>
    </div>
  );
}
