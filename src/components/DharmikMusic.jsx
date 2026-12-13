import React, { useEffect, useRef } from 'react';

// Raga Bhupali (Sa Re Ga Pa Dha Sa') in C# — serene, devotional, auspicious mangalik notes
const BHUPALI_PHRASE = [
  277.18, // Sa
  311.13, // Re
  349.23, // Ga
  415.30, // Pa
  349.23, // Ga
  311.13, // Re
  277.18, // Sa
  415.30, // Pa
  466.16, // Dha
  554.37, // Sa'
  466.16, // Dha
  415.30, // Pa
  349.23, // Ga
  311.13, // Re
  277.18, // Sa
  null,   // gentle breath pause
];

export default function DharmikMusic({ playing, onToggle }) {
  const engineRef = useRef(null);

  useEffect(() => {
    const startAudio = () => {
      if (engineRef.current) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.6);

      const warmthFilter = ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 1350;
      warmthFilter.Q.value = 0.7;

      master.connect(warmthFilter);
      warmthFilter.connect(ctx.destination);

      // Soft Tanpura Drone (Sa - Pa - Sa)
      const droneFreqs = [
        { freq: 138.59, vol: 0.16, type: 'sine' },
        { freq: 207.65, vol: 0.11, type: 'triangle' },
        { freq: 277.18, vol: 0.09, type: 'sine' },
      ];

      const droneOscs = droneFreqs.map(({ freq, vol, type }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.value = vol;
        osc.connect(gain);
        gain.connect(master);
        osc.start();
        return osc;
      });

      // Gentle Santoor / Temple Chime melodic plucks
      let step = 0;
      const playNote = () => {
        if (!engineRef.current) return;
        const freq = BHUPALI_PHRASE[step % BHUPALI_PHRASE.length];
        step += 1;
        if (!freq) return;

        const now = ctx.currentTime;
        const noteOsc = ctx.createOscillator();
        const harmonicOsc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        const harmonicGain = ctx.createGain();

        noteOsc.type = 'sine';
        noteOsc.frequency.setValueAtTime(freq, now);

        harmonicOsc.type = 'triangle';
        harmonicOsc.frequency.setValueAtTime(freq * 2, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.18, now + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.75);

        harmonicGain.gain.setValueAtTime(0.0001, now);
        harmonicGain.gain.linearRampToValueAtTime(0.035, now + 0.04);
        harmonicGain.gain.exponentialRampToValueAtTime(0.0004, now + 0.85);

        noteOsc.connect(noteGain);
        harmonicOsc.connect(harmonicGain);
        noteGain.connect(master);
        harmonicGain.connect(master);

        noteOsc.start(now);
        harmonicOsc.start(now);
        noteOsc.stop(now + 1.85);
        harmonicOsc.stop(now + 0.95);
      };

      playNote();
      const timer = setInterval(playNote, 1250);

      engineRef.current = {
        ctx,
        timer,
        droneOscs,
      };
    };

    const stopAudio = () => {
      const engine = engineRef.current;
      if (!engine) return;
      clearInterval(engine.timer);
      engine.droneOscs.forEach((osc) => {
        try {
          osc.stop();
        } catch {}
      });
      engine.ctx.close().catch(() => {});
      engineRef.current = null;
    };

    if (playing) {
      startAudio();
    } else {
      stopAudio();
    }

    return () => {
      stopAudio();
    };
  }, [playing]);

  return (
    <button
      type="button"
      className={`music-corner-btn ${playing ? 'is-playing' : ''}`}
      onClick={onToggle}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      title={playing ? 'Mute dharmik background music' : 'Play dharmik background music'}
    >
      <span aria-hidden="true">{playing ? '🔔' : '🔇'}</span>
      <span className="music-corner-label">{playing ? 'Tune' : 'Tune Off'}</span>
    </button>
  );
}
