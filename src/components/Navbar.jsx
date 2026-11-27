import { useState, useEffect } from 'react';
import { Menu, X, HardHat } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Services', 'Projects', 'Estimator', 'Testimonials', 'Contact'];

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? '12px 0' : '20px 0',
      background: scrolled ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      borderBottom: scrolled ? '1px solid rgba(234, 179, 8, 0.2)' : 'none',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      textDecoration: 'none',
      color: '#fff',
      fontSize: '1.6rem',
      fontWeight: 800,
      letterSpacing: '-0.5px',
    },
    logoIcon: {
      color: '#eab308',
      width: 32,
      height: 32,
    },
    logoSpan: {
      color: '#eab308',
    },
    desktopLinks: {
      display: 'flex',
      gap: '8px',
      listStyle: 'none',
      margin: 0,
      padding: 0,
    },
    link: {
      color: 'rgba(255,255,255,0.8)',
      textDecoration: 'none',
      padding: '8px 16px',
      borderRadius: '8px',
      fontSize: '0.95rem',
      fontWeight: 500,
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    },
    ctaButton: {
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: '#0f172a',
      padding: '10px 24px',
      borderRadius: '50px',
      border: 'none',
      fontWeight: 700,
      fontSize: '0.95rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(234, 179, 8, 0.3)',
    },
    mobileToggle: {
      display: 'none',
      background: 'none',
      border: 'none',
      color: '#fff',
      cursor: 'pointer',
      padding: '4px',
    },
    mobileMenu: {
      position: 'fixed',
      top: 0,
      right: 0,
      width: '280px',
      height: '100vh',
      background: 'rgba(15, 23, 42, 0.98)',
      backdropFilter: 'blur(20px)',
      transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      padding: '80px 32px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      zIndex: 999,
    },
    mobileLink: {
      color: 'rgba(255,255,255,0.8)',
      textDecoration: 'none',
      padding: '14px 20px',
      borderRadius: '12px',
      fontSize: '1.1rem',
      fontWeight: 500,
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      display: 'block',
    },
    overlay: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      zIndex: 998,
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
                    e.target.style.color = 'rgba(255,255,255,0.8)';
                    e.target.style.background = 'transparent';
                  }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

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
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <div style={styles.overlay} onClick={() => setIsOpen(false)} />
      <div style={styles.mobileMenu}>
        {navLinks.map((link) => (
          <a
            key={link}
            style={styles.mobileLink}
            onClick={() => scrollTo(link)}
            onMouseEnter={(e) => {
              e.target.style.color = '#eab308';
              e.target.style.background = 'rgba(234, 179, 8, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = 'rgba(255,255,255,0.8)';
              e.target.style.background = 'transparent';
            }}
          >
            {link}
          </a>
        ))}
        <button
          style={{ ...styles.ctaButton, marginTop: '16px', width: '100%' }}
          onClick={() => scrollTo('Contact')}
        >
          Get a Quote
        </button>
      </div>
    </>
  );
};

export default Navbar;
