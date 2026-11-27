import { useState, useRef, useCallback } from 'react';
import { Sliders, Sparkles } from 'lucide-react';

const Comparison = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min((x / rect.width) * 100, 95));
    setSliderPos(percent);
  }, []);

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const styles = {
    section: {
      padding: '120px 0',
      background: '#0a0f1d',
      position: 'relative',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px',
    },
    header: {
      textAlign: 'center',
      marginBottom: '60px',
    },
    sectionTag: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      color: '#eab308',
      fontSize: '0.875rem',
      fontWeight: 700,
      letterSpacing: '3px',
      textTransform: 'uppercase',
      marginBottom: '16px',
    },
    tagLine: {
      width: '40px',
      height: '2px',
      background: '#eab308',
      borderRadius: '2px',
    },
    heading: {
      fontSize: 'clamp(1.8rem, 4vw, 3rem)',
      fontWeight: 800,
      color: '#fff',
      lineHeight: 1.2,
      marginBottom: '16px',
    },
    headingHighlight: {
      color: '#eab308',
    },
    subHeading: {
      fontSize: '1.05rem',
      color: 'rgba(255,255,255,0.6)',
      maxWidth: '650px',
      margin: '0 auto',
    },
    compareWrapper: {
      position: 'relative',
      maxWidth: '1000px',
      margin: '0 auto',
      height: '500px',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
      border: '2px solid rgba(234, 179, 8, 0.25)',
      userSelect: 'none',
      cursor: 'ew-resize',
      touchAction: 'none',
    },
    imageAfter: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
    },
    imageBefore: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
      WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
    },
    divider: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: `${sliderPos}%`,
      width: '3px',
      background: '#eab308',
      transform: 'translateX(-50%)',
      pointerEvents: 'none',
      boxShadow: '0 0 16px rgba(234,179,8,0.9)',
      zIndex: 4,
    },
    handle: {
      position: 'absolute',
      top: '50%',
      left: `${sliderPos}%`,
      transform: 'translate(-50%, -50%)',
      width: '46px',
      height: '46px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      boxShadow: '0 0 25px rgba(234,179,8,0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#0a0f1d',
      cursor: 'grab',
      zIndex: 10,
    },
    badgeBefore: {
      position: 'absolute',
      top: '20px',
      left: '20px',
      background: 'rgba(10,15,29,0.85)',
      backdropFilter: 'blur(8px)',
      color: '#fff',
      padding: '8px 16px',
      borderRadius: '50px',
      fontSize: '0.8rem',
      fontWeight: 700,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      border: '1px solid rgba(255,255,255,0.15)',
      zIndex: 5,
    },
    badgeAfter: {
      position: 'absolute',
      top: '20px',
      right: '20px',
      background: 'rgba(234,179,8,0.95)',
      color: '#0a0f1d',
      padding: '8px 16px',
      borderRadius: '50px',
      fontSize: '0.8rem',
      fontWeight: 800,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
      zIndex: 5,
    },
    instruction: {
      textAlign: 'center',
      marginTop: '20px',
      color: 'rgba(255,255,255,0.5)',
      fontSize: '0.9rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      padding: '0 16px',
    },
  };

  return (
    <section id="transformation" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} data-aos="fade-up">
          <div style={styles.sectionTag}>
            <div style={styles.tagLine} />
            Real Transformations
            <div style={styles.tagLine} />
          </div>
          <h2 style={styles.heading}>
            From Blueprint to <span style={styles.headingHighlight}>Masterpiece</span>
          </h2>
          <p style={styles.subHeading}>
            Slide left and right to inspect our turnkey structural metamorphosis from raw construction phase to luxury completion.
          </p>
        </div>

        <div
          ref={containerRef}
          className="compare-wrapper"
          style={styles.compareWrapper}
          data-aos="zoom-in"
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={handleTouchMove}
        >
          {/* After Image (Background) */}
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
            alt="Completed Build"
            style={styles.imageAfter}
          />
          <div className="compare-badge compare-badge-right" style={styles.badgeAfter}>
            Completed Build
          </div>

          {/* Before Image (Revealed by clip-path) */}
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80"
            alt="Initial Site Phase"
            style={styles.imageBefore}
          />
          <div className="compare-badge compare-badge-left" style={styles.badgeBefore}>
            Initial Site Phase
          </div>

          {/* Divider Line & Handle */}
          <div style={styles.divider} />
          <div style={styles.handle}>
            <Sliders size={20} />
          </div>
        </div>

        <div style={styles.instruction}>
          <Sparkles size={16} color="#eab308" />
          <span>Drag or swipe slider horizontally to compare before & after</span>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
