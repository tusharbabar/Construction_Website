import { useState, useEffect } from 'react';
import { Phone, MessageSquare, ArrowUp, Calendar } from 'lucide-react';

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
      bottom: '30px',
      right: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      zIndex: 1000,
      alignItems: 'center',
    },
    actionBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: '#0a0f1d',
      padding: '12px 20px',
      borderRadius: '50px',
      border: 'none',
      fontWeight: 700,
      fontSize: '0.9rem',
      cursor: 'pointer',
      boxShadow: '0 8px 30px rgba(234, 179, 8, 0.45)',
      transition: 'all 0.3s ease',
      textDecoration: 'none',
    },
    topBtn: {
      width: '46px',
      height: '46px',
      borderRadius: '50%',
      background: 'rgba(15, 23, 42, 0.9)',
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
    <div style={styles.wrapper}>
      {/* Quick Consultation Trigger */}
      <button
        style={styles.actionBtn}
        onClick={scrollToContact}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)';
          e.currentTarget.style.boxShadow = '0 12px 35px rgba(234, 179, 8, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(234, 179, 8, 0.45)';
        }}
      >
        <Calendar size={18} />
        <span>Book Consultation</span>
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
            e.currentTarget.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(15, 23, 42, 0.9)';
            e.currentTarget.style.color = '#eab308';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
};

export default FloatingWidget;
