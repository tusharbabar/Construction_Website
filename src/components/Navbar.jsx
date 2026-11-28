import { useState, useEffect } from 'react';
import { Menu, X, HardHat } from 'lucide-react';
import Soundscape from './Soundscape';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = ['Home', 'Journey', 'About', 'Services', 'Projects', 'Estimator', 'Testimonials', 'Contact'];

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? '10px 0' : '18px 0',
      background: scrolled ? 'rgba(10, 15, 29, 0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      borderBottom: scrolled ? '1px solid rgba(234, 179, 8, 0.2)' : 'none',
    },
    container: {
      maxWidth: '1320px',
      margin: '0 auto',
      padding: '0 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      textDecoration: 'none',
      color: '#fff',
      fontSize: '1.45rem',
      fontWeight: 700,
      fontFamily: "'Cinzel', serif",
      letterSpacing: '1px',
    },
    logoIcon: {
      color: '#eab308',
      width: 26,
      height: 26,
    },
    logoSpan: {
      color: '#eab308',
    },
    desktopLinks: {
      display: 'flex',
      gap: '4px',
      listStyle: 'none',
      margin: 0,
      padding: 0,
    },
    link: {
      color: 'rgba(255,255,255,0.75)',
      textDecoration: 'none',
      padding: '8px 12px',
      borderRadius: '8px',
      fontSize: '0.88rem',
      fontWeight: 500,
      transition: 'all 0.25s ease',
      cursor: 'pointer',
      letterSpacing: '0.5px',
    },
    rightControls: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    ctaButton: {
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: '#0a0f1d',
      padding: '9px 22px',
      borderRadius: '50px',
      border: 'none',
      fontWeight: 700,
      fontSize: '0.88rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(234, 179, 8, 0.3)',
      letterSpacing: '0.5px',
    },
    mobileToggle: {
      display: 'none',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '10px',
      color: '#fff',
      cursor: 'pointer',
      padding: '8px',
      width: '42px',
      height: '42px',
    },
    mobileMenu: {
      position: 'fixed',
      top: 0,
      right: 0,
      width: 'min(310px, 84vw)',
      height: '100vh',
      background: 'rgba(10, 15, 29, 0.98)',
      backdropFilter: 'blur(25px)',
      transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      padding: '80px 24px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      zIndex: 1002,
      overflowY: 'auto',
      boxShadow: '-10px 0 30px rgba(0,0,0,0.6)',
      borderLeft: '1px solid rgba(234, 179, 8, 0.2)',
    },
    mobileLink: {
      color: 'rgba(255,255,255,0.85)',
      textDecoration: 'none',
      padding: '12px 16px',
      borderRadius: '10px',
      fontSize: '1rem',
      fontWeight: 600,
      transition: 'all 0.25s ease',
      cursor: 'pointer',
      display: 'block',
    },
    overlay: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.65)',
      backdropFilter: 'blur(4px)',
      zIndex: 1001,
      opacity: isOpen ? 1 : 0,
      pointerEvents: isOpen ? 'auto' : 'none',
      transition: 'opacity 0.3s ease',
    },
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.container}>
          <a href="#" style={styles.logo}>
            <HardHat style={styles.logoIcon} />
            Build<span style={styles.logoSpan}>Craft</span>
          </a>

          <ul style={styles.desktopLinks} className="desktop-nav">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  style={styles.link}
                  onClick={() => scrollTo(link)}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#eab308';
                    e.target.style.background = 'rgba(234, 179, 8, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'rgba(255,255,255,0.75)';
                    e.target.style.background = 'transparent';
                  }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          <div style={styles.rightControls}>
            <div className="desktop-sound">
              <Soundscape />
            </div>

            <button
              style={styles.ctaButton}
              className="desktop-cta"
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 25px rgba(234, 179, 8, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(234, 179, 8, 0.3)';
              }}
              onClick={() => scrollTo('Contact')}
            >
              Get a Quote
            </button>

            <button
              style={styles.mobileToggle}
              className="mobile-toggle"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <div style={styles.overlay} onClick={() => setIsOpen(false)} />
      <div style={styles.mobileMenu}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem', fontFamily: "'Cinzel', serif", display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HardHat size={22} color="#eab308" /> Build<span style={{ color: '#eab308' }}>Craft</span>
          </span>
          <button
            onClick={() => setIsOpen(false)}
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px' }}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <Soundscape />
        </div>

        {navLinks.map((link) => (
          <a
            key={link}
            style={styles.mobileLink}
            onClick={() => scrollTo(link)}
            onMouseEnter={(e) => {
              e.target.style.color = '#eab308';
              e.target.style.background = 'rgba(234, 179, 8, 0.12)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = 'rgba(255,255,255,0.85)';
              e.target.style.background = 'transparent';
            }}
          >
            {link}
          </a>
        ))}

        <button
          style={{ ...styles.ctaButton, marginTop: '20px', width: '100%', padding: '14px' }}
          onClick={() => scrollTo('Contact')}
        >
          Get a Quote
        </button>
      </div>
    </>
  );
};

export default Navbar;
