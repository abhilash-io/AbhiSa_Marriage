import React from 'react';
import { VENUES } from '../data/weddingData';

export default function VenuesSection({ lang = 'en' }) {
  const venueList = [VENUES.tilak, VENUES.vivah];
  const isHi = lang === 'hi';

  return (
    <section id="venues" className="venues-section">
      <div className="section-header">
        <span className="section-eyebrow">
          {isHi ? 'समारोह स्थल • रीवा (म.प्र.)' : 'Celebration Venues • Rewa (M.P.)'}
        </span>
        <h2 className="section-title">{isHi ? 'कार्यक्रम स्थल एवं मार्गदर्शिका' : 'Where We Gather'}</h2>
        <p className="section-subtitle">
          {isHi
            ? 'सभी मांगलिक कार्यक्रम रीवा (मध्य प्रदेश) में आयोजित हैं। Google Maps में दिशा देखने के लिए नीचे क्लिक करें।'
            : 'All ceremonies are hosted in Rewa, Madhya Pradesh. Tap either location below to open exact Google Maps directions.'}
        </p>
      </div>

      <div className="venues-grid">
        {venueList.map((venue) => (
          <div key={venue.id} className="venue-card">
            <span className="venue-badge">{isHi ? venue.labelHindi : venue.label}</span>
            <h3 className="venue-title">{isHi ? venue.titleHindi : venue.title}</h3>
            <p className="venue-functions">{isHi ? venue.functionsNoteHindi : venue.functionsNote}</p>
            <p className="venue-address">📍 {isHi ? venue.addressHindi : venue.address}</p>
            <a href={venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="venue-map-link">
              {isHi ? 'Google Maps में खोलें ↗' : 'Open in Google Maps ↗'}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
