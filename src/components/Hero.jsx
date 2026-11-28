import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Sparkles, Building2, Compass } from 'lucide-react';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const styles = {
    section: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      background: '#0a0f1d',
    },
    bgOverlay: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      filter: 'brightness(0.24)',
    },
    gradientOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, rgba(10,15,29,0.95) 0%, rgba(10,15,29,0.7) 50%, rgba(234,179,8,0.1) 100%)',
    },
    geometricPattern: {
      position: 'absolute',
      inset: 0,
      opacity: 0.03,
      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(234,179,8,0.5) 35px, rgba(234,179,8,0.5) 36px)`,
    },
    container: {
      position: 'relative',
      zIndex: 10,
      maxWidth: '1320px',
      margin: '0 auto',
      padding: '140px 24px 80px',
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '40px',
      alignItems: 'center',
      width: '100%',
    },
    content: {
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(40px)',
      transition: 'all 1s cubic-bezier(0.2, 0, 0.2, 1)',
      width: '100%',
      maxWidth: '900px',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: 'rgba(234, 179, 8, 0.12)',
      border: '1px solid rgba(234, 179, 8, 0.35)',
      borderRadius: '50px',
      padding: '8px 20px',
      marginBottom: '24px',
      color: '#eab308',
      fontSize: '0.8rem',
      fontWeight: 600,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      fontFamily: "'Cinzel', serif",
    },
    badgeDot: {
      width: '7px',
      height: '7px',
      borderRadius: '50%',
      background: '#eab308',
      animation: 'pulse 2s ease-in-out infinite',
    },
    heading: {
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      fontSize: 'clamp(2.6rem, 6.2vw, 5.2rem)',
      fontWeight: 400,
      color: '#fff',
      lineHeight: 1.08,
      marginBottom: '20px',
      letterSpacing: '-0.5px',
    },
    headingHighlight: {
      fontStyle: 'italic',
      background: 'linear-gradient(135deg, #eab308 0%, #fbbf24 60%, #fff 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    subHeading: {
      fontSize: 'clamp(1rem, 2vw, 1.2rem)',
      color: 'rgba(255,255,255,0.7)',
      lineHeight: 1.8,
      marginBottom: '40px',
      maxWidth: '680px',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    },
    buttonGroup: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '14px',
      marginBottom: '64px',
    },
    primaryBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: '#0a0f1d',
      padding: '16px 34px',
      borderRadius: '50px',
      border: 'none',
      fontWeight: 700,
      fontSize: '0.95rem',
      cursor: 'pointer',
      transition: 'all 0.4s ease',
      boxShadow: '0 4px 25px rgba(234, 179, 8, 0.35)',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      letterSpacing: '0.5px',
    },
    secondaryBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: 'rgba(255,255,255,0.06)',
      color: '#fff',
      padding: '16px 34px',
      borderRadius: '50px',
      border: '1px solid rgba(255,255,255,0.18)',
      fontWeight: 600,
      fontSize: '0.95rem',
      cursor: 'pointer',
      transition: 'all 0.4s ease',
      backdropFilter: 'blur(10px)',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    },
    statsRow: {
      display: 'flex',
      gap: '44px',
      flexWrap: 'wrap',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      paddingTop: '32px',
    },
    stat: {
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s ease',
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#eab308',
      lineHeight: 1,
      fontFamily: "'Cinzel', serif",
    },
    statLabel: {
      fontSize: '0.82rem',
      color: 'rgba(255,255,255,0.6)',
      marginTop: '6px',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    scrollIndicator: {
      position: 'absolute',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px',
      color: 'rgba(255,255,255,0.5)',
      animation: 'bounce 2.2s ease-in-out infinite',
      cursor: 'pointer',
      zIndex: 10,
    },
    scrollText: {
      fontSize: '0.72rem',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      fontFamily: "'Cinzel', serif",
    },
  };

  return (
    <section id="home" style={styles.section}>
      <div style={styles.bgOverlay} />
      <div style={styles.gradientOverlay} />
      <div style={styles.geometricPattern} />

      <div className="hero-container" style={styles.container}>
        <div style={styles.content}>
          <div style={styles.badge}>
            <div style={styles.badgeDot} />
            <Compass size={15} /> [ 40.7128° N, 74.0060° W ] • THE ATELIER OF STRUCTURE
          </div>

          <h1 className="hero-heading" style={styles.heading}>
            Building Your Vision With{' '}
            <span style={styles.headingHighlight}>Architectural Mastery</span>
          </h1>

          <p className="hero-subheading" style={styles.subHeading}>
            An award-winning design-build collective uniting raw elemental geometry, sustainable engineering, and timeless monolithic spaces.
          </p>

          <div className="hero-buttons" style={styles.buttonGroup}>
            <button
              style={styles.primaryBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 8px 35px rgba(234, 179, 8, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 25px rgba(234, 179, 8, 0.35)';
              }}
              onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Begin The Journey <Sparkles size={16} />
            </button>
            <button
              style={styles.secondaryBtn}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.borderColor = 'rgba(234,179,8,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
              }}
            >
              <Building2 size={16} color="#eab308" /> Explore Portfolio
            </button>
          </div>

          <div className="hero-stats-row" style={styles.statsRow}>
            {[
              { num: '540+', label: 'Completed Works' },
              { num: '26', label: 'Years Of Mastery' },
              { num: '180+', label: 'Atelier Craftsmen' },
              { num: '99.2%', label: 'On-Time Precision' },
            ].map((s, i) => (
              <div key={i} style={{ ...styles.stat, transitionDelay: `${0.2 + i * 0.12}s` }}>
                <div className="hero-stat-number" style={styles.statNumber}>{s.num}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="hero-scroll-indicator"
        style={styles.scrollIndicator}
        onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span style={styles.scrollText}>Descend To Discover</span>
        <ChevronDown size={18} />
      </div>
    </section>
  );
};

export default Hero;
