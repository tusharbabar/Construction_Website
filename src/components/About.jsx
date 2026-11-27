import { useEffect, useRef, useState } from 'react';
import { Shield, Award, Users, Target } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: Shield, title: 'Safety First', desc: 'Highest safety standards on every project site' },
    { icon: Award, title: 'Award Winning', desc: 'Recognized excellence in construction quality' },
    { icon: Users, title: 'Expert Team', desc: '180+ skilled professionals dedicated to your project' },
    { icon: Target, title: 'On Target', desc: 'Delivered on time and within budget, every time' },
  ];

  const styles = {
    section: {
      padding: '120px 0',
      background: '#0f172a',
      position: 'relative',
      overflow: 'hidden',
    },
    accentLine: {
      position: 'absolute',
      top: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '60%',
      height: '1px',
      background: 'linear-gradient(90deg, transparent, rgba(234,179,8,0.3), transparent)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
      gap: '48px',
      alignItems: 'center',
    },
    imageCol: {
      position: 'relative',
    },
    imageWrapper: {
      position: 'relative',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
    },
    image: {
      width: '100%',
      height: '460px',
      objectFit: 'cover',
      display: 'block',
      transition: 'transform 0.6s ease',
    },
    imageOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to top, rgba(15,23,42,0.6), transparent)',
    },
    expBadge: {
      position: 'absolute',
      bottom: '-16px',
      right: '-16px',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      borderRadius: '20px',
      padding: '20px 28px',
      textAlign: 'center',
      boxShadow: '0 15px 40px rgba(234,179,8,0.35)',
      zIndex: 2,
    },
    expNumber: {
      fontSize: '2.8rem',
      fontWeight: 800,
      color: '#0a0f1d',
      lineHeight: 1,
    },
    expText: {
      fontSize: '0.85rem',
      fontWeight: 700,
      color: '#0a0f1d',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    contentCol: {},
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
      marginBottom: '20px',
    },
    headingHighlight: {
      color: '#eab308',
    },
    description: {
      fontSize: '1rem',
      color: 'rgba(255,255,255,0.65)',
      lineHeight: 1.8,
      marginBottom: '36px',
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
    },
    featureCard: (i) => ({
      display: 'flex',
      alignItems: 'flex-start',
      gap: '14px',
      padding: '18px 16px',
      borderRadius: '16px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.06)',
      transition: 'all 0.4s ease',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transitionDelay: `${i * 0.12}s`,
    }),
    featureIcon: {
      width: '42px',
      height: '42px',
      borderRadius: '12px',
      background: 'rgba(234, 179, 8, 0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    featureTitle: {
      fontSize: '0.95rem',
      fontWeight: 700,
      color: '#fff',
      marginBottom: '4px',
    },
    featureDesc: {
      fontSize: '0.82rem',
      color: 'rgba(255,255,255,0.5)',
      lineHeight: 1.45,
    },
  };

  return (
    <section id="about" style={styles.section} ref={sectionRef}>
      <div style={styles.accentLine} />
      <div style={styles.container}>
        <div className="about-grid" style={styles.grid}>
          <div style={styles.imageCol} data-aos="fade-right" data-aos-duration="1000">
            <div style={styles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                alt="Construction site"
                className="about-image"
                style={styles.image}
              />
              <div style={styles.imageOverlay} />
            </div>
            <div className="about-exp-badge" style={styles.expBadge}>
              <div style={styles.expNumber}>26+</div>
              <div style={styles.expText}>Years of<br />Excellence</div>
            </div>
          </div>

          <div style={styles.contentCol} data-aos="fade-left" data-aos-duration="1000">
            <div style={styles.sectionTag}>
              <div style={styles.tagLine} />
              About Us
            </div>
            <h2 style={styles.heading}>
              We Build With <span style={styles.headingHighlight}>Passion</span> &amp;<br />
              Engineering Precision
            </h2>
            <p style={styles.description}>
              Since 1999, BuildCraft has been a recognized national leader in the construction
              industry, delivering architectural solutions that exceed code, safety, and client
              expectations through sustainable practices and dedicated craftsmanship.
            </p>

            <div className="about-features-grid" style={styles.featuresGrid}>
              {features.map((f, i) => (
                <div
                  key={i}
                  style={styles.featureCard(i)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(234,179,8,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(234,179,8,0.2)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={styles.featureIcon}>
                    <f.icon size={20} color="#eab308" />
                  </div>
                  <div>
                    <div style={styles.featureTitle}>{f.title}</div>
                    <div style={styles.featureDesc}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
