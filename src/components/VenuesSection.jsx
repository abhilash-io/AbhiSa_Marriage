import React from 'react';
import { VENUES } from '../data/weddingData';

export default function VenuesSection() {
  const venueList = [VENUES.tilak, VENUES.vivah];

  return (
    <section id="venues" className="venues-section">
      <div className="section-header">
        <span className="section-eyebrow">Celebration Venues • Rewa (M.P.)</span>
        <h2 className="section-title">Where We Gather</h2>
        <p className="section-subtitle">
          All ceremonies are hosted in Rewa, Madhya Pradesh. Tap either location below to open exact Google Maps
          directions.
        </p>
      </div>

      <div className="venues-grid">
        {venueList.map((venue) => (
          <div key={venue.id} className="venue-card">
            <span className="venue-badge">{venue.label}</span>
            <h3 className="venue-title">{venue.title}</h3>
            <p className="venue-functions">{venue.functionsNote}</p>
            <p className="venue-address">📍 {venue.address}</p>
            <a href={venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="venue-map-link">
              Open in Google Maps ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
