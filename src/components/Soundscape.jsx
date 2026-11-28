import { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Global audio engine shared across all instances
let audioCtx = null;
let masterGain = null;
let isPlayingGlobal = false;
let chimeInterval = null;
const subscribers = new Set();

const notifySubscribers = () => {
  subscribers.forEach((fn) => fn(isPlayingGlobal));
};

// Play a gentle, soothing crystal architectural chime note
const playAmbientChime = (ctx, destination) => {
  if (!ctx || ctx.state !== 'running') return;

  const chimeFreqs = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
  const freq = chimeFreqs[Math.floor(Math.random() * chimeFreqs.length)];

  const osc = ctx.createOscillator();
  const chimeGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  // Soft attack and lingering bell decay
  chimeGain.gain.setValueAtTime(0, ctx.currentTime);
  chimeGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.1);
  chimeGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.8);

  osc.connect(chimeGain);
  chimeGain.connect(destination);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 3.0);
};

export const toggleGlobalSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      alert('Web Audio is not supported in this browser.');
      return false;
    }

    // 1. Initialize AudioContext on first tap
    if (!audioCtx) {
      audioCtx = new AudioContext();

      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      // Rich audible chord: C3, G3, C4, E4, G4 (130Hz - 392Hz)
      const chord = [
        { freq: 130.81, type: 'triangle', gain: 0.22 },
        { freq: 196.00, type: 'sine', gain: 0.25 },
        { freq: 261.63, type: 'sine', gain: 0.28 },
        { freq: 329.63, type: 'triangle', gain: 0.20 },
        { freq: 392.00, type: 'sine', gain: 0.18 },
      ];

      chord.forEach(({ freq, type, gain }) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const subGain = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        // Filter set to 1600Hz so notes are clear, warm, and audible
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, audioCtx.currentTime);

        subGain.gain.setValueAtTime(gain, audioCtx.currentTime);

        osc.connect(filter);
        filter.connect(subGain);
        subGain.connect(masterGain);

        osc.start();
      });
    }

    if (isPlayingGlobal) {
      // TURN OFF: Cut sound instantly and stop chimes
      if (chimeInterval) {
        clearInterval(chimeInterval);
        chimeInterval = null;
      }

      if (masterGain) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
      }

      if (audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend();
      }

      isPlayingGlobal = false;
    } else {
      // TURN ON: Resume and play clearly audible ambient music
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      if (masterGain) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
        // Clear, audible master volume
        masterGain.gain.linearRampToValueAtTime(0.45, audioCtx.currentTime + 0.4);
      }

      // Play immediate chime note so user instantly hears sound
      playAmbientChime(audioCtx, masterGain);

      // Schedule soft meditative chime notes every 3.5 seconds
      if (chimeInterval) clearInterval(chimeInterval);
      chimeInterval = setInterval(() => {
        if (isPlayingGlobal && audioCtx && audioCtx.state === 'running') {
          playAmbientChime(audioCtx, masterGain);
        }
      }, 3500);

      isPlayingGlobal = true;
    }

    notifySubscribers();
    return isPlayingGlobal;
  } catch (err) {
    console.error('Audio toggle error:', err);
    isPlayingGlobal = false;
    notifySubscribers();
    return false;
  }
};

const Soundscape = () => {
  const [isPlaying, setIsPlaying] = useState(isPlayingGlobal);

  useEffect(() => {
    subscribers.add(setIsPlaying);
    return () => {
      subscribers.delete(setIsPlaying);
    };
  }, []);

  const handleClick = (e) => {
    e.stopPropagation();
    toggleGlobalSound();
  };

  const styles = {
    btn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: isPlaying ? 'rgba(234, 179, 8, 0.25)' : 'rgba(255, 255, 255, 0.06)',
      border: isPlaying ? '1px solid #eab308' : '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '50px',
      padding: '8px 18px',
      color: isPlaying ? '#eab308' : 'rgba(255, 255, 255, 0.85)',
      fontSize: '0.8rem',
      fontWeight: 700,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      cursor: 'pointer',
      transition: 'all 0.25s ease',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      userSelect: 'none',
      boxShadow: isPlaying ? '0 0 15px rgba(234, 179, 8, 0.35)' : 'none',
    },
    waveContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '3px',
      height: '14px',
    },
  };

  return (
    <button
      type="button"
      style={styles.btn}
      onClick={handleClick}
      title={isPlaying ? 'Click to Mute Audio' : 'Click to Play Ambient Audio'}
      aria-label={isPlaying ? 'Turn Sound Off' : 'Turn Sound On'}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#eab308';
        e.currentTarget.style.color = '#fff';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = isPlaying ? '#eab308' : 'rgba(255, 255, 255, 0.15)';
        e.currentTarget.style.color = isPlaying ? '#eab308' : 'rgba(255, 255, 255, 0.85)';
      }}
    >
      {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
      <span>Sound {isPlaying ? 'On' : 'Off'}</span>
      {isPlaying && (
        <div style={styles.waveContainer}>
          {[0.6, 1, 0.4, 0.8].map((h, i) => (
            <span
              key={i}
              style={{
                width: '2px',
                height: `${h * 12}px`,
                background: '#eab308',
                borderRadius: '1px',
                animation: `pulse ${0.5 + i * 0.15}s ease-in-out infinite alternate`,
              }}
            />
          ))}
        </div>
      )}
    </button>
  );
};

export default Soundscape;
