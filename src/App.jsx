import React, { useEffect, useState } from 'react';
import { getEffectiveNow, getWeddingPhase } from './data/weddingData';
import Scene3DBackground from './components/Scene3DBackground';
import DharmikMusic from './components/DharmikMusic';
import LanguageToggle from './components/LanguageToggle';
import RoyalScrollIntro from './components/RoyalScrollIntro';
import HeroSection from './components/HeroSection';
import CouplePatrika from './components/CouplePatrika';
import EventsTimeline from './components/EventsTimeline';
import VenuesSection from './components/VenuesSection';
import RsvpInvitation from './components/RsvpInvitation';
import BlessingsFooter from './components/BlessingsFooter';

export default function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [lang, setLang] = useState('en');
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [phase, setPhase] = useState(() => getWeddingPhase(getEffectiveNow()));

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(getWeddingPhase(getEffectiveNow()));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!envelopeOpened) return;
    let raf = 0;
    const handleScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY || 0;
        const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollY(y);
        setScrollProgress(Math.min(1, Math.max(0, y / docHeight)));
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [envelopeOpened]);

  return (
    <div className="wedding-app" data-lang={lang}>
      <Scene3DBackground scrollProgress={scrollProgress} />
      <DharmikMusic playing={musicPlaying} />
      <LanguageToggle lang={lang} onChange={setLang} />

      {!envelopeOpened ? (
        <RoyalScrollIntro
          lang={lang}
          onFirstInteract={() => setMusicPlaying(true)}
          onOpenComplete={() => setEnvelopeOpened(true)}
        />
      ) : (
        <div className="invitation-reveal">
          <main className="main-content">
            <HeroSection scrollY={scrollY} phase={phase} lang={lang} />
            <CouplePatrika phase={phase} lang={lang} />
            <EventsTimeline phase={phase} lang={lang} />
            <VenuesSection lang={lang} />
            <RsvpInvitation phase={phase} lang={lang} />
          </main>
          <BlessingsFooter phase={phase} lang={lang} />
        </div>
      )}
    </div>
  );
}
