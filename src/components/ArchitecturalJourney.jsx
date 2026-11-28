import { useState, useRef, useEffect } from 'react';
import { Compass, Sparkles, Layers, Eye } from 'lucide-react';

const chapters = [
  {
    number: '01',
    roman: 'I',
    title: 'The Silent Ground',
    subtitle: 'Topography, Soil Mechanics & Sacred Earth',
    quote: '"Before the stone is set, the earth must be understood. Architecture is not an imposition upon the earth, but a dialogue with its ancient silence."',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80',
    blueprintImg: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80',
    coordinates: '40°42′46″ N 74°00′21″ W',
    depth: '120ft Bedrock Anchor',
    materials: 'Granite Substratum, Post-Tensioned Pilings, Low-Carbon Geopolymer',
  },
  {
    number: '02',
    roman: 'II',
    title: 'The Geometry of Mass',
    subtitle: 'Reinforced Superstructures & Monolithic Grace',
    quote: '"Steel and concrete carry more than gravitational load; they frame the threshold where human ambition meets physical reality."',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80',
    blueprintImg: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1600&q=80',
    coordinates: '37°46′39″ N 122°24′48″ W',
    depth: '48 Stories Structural Core',
    materials: 'Grade 80 Rebar, High-Performance Self-Consolidating Concrete, Tuned Mass Dampers',
  },
  {
    number: '03',
    roman: 'III',
    title: 'The Ingress of Light',
    subtitle: 'Circadian Glazing, Thermal Envelopes & Air',
    quote: '"To build with glass is to invite the sky inside, making time, cloud, and twilight an essential material of the interior."',
    image: 'https://images.unsplash.com/photo-1554435493-93422e8220c8?w=1600&q=80',
    blueprintImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
    coordinates: '25°46′16″ N 80°11′32″ W',
    depth: 'Triple-Glazed Low-E Argon',
    materials: 'Structural Silicone Glazing, Photovoltaic Glass, Aerated Aluminum Louvers',
  },
  {
    number: '04',
    roman: 'IV',
    title: 'The Living Sanctuary',
    subtitle: 'Turnkey Biophilia, Resonance & Legacy',
    quote: '"A completed structure is not an end, but the beginning of living memory—spaces shaped to dignify the humans who dwell within them."',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80',
    blueprintImg: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
    coordinates: '34°05′22″ N 118°24′39″ W',
    depth: 'Net-Zero Carbon Footprint',
    materials: 'Reclaimed Nordic Oak, Biological Living Greenwalls, Circadian Ambient Acoustics',
  },
];

