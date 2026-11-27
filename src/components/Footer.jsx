import { HardHat, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const styles = {
    footer: {
      background: 'linear-gradient(180deg, #0a0f1d 0%, #030712 100%)',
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
      padding: '70px 24px 0',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
      gap: '40px',
      marginBottom: '56px',
    },
    brand: {},
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: '#fff',
      fontSize: '1.5rem',
      fontWeight: 800,
      marginBottom: '14px',
      textDecoration: 'none',
    },
    logoSpan: { color: '#eab308' },
    brandDesc: {
      fontSize: '0.9rem',
      color: 'rgba(255,255,255,0.5)',
      lineHeight: 1.7,
      marginBottom: '20px',
    },
    socialRow: {
      display: 'flex',
      gap: '10px',
    },
    socialBtn: {
      width: '38px',
      height: '38px',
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
      fontSize: '1.05rem',
      fontWeight: 700,
      color: '#fff',
      marginBottom: '20px',
      position: 'relative',
      paddingBottom: '10px',
    },
    colTitleUnderline: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '36px',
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
      gap: '10px',
    },
    link: {
      color: 'rgba(255,255,255,0.55)',
      textDecoration: 'none',
      fontSize: '0.9rem',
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
      marginBottom: '14px',
    },
    contactIcon: {
      width: '34px',
      height: '34px',
      borderRadius: '8px',
      background: 'rgba(234,179,8,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    contactText: {
      fontSize: '0.88rem',
      color: 'rgba(255,255,255,0.55)',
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
      fontSize: '0.85rem',
      color: 'rgba(255,255,255,0.4)',
    },
    copyrightHighlight: {
      color: '#eab308',
    },
    backToTop: {
      width: '42px',
      height: '42px',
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
    { name: 'Estimator', id: 'estimator' },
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
        <div className="footer-grid" style={styles.grid}>
          <div style={styles.brand}>
            <a href="#home" style={styles.logo}>
              <HardHat size={26} color="#eab308" />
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
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {item.svg}
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 style={styles.colTitle}>
              Quick Navigation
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
                      e.target.style.paddingLeft = '6px';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'rgba(255,255,255,0.55)';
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
                      e.target.style.paddingLeft = '6px';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'rgba(255,255,255,0.55)';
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
                <MapPin size={16} color="#eab308" />
              </div>
              <span style={styles.contactText}>123 Construction Ave,<br />New York, NY 10001</span>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>
                <Phone size={16} color="#eab308" />
              </div>
              <span style={styles.contactText}>+1 (555) 123-4567</span>
            </div>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>
                <Mail size={16} color="#eab308" />
              </div>
              <span style={styles.contactText}>info@buildcraft.com</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom" style={styles.bottom}>
          <p style={styles.copyright}>
            © 2024 <span style={styles.copyrightHighlight}>BuildCraft Inc.</span> All architectural rights reserved.
          </p>
          <button
            style={styles.backToTop}
            onClick={scrollToTop}
            aria-label="Back to top"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(234,179,8,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(234,179,8,0.3)';
            }}
          >
            <ArrowUp size={18} color="#0a0f1d" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
