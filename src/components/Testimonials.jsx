import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      name: 'Robert Johnson',
      role: 'CEO, Tech Corp',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      text: 'BuildCraft transformed our office space beyond our expectations. Their attention to detail and commitment to quality is unmatched. The project was completed ahead of schedule and within budget.',
      rating: 5,
    },
    {
      name: 'Sarah Williams',
      role: 'Homeowner',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      text: 'Our dream home became a reality thanks to the incredible team at BuildCraft. From the foundation to the finishing touches, every aspect was handled with professionalism and care.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Director, Urban Spaces',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      text: 'Working with BuildCraft on our commercial complex was a seamless experience. Their innovative approach and sustainable building practices set a new standard in the industry.',
      rating: 5,
    },
    {
      name: 'Emily Davis',
      role: 'Architect, Davis & Co',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      text: 'As an architect, I appreciate builders who respect the design vision. BuildCraft not only respected it but enhanced it with their expert craftsmanship. A truly exceptional partner.',
      rating: 5,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const styles = {
    section: {
      padding: '120px 0',
      background: 'linear-gradient(180deg, #111827 0%, #0a0f1d 100%)',
      position: 'relative',
      overflow: 'hidden',
    },
    bgGlow: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '600px',
      height: '600px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(234,179,8,0.05) 0%, transparent 70%)',
      pointerEvents: 'none',
    },
    container: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '0 24px',
      position: 'relative',
      zIndex: 2,
    },
    header: {
      textAlign: 'center',
      marginBottom: '56px',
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
      fontSize: 'clamp(1.8rem, 4vw, 3rem)',
      fontWeight: 800,
      color: '#fff',
      lineHeight: 1.2,
    },
    headingHighlight: {
      color: '#eab308',
    },
    testimonialCard: {
      textAlign: 'center',
      padding: '48px 36px',
      borderRadius: '24px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      position: 'relative',
    },
    quoteIcon: {
      position: 'absolute',
      top: '-20px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    stars: {
      display: 'flex',
      justifyContent: 'center',
      gap: '4px',
      marginBottom: '20px',
      marginTop: '8px',
    },
    text: {
      fontSize: '1.1rem',
      color: 'rgba(255,255,255,0.85)',
      lineHeight: 1.75,
      fontStyle: 'italic',
      marginBottom: '28px',
      minHeight: '80px',
    },
    avatar: {
      width: '64px',
      height: '64px',
      borderRadius: '50%',
      objectFit: 'cover',
      margin: '0 auto 12px',
      border: '2px solid rgba(234,179,8,0.4)',
    },
    name: {
      fontSize: '1.05rem',
      fontWeight: 700,
      color: '#fff',
      marginBottom: '2px',
    },
    role: {
      fontSize: '0.85rem',
      color: '#eab308',
    },
    navRow: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '20px',
      marginTop: '32px',
    },
    navBtn: {
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.1)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    dots: {
      display: 'flex',
      gap: '8px',
    },
    dot: (isActive) => ({
      width: isActive ? '28px' : '8px',
      height: '8px',
      borderRadius: '4px',
      background: isActive ? '#eab308' : 'rgba(255,255,255,0.2)',
      transition: 'all 0.4s ease',
      cursor: 'pointer',
    }),
  };

  const t = testimonials[active];

  return (
    <section id="testimonials" style={styles.section}>
      <div style={styles.bgGlow} />
      <div style={styles.container}>
        <div style={styles.header} data-aos="fade-up" data-aos-duration="800">
          <div style={styles.sectionTag}>
            <div style={styles.tagLine} />
            Testimonials
            <div style={styles.tagLine} />
          </div>
          <h2 style={styles.heading}>
            What Our <span style={styles.headingHighlight}>Clients</span> Say
          </h2>
        </div>

        <div className="testimonial-card" style={styles.testimonialCard} data-aos="fade-up" data-aos-delay="200">
          <div style={styles.quoteIcon}>
            <Quote size={20} color="#0a0f1d" />
          </div>
          <div style={styles.stars}>
            {[...Array(t.rating)].map((_, i) => (
              <Star key={i} size={18} fill="#eab308" color="#eab308" />
            ))}
          </div>
          <p className="testimonial-text" style={styles.text}>&ldquo;{t.text}&rdquo;</p>
          <img src={t.image} alt={t.name} style={styles.avatar} />
          <div style={styles.name}>{t.name}</div>
          <div style={styles.role}>{t.role}</div>
        </div>

        <div style={styles.navRow}>
          <button
            style={styles.navBtn}
            onClick={() => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            aria-label="Previous testimonial"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(234,179,8,0.2)';
              e.currentTarget.style.borderColor = 'rgba(234,179,8,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <div style={styles.dots}>
            {testimonials.map((_, i) => (
              <div key={i} style={styles.dot(i === active)} onClick={() => setActive(i)} />
            ))}
          </div>
          <button
            style={styles.navBtn}
            onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
            aria-label="Next testimonial"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(234,179,8,0.2)';
              e.currentTarget.style.borderColor = 'rgba(234,179,8,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