const ArchitecturalJourney = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const holdTimerRef = useRef(null);
  const curr = chapters[activeIdx];

  const startHold = () => {
    setIsHolding(true);
    let p = 0;
    holdTimerRef.current = setInterval(() => {
      p += 4;
      if (p >= 100) {
        p = 100;
        clearInterval(holdTimerRef.current);
      }
      setHoldProgress(p);
    }, 20);
  };

  const endHold = () => {
    setIsHolding(false);
    clearInterval(holdTimerRef.current);
    setHoldProgress(0);
  };

  useEffect(() => {
    return () => clearInterval(holdTimerRef.current);
  }, []);

  const styles = {
    section: {
      padding: '140px 0',
      background: 'linear-gradient(180deg, #0a0f1d 0%, #030712 50%, #0a0f1d 100%)',
      position: 'relative',
      overflow: 'hidden',
    },
    container: {
      maxWidth: '1320px',
      margin: '0 auto',
      padding: '0 24px',
      position: 'relative',
      zIndex: 5,
    },
    header: {
      textAlign: 'center',
      marginBottom: '56px',
    },
    tag: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      color: '#eab308',
      fontSize: '0.85rem',
      fontWeight: 600,
      letterSpacing: '4px',
      textTransform: 'uppercase',
      fontFamily: "'Cinzel', serif",
      marginBottom: '16px',
    },
    title: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)',
      fontWeight: 400,
      color: '#fff',
      letterSpacing: '-0.5px',
      lineHeight: 1.15,
      marginBottom: '16px',
    },
    tagLine: {
      width: '40px',
      height: '1px',
      background: '#eab308',
    },
    navTabs: {
      display: 'flex',
      justifyContent: 'center',
      gap: '12px',
      marginBottom: '48px',
      flexWrap: 'wrap',
    },
    tabBtn: (isActive) => ({
      background: isActive ? 'rgba(234, 179, 8, 0.12)' : 'rgba(255, 255, 255, 0.03)',
      border: isActive ? '1px solid #eab308' : '1px solid rgba(255, 255, 255, 0.08)',
      padding: '12px 22px',
      borderRadius: '50px',
      color: isActive ? '#eab308' : 'rgba(255, 255, 255, 0.6)',
      fontSize: '0.85rem',
      fontWeight: 600,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    }),
    showcaseGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 540px), 1fr))',
      gap: '40px',
      alignItems: 'center',
      background: 'rgba(255, 255, 255, 0.02)',
      border: '1px solid rgba(255, 255, 255, 0.07)',
      borderRadius: '28px',
      padding: '44px',
      backdropFilter: 'blur(20px)',
      boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
    },
    imageCanvasArea: {
      position: 'relative',
      borderRadius: '20px',
      overflow: 'hidden',
      height: '460px',
      border: '1px solid rgba(234, 179, 8, 0.25)',
      boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
      userSelect: 'none',
      cursor: 'pointer',
    },
    mainImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 1.2s cubic-bezier(0.2, 0, 0.2, 1), filter 0.6s ease',
      transform: isHolding ? 'scale(1.05)' : 'scale(1)',
      filter: isHolding ? 'brightness(0.2) contrast(1.2)' : 'brightness(0.75)',
    },
    blueprintOverlay: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(${curr.blueprintImg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      opacity: holdProgress / 100,
      mixBlendMode: 'screen',
      filter: 'invert(1) hue-rotate(180deg) saturate(3)',
      transition: 'opacity 0.1s linear',
      pointerEvents: 'none',
    },
    holdIndicator: {
      position: 'absolute',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(10, 15, 29, 0.88)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(234, 179, 8, 0.4)',
      padding: '10px 20px',
      borderRadius: '50px',
      color: '#fff',
      fontSize: '0.82rem',
      fontWeight: 600,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      pointerEvents: 'none',
      boxShadow: '0 8px 25px rgba(0,0,0,0.5)',
    },
    progressRing: {
      width: '16px',
      height: '16px',
      borderRadius: '50%',
      border: '2px solid rgba(255,255,255,0.2)',
      borderTopColor: '#eab308',
      transform: `rotate(${holdProgress * 3.6}deg)`,
      transition: 'transform 0.05s linear',
    },
    contentCol: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    chapterNum: {
      fontFamily: "'Cinzel', serif",
      fontSize: '0.9rem',
      color: '#eab308',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    chapterTitle: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 'clamp(2rem, 4vw, 3.2rem)',
      fontWeight: 500,
      color: '#fff',
      lineHeight: 1.15,
      marginBottom: '8px',
    },
    chapterSubtitle: {
      fontSize: '0.92rem',
      color: 'rgba(255, 255, 255, 0.55)',
      letterSpacing: '1px',
      textTransform: 'uppercase',
      marginBottom: '28px',
      fontWeight: 600,
    },
    quoteBox: {
      borderLeft: '2px solid #eab308',
      paddingLeft: '22px',
      marginBottom: '32px',
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '1.25rem',
      fontStyle: 'italic',
      color: 'rgba(255, 255, 255, 0.88)',
      lineHeight: 1.6,
    },
    specsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: '16px',
      paddingTop: '20px',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    },
    specLabel: {
      fontSize: '0.75rem',
      color: '#eab308',
      letterSpacing: '1.5px',
      textTransform: 'uppercase',
      marginBottom: '4px',
      fontWeight: 700,
    },
    specVal: {
      fontSize: '0.88rem',
      color: 'rgba(255, 255, 255, 0.8)',
      fontWeight: 500,
    },
  };

  return (
    <section id="journey" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} data-aos="fade-up">
          <div style={styles.tag}>
            <div style={styles.tagLine} />
            An Architectural Journey
            <div style={styles.tagLine} />
          </div>
          <h2 style={styles.title}>
            The Four Chapters of Creation
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '640px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Inspired by the poetic dialogue between humankind, geometry, and eternal materials.
          </p>
        </div>

        {/* Chapter Switcher Tabs */}
        <div style={styles.navTabs} data-aos="fade-up" data-aos-delay="100">
          {chapters.map((ch, idx) => (
            <button
              key={ch.number}
              type="button"
              style={styles.tabBtn(idx === activeIdx)}
              onClick={() => {
                setActiveIdx(idx);
                endHold();
              }}
            >
              <span>{ch.roman}.</span>
              <span>{ch.title}</span>
            </button>
          ))}
        </div>

        {/* Showcase Stage */}
        <div style={styles.showcaseGrid} data-aos="zoom-in" data-aos-delay="150">
          {/* Interactive Image & Hold-to-Reveal Blueprint */}
          <div
            style={styles.imageCanvasArea}
            onMouseDown={startHold}
            onMouseUp={endHold}
            onMouseLeave={endHold}
            onTouchStart={startHold}
            onTouchEnd={endHold}
          >
            <img src={curr.image} alt={curr.title} style={styles.mainImg} />
            <div style={styles.blueprintOverlay} />

            <div style={styles.holdIndicator}>
              <div style={styles.progressRing} />
              <Eye size={15} color="#eab308" />
              <span>{isHolding ? 'Revealing Blueprint...' : 'Press & Hold To Reveal Wireframe'}</span>
            </div>
          </div>

          {/* Chapter Storytelling & Engineering Specifications */}
          <div style={styles.contentCol}>
            <div style={styles.chapterNum}>
              <Compass size={16} /> Chapter {curr.roman} • Coordinates: {curr.coordinates}
            </div>

            <h3 style={styles.chapterTitle}>{curr.title}</h3>
            <div style={styles.chapterSubtitle}>{curr.subtitle}</div>

            <div style={styles.quoteBox}>{curr.quote}</div>

            <div style={styles.specsGrid}>
              <div>
                <div style={styles.specLabel}>Structural Metric</div>
                <div style={styles.specVal}>{curr.depth}</div>
              </div>
              <div>
                <div style={styles.specLabel}>Material Palette</div>
                <div style={styles.specVal}>{curr.materials}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitecturalJourney;
