import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Sparkles, Building2 } from 'lucide-react';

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
      filter: 'brightness(0.28)',
    },
    gradientOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, rgba(10,15,29,0.92) 0%, rgba(10,15,29,0.65) 50%, rgba(234,179,8,0.12) 100%)',
    },
    geometricPattern: {
      position: 'absolute',
      inset: 0,
      opacity: 0.04,
      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(234,179,8,0.5) 35px, rgba(234,179,8,0.5) 36px)`,
    },
    floatingShape1: {
      position: 'absolute',
      top: '15%',
      right: '8%',
      width: '320px',
      height: '320px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(234,179,8,0.1) 0%, transparent 70%)',
      animation: 'float 7s ease-in-out infinite',
      pointerEvents: 'none',
    },
    floatingShape2: {
      position: 'absolute',
      bottom: '12%',
      left: '4%',
      width: '240px',
      height: '240px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(234,179,8,0.08) 0%, transparent 70%)',
      animation: 'float 9s ease-in-out infinite reverse',
      pointerEvents: 'none',
    },
    container: {
      position: 'relative',
      zIndex: 10,
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '130px 24px 80px',
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '48px',
      alignItems: 'center',
      width: '100%',
    },
    content: {
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(40px)',
      transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1)',
      width: '100%',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(234, 179, 8, 0.15)',
      border: '1px solid rgba(234, 179, 8, 0.35)',
      borderRadius: '50px',
      padding: '8px 18px',
      marginBottom: '20px',
      color: '#eab308',
      fontSize: '0.8rem',
      fontWeight: 700,
      letterSpacing: '1.2px',
      textTransform: 'uppercase',
    },
    badgeDot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: '#eab308',
      animation: 'pulse 2s ease-in-out infinite',
    },
    heading: {
      fontSize: 'clamp(2.1rem, 5.5vw, 4.4rem)',
      fontWeight: 800,
      color: '#fff',
      lineHeight: 1.1,
      marginBottom: '20px',
      letterSpacing: '-1px',
    },
    headingHighlight: {
      background: 'linear-gradient(135deg, #eab308 0%, #fbbf24 60%, #fff 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    subHeading: {
      fontSize: 'clamp(0.95rem, 1.8vw, 1.2rem)',
      color: 'rgba(255,255,255,0.7)',
      lineHeight: 1.7,
      marginBottom: '36px',
      maxWidth: '650px',
    },
    buttonGroup: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '14px',
      marginBottom: '56px',
    },
    primaryBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: '#0a0f1d',
      padding: '16px 32px',
      borderRadius: '50px',
      border: 'none',
      fontWeight: 700,
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.4s ease',
      boxShadow: '0 4px 25px rgba(234, 179, 8, 0.35)',
    },
    secondaryBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: 'rgba(255,255,255,0.08)',
      color: '#fff',
      padding: '16px 32px',
      borderRadius: '50px',
      border: '1px solid rgba(255,255,255,0.2)',
      fontWeight: 600,
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.4s ease',
      backdropFilter: 'blur(10px)',
    },
    statsRow: {
      display: 'flex',
      gap: '40px',
      flexWrap: 'wrap',
    },
    stat: {
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s ease',
    },
    statNumber: {
      fontSize: '2.4rem',
      fontWeight: 800,
      color: '#eab308',
      lineHeight: 1,
    },
    statLabel: {
      fontSize: '0.85rem',
      color: 'rgba(255,255,255,0.6)',
      marginTop: '4px',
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
      fontSize: '0.75rem',
      letterSpacing: '2px',
      textTransform: 'uppercase',
    },
  };

  return (
    <section id="home" style={styles.section}>
      <div style={styles.bgOverlay} />
      <div style={styles.gradientOverlay} />
      <div style={styles.geometricPattern} />
      <div style={styles.floatingShape1} />
      <div style={styles.floatingShape2} />

      <div className="hero-container" style={styles.container}>
        <div style={styles.content}>
          <div style={styles.badge}>
            <div style={styles.badgeDot} />
            <Sparkles size={14} /> Premier Construction &amp; Engineering
          </div>

          <h1 className="hero-heading" style={styles.heading}>
            Building Your{' '}
            <span style={styles.headingHighlight}>Vision</span>
            <br />
            With Architectural Mastery
          </h1>

          <p className="hero-subheading" style={styles.subHeading}>
            With over 25 years of engineering leadership, we construct high-performance commercial towers, residential sanctuaries, and industrial complexes built for generations.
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
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Your Project <ArrowRight size={18} />
            </button>
            <button
              style={styles.secondaryBtn}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.borderColor = 'rgba(234,179,8,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
              }}
            >
              <Building2 size={18} color="#eab308" /> Explore Projects
            </button>
          </div>

          <div className="hero-stats-row" style={styles.statsRow}>
            {[
              { num: '540+', label: 'Delivered Projects' },
              { num: '26', label: 'Years Excellence' },
              { num: '180+', label: 'Engineers & Architects' },
              { num: '99.2%', label: 'On-Time Handover' },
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
        onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span style={styles.scrollText}>Explore More</span>
        <ChevronDown size={18} />
      </div>
    </section>
  );
};

export default Hero;
