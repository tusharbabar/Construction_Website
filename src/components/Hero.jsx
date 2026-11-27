import { useEffect, useState } from 'react';
import { ArrowRight, Play, ChevronDown, X, Sparkles } from 'lucide-react';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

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
    },
    content: {
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(40px)',
      transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(234, 179, 8, 0.15)',
      border: '1px solid rgba(234, 179, 8, 0.35)',
      borderRadius: '50px',
      padding: '8px 20px',
      marginBottom: '24px',
      color: '#eab308',
      fontSize: '0.875rem',
      fontWeight: 700,
      letterSpacing: '1.5px',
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
      fontSize: 'clamp(2.5rem, 6vw, 4.6rem)',
      fontWeight: 800,
      color: '#fff',
      lineHeight: 1.08,
      marginBottom: '24px',
      letterSpacing: '-1.5px',
    },
    headingHighlight: {
      background: 'linear-gradient(135deg, #eab308 0%, #fbbf24 60%, #fff 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    subHeading: {
      fontSize: 'clamp(1rem, 2vw, 1.25rem)',
      color: 'rgba(255,255,255,0.7)',
      lineHeight: 1.75,
      marginBottom: '40px',
      maxWidth: '650px',
    },
    buttonGroup: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
      marginBottom: '64px',
    },
    primaryBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: '#0a0f1d',
      padding: '16px 36px',
      borderRadius: '50px',
      border: 'none',
      fontWeight: 700,
      fontSize: '1.05rem',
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
      padding: '16px 36px',
      borderRadius: '50px',
      border: '1px solid rgba(255,255,255,0.2)',
      fontWeight: 600,
      fontSize: '1.05rem',
      cursor: 'pointer',
      transition: 'all 0.4s ease',
      backdropFilter: 'blur(10px)',
    },
    statsRow: {
      display: 'flex',
      gap: '48px',
      flexWrap: 'wrap',
    },
    stat: {
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s ease',
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 800,
      color: '#eab308',
      lineHeight: 1,
    },
    statLabel: {
      fontSize: '0.9rem',
      color: 'rgba(255,255,255,0.6)',
      marginTop: '6px',
    },
    scrollIndicator: {
      position: 'absolute',
      bottom: '36px',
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
    modalOverlay: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.88)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      zIndex: 3000,
    },
    modalContent: {
      position: 'relative',
      maxWidth: '850px',
      width: '100%',
      borderRadius: '24px',
      overflow: 'hidden',
      background: '#0a0f1d',
      border: '1px solid rgba(234,179,8,0.3)',
      boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
    },
    modalClose: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      zIndex: 20,
      background: 'rgba(0,0,0,0.7)',
      border: 'none',
      color: '#fff',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
    },
  };

  return (
    <section id="home" style={styles.section}>
      <div style={styles.bgOverlay} />
      <div style={styles.gradientOverlay} />
      <div style={styles.geometricPattern} />
      <div style={styles.floatingShape1} />
      <div style={styles.floatingShape2} />

      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.badge}>
            <div style={styles.badgeDot} />
            <Sparkles size={14} /> Premier Construction & Engineering
          </div>

          <h1 style={styles.heading}>
            Building Your{' '}
            <span style={styles.headingHighlight}>Vision</span>
            <br />
            With Architectural Mastery
          </h1>

          <p style={styles.subHeading}>
            With over 25 years of engineering leadership, we construct high-performance commercial towers, residential sanctuaries, and industrial complexes built for generations.
          </p>

          <div style={styles.buttonGroup}>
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
              Start Your Project <ArrowRight size={20} />
            </button>
            <button
              style={styles.secondaryBtn}
              onClick={() => setShowVideoModal(true)}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.borderColor = 'rgba(234,179,8,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
              }}
            >
              <Play size={20} fill="#eab308" color="#eab308" /> Watch Showreel
            </button>
          </div>

          <div style={styles.statsRow}>
            {[
              { num: '540+', label: 'Delivered Projects' },
              { num: '26', label: 'Years Excellence' },
              { num: '180+', label: 'Engineers & Architects' },
              { num: '99.2%', label: 'On-Time Handover' },
            ].map((s, i) => (
              <div key={i} style={{ ...styles.stat, transitionDelay: `${0.3 + i * 0.15}s` }}>
                <div style={styles.statNumber}>{s.num}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        style={styles.scrollIndicator}
        onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span style={styles.scrollText}>Explore More</span>
        <ChevronDown size={20} />
      </div>

      {/* Cinematic Showreel Modal */}
      {showVideoModal && (
        <div style={styles.modalOverlay} onClick={() => setShowVideoModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              style={styles.modalClose}
              onClick={() => setShowVideoModal(false)}
              aria-label="Close modal"
            >
              <X size={22} />
            </button>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
              <iframe
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1"
                title="BuildCraft Architectural Showcase"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div style={{ padding: '24px', background: '#0a0f1d' }}>
              <h3 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '8px' }}>
                BuildCraft Architecture & Engineering Reel 2024
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                A cinematic documentary tour inside our high-rise developments, sustainable living compounds, and earthquake-resilient structures.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
