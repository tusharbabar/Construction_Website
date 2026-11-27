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
    handleMove(e.touches[0].clientX);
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
      fontSize: 'clamp(2rem, 4vw, 3rem)',
      fontWeight: 800,
      color: '#fff',
      lineHeight: 1.2,
      marginBottom: '16px',
    },
    headingHighlight: {
      color: '#eab308',
    },
    subHeading: {
      fontSize: '1.1rem',
      color: 'rgba(255,255,255,0.6)',
      maxWidth: '650px',
      margin: '0 auto',
    },
    compareWrapper: {
      position: 'relative',
      maxWidth: '1000px',
      margin: '0 auto',
      height: '520px',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
      border: '2px solid rgba(234, 179, 8, 0.25)',
      userSelect: 'none',
      cursor: 'ew-resize',
    },
    imageAfter: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    imageBeforeWrapper: {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      width: `${sliderPos}%`,
      overflow: 'hidden',
    },
    imageBefore: {
      position: 'absolute',
      top: 0,
      left: 0,
      height: '100%',
      width: '1000px',
      maxWidth: 'none',
      objectFit: 'cover',
    },
    divider: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: `${sliderPos}%`,
      width: '4px',
      background: '#eab308',
      transform: 'translateX(-50%)',
      pointerEvents: 'none',
      boxShadow: '0 0 15px rgba(234,179,8,0.8)',
    },
    handle: {
      position: 'absolute',
      top: '50%',
      left: `${sliderPos}%`,
      transform: 'translate(-50%, -50%)',
      width: '52px',
      height: '52px',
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
      top: '24px',
      left: '24px',
      background: 'rgba(10,15,29,0.8)',
      backdropFilter: 'blur(10px)',
      color: '#fff',
      padding: '8px 18px',
      borderRadius: '50px',
      fontSize: '0.85rem',
      fontWeight: 700,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      border: '1px solid rgba(255,255,255,0.15)',
      zIndex: 5,
    },
    badgeAfter: {
      position: 'absolute',
      top: '24px',
      right: '24px',
      background: 'rgba(234,179,8,0.9)',
      color: '#0a0f1d',
      padding: '8px 18px',
      borderRadius: '50px',
      fontSize: '0.85rem',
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
          style={styles.compareWrapper}
          data-aos="zoom-in"
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {/* After Image (Background) */}
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
            alt="After Renovation"
            style={styles.imageAfter}
          />
          <div style={styles.badgeAfter}>Completed Build</div>

          {/* Before Image (Clipped Left Side) */}
          <div style={styles.imageBeforeWrapper}>
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80"
              alt="Before Construction"
              style={styles.imageBefore}
            />
            <div style={styles.badgeBefore}>Initial Site Phase</div>
          </div>

          {/* Divider Line & Handle */}
          <div style={styles.divider} />
          <div style={styles.handle}>
            <Sliders size={22} />
          </div>
        </div>

        <div style={styles.instruction}>
          <Sparkles size={16} color="#eab308" />
          <span>Click and drag the slider horizontally to compare before and after</span>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
