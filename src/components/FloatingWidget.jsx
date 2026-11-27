import { useState, useEffect } from 'react';
import { ArrowUp, Calendar } from 'lucide-react';

const FloatingWidget = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const styles = {
    wrapper: {
      position: 'fixed',
      bottom: '26px',
      right: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      zIndex: 1000,
      alignItems: 'flex-end',
    },
    actionBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: '#0a0f1d',
      padding: '12px 18px',
      borderRadius: '50px',
      border: 'none',
      fontWeight: 700,
      fontSize: '0.85rem',
      cursor: 'pointer',
      boxShadow: '0 8px 30px rgba(234, 179, 8, 0.45)',
      transition: 'all 0.3s ease',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
    },
    topBtn: {
      width: '42px',
      height: '42px',
      borderRadius: '50%',
      background: 'rgba(10, 15, 29, 0.92)',
      border: '1px solid rgba(234, 179, 8, 0.4)',
      color: '#eab308',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
    },
  };

  return (
    <div className="floating-widget-wrapper" style={styles.wrapper}>
      {/* Quick Consultation Trigger */}
      <button
        className="floating-consultation-btn"
        style={styles.actionBtn}
        onClick={scrollToContact}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
          e.currentTarget.style.boxShadow = '0 12px 35px rgba(234, 179, 8, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(234, 179, 8, 0.45)';
        }}
      >
        <Calendar size={16} />
        <span>Book Consult</span>
      </button>

      {/* Floating Scroll-to-Top Button */}
      {showTopBtn && (
        <button
          style={styles.topBtn}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#eab308';
            e.currentTarget.style.color = '#0a0f1d';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(10, 15, 29, 0.92)';
            e.currentTarget.style.color = '#eab308';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
};

export default FloatingWidget;
