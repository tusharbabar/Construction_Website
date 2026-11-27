import { HardHat, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const styles = {
    footer: {
      background: 'linear-gradient(180deg, #0f172a 0%, #030712 100%)',
      position: 'relative',
      overflow: 'hidden',
    },
    topBorder: {
      height: '3px',
      background: 'linear-gradient(90deg, transparent, #eab308, transparent)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '80px 24px 0',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
      gap: '48px',
      marginBottom: '64px',
    },
    brand: {},
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      color: '#fff',
      fontSize: '1.6rem',
      fontWeight: 800,
      marginBottom: '16px',
      textDecoration: 'none',
    },
    logoSpan: { color: '#eab308' },
    brandDesc: {
      fontSize: '0.95rem',
      color: 'rgba(255,255,255,0.5)',
      lineHeight: 1.7,
      marginBottom: '24px',
    },
    socialRow: {
      display: 'flex',
      gap: '12px',
    },
    socialBtn: {
      width: '40px',
      height: '40px',
      borderRadius: '10px',
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.08)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'rgba(255,255,255,0.6)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    colTitle: {
      fontSize: '1.1rem',
      fontWeight: 700,
      color: '#fff',
      marginBottom: '24px',
      position: 'relative',
      paddingBottom: '12px',
    },
    colTitleUnderline: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '40px',
      height: '2px',
      background: '#eab308',
      borderRadius: '2px',
    },
    linkList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    link: {
      color: 'rgba(255,255,255,0.5)',
      textDecoration: 'none',
      fontSize: '0.95rem',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '16px',
    },
    contactIcon: {
      width: '36px',
      height: '36px',
      borderRadius: '8px',
      background: 'rgba(234,179,8,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    contactText: {
      fontSize: '0.9rem',
      color: 'rgba(255,255,255,0.5)',
      lineHeight: 1.5,
    },
    bottom: {
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '24px 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
    },
    copyright: {
      fontSize: '0.9rem',
      color: 'rgba(255,255,255,0.4)',
    },
    copyrightHighlight: {
      color: '#eab308',
    },
    backToTop: {
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(234,179,8,0.3)',
    },
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Projects', id: 'projects' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
  ];

  const serviceLinks = [
    'Commercial Construction',
    'Residential Building',
    'Renovation & Remodeling',
    'Interior Design',
    'Architecture & Planning',
    'Green Sustainable Building',
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.topBorder} />
      <div style={styles.container}>
        <div style={styles.grid}>
          <div style={styles.brand}>
            <a href="#home" style={styles.logo}>
              <HardHat size={28} color="#eab308" />
              Build<span style={styles.logoSpan}>Craft</span>
            </a>
            <p style={styles.brandDesc}>
              Building excellence since 1999. We transform your construction
              dreams into architectural reality with engineering precision, safety, and innovation.
            </p>
            <div style={styles.socialRow}>
              {[
                { name: 'Facebook', svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/> },
                { name: 'Twitter/X', svg: <path d="M4 4l11.733 16h4.267l-11.733 -16z M4 20l6.768 -6.768m2.46 -2.464l6.772 -6.768"/> },
                { name: 'Instagram', svg: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></> },
                { name: 'LinkedIn', svg: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></> }
              ].map((item, i) => (
                <button
                  key={i}
                  aria-label={item.name}
                  style={styles.socialBtn}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(234,179,8,0.2)';
                    e.currentTarget.style.borderColor = 'rgba(234,179,8,0.4)';
                    e.currentTarget.style.color = '#eab308';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {item.svg}
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 style={styles.colTitle}>
              Quick Links
              <div style={styles.colTitleUnderline} />
            </h4>
            <ul style={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    style={styles.link}
                    onClick={() => scrollToSection(link.id)}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#eab308';
                      e.target.style.paddingLeft = '8px';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'rgba(255,255,255,0.5)';
                      e.target.style.paddingLeft = '0';
                    }}
                  >
                    → {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={styles.colTitle}>
              Our Services
              <div style={styles.colTitleUnderline} />
            </h4>
            <ul style={styles.linkList}>
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a
                    style={styles.link}
                    onClick={() => scrollToSection('services')}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#eab308';
                      e.target.style.paddingLeft = '8px';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'rgba(255,255,255,0.5)';
                      e.target.style.paddingLeft = '0';
                    }}
                  >
                    → {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={styles.colTitle}>
              Contact Info
              <div style={styles.colTitleUnderline} />
            </h4>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>
                <MapPin size={18} color="#eab308" />
              </div>
              <span style={styles.contactText}>123 Construction Ave,<br />New York, NY 10001</span>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>
                <Phone size={18} color="#eab308" />
              </div>
              <span style={styles.contactText}>+1 (555) 123-4567</span>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>
                <Mail size={18} color="#eab308" />
              </div>
              <span style={styles.contactText}>info@buildcraft.com</span>
            </div>
          </div>
        </div>

        <div style={styles.bottom}>
          <p style={styles.copyright}>
            © 2024 <span style={styles.copyrightHighlight}>BuildCraft</span>. All rights reserved.
          </p>
          <button
            style={styles.backToTop}
            onClick={scrollToTop}
            aria-label="Back to top"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(234,179,8,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(234,179,8,0.3)';
            }}
          >
            <ArrowUp size={20} color="#0f172a" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
