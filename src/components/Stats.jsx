import { useEffect, useRef, useState } from 'react';
import { Building2, Users, Trophy, Clock } from 'lucide-react';

const CountUp = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const num = parseInt(end, 10);
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = num / totalSteps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= num) {
        setCount(num);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Stats = () => {
  const stats = [
    { icon: Building2, number: '540', suffix: '+', label: 'Completed Projects', color: '#eab308' },
    { icon: Users, number: '180', suffix: '+', label: 'Engineers & Architects', color: '#38bdf8' },
    { icon: Trophy, number: '48', suffix: '+', label: 'National Awards', color: '#10b981' },
    { icon: Clock, number: '26', suffix: ' Yrs', label: 'Industry Excellence', color: '#f97316' },
  ];

  const styles = {
    section: {
      padding: '80px 0',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #111827 0%, #030712 100%)',
      borderTop: '1px solid rgba(234, 179, 8, 0.15)',
      borderBottom: '1px solid rgba(234, 179, 8, 0.15)',
    },
    bgPattern: {
      position: 'absolute',
      inset: 0,
      opacity: 0.04,
      backgroundImage: 'radial-gradient(#eab308 1px, transparent 1px)',
      backgroundSize: '24px 24px',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 20px',
      position: 'relative',
      zIndex: 2,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '24px',
    },
    card: {
      textAlign: 'center',
      padding: '32px 18px',
      borderRadius: '20px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.06)',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.4s ease',
    },
    iconWrap: (color) => ({
      width: '60px',
      height: '60px',
      borderRadius: '16px',
      background: `${color}18`,
      border: `1px solid ${color}33`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 16px',
      transition: 'all 0.4s ease',
    }),
    number: (color) => ({
      fontSize: '2.6rem',
      fontWeight: 800,
      color: color,
      lineHeight: 1,
      marginBottom: '8px',
      letterSpacing: '-1px',
    }),
    label: {
      fontSize: '0.9rem',
      color: 'rgba(255,255,255,0.7)',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
  };

  return (
    <section id="stats" style={styles.section}>
      <div style={styles.bgPattern} />
      <div style={styles.container}>
        <div className="stats-grid" style={styles.grid}>
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stats-card"
              style={styles.card}
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={i * 100}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = `${stat.color}55`;
                e.currentTarget.style.boxShadow = `0 16px 40px ${stat.color}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={styles.iconWrap(stat.color)}>
                <stat.icon size={26} color={stat.color} />
              </div>
              <div className="stats-number" style={styles.number(stat.color)}>
                <CountUp end={stat.number} suffix={stat.suffix} />
              </div>
              <div className="stats-label" style={styles.label}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
