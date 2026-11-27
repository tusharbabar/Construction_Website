import { useState } from 'react';
import { Building2, Home, Wrench, PaintBucket, Ruler, TreePine, X, CheckCircle, ArrowRight } from 'lucide-react';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      icon: Building2,
      title: 'Commercial Construction',
      desc: 'State-of-the-art commercial buildings, offices, and retail spaces designed for modern business needs.',
      color: '#eab308',
      features: [
        'Multi-story reinforced concrete & structural steel',
        'LEED & energy-efficient zoning compliance',
        'Turnkey HVAC, fire suppression & elevator installation',
        'Rigorous occupational safety certification',
      ],
      timeline: '8 - 24 Months',
      warranty: '15-Year Structural',
    },
    {
      icon: Home,
      title: 'Residential Building',
      desc: 'Custom homes and residential complexes built with premium materials and meticulous attention to detail.',
      color: '#3b82f6',
      features: [
        'Custom architectural drafting & 3D visualizations',
        'Smart foundation engineering with seismic dampening',
        'Premium imported European fixtures & fittings',
        'Smart-home automation pre-wiring & solar readiness',
      ],
      timeline: '6 - 14 Months',
      warranty: '10-Year Full Build',
    },
    {
      icon: Wrench,
      title: 'Renovation & Remodeling',
      desc: 'Transform existing spaces with our expert renovation services, breathing new life into any structure.',
      color: '#10b981',
      features: [
        'Structural load-bearing wall modifications',
        'Full historic preservation & seismic retrofitting',
        'Open-concept kitchen & master suite expansions',
        'Permit acquisition & code compliance audits',
      ],
      timeline: '2 - 6 Months',
      warranty: '5-Year Workmanship',
    },
    {
      icon: PaintBucket,
      title: 'Interior Design',
      desc: 'Comprehensive interior solutions that blend functionality with aesthetic elegance for any space.',
      color: '#f97316',
      features: [
        'Custom millwork, acoustic paneling & cabinetry',
        'Architectural circadian lighting concepts',
        'Bespoke material & surface procurement',
        'Turnkey staging & high-end finish detailing',
      ],
      timeline: '1 - 3 Months',
      warranty: '3-Year Premium Finish',
    },
    {
      icon: Ruler,
      title: 'Architecture & Planning',
      desc: 'Innovative architectural designs and urban planning solutions for sustainable development.',
      color: '#8b5cf6',
      features: [
        'BIM (Building Information Modeling) & 3D photorealistic renders',
        'Site feasibility, topography & soil mechanics analysis',
        'Municipal zoning approval & clearance documentation',
        'Cost optimization & value engineering strategies',
      ],
      timeline: '1 - 4 Months',
      warranty: 'Full Design Liability',
    },
    {
      icon: TreePine,
      title: 'Green Building',
      desc: 'Eco-friendly construction practices and sustainable building solutions for a greener future.',
      color: '#06b6d4',
      features: [
        'Zero-net carbon footprint engineering options',
        'Passive heating, cooling & geothermal heat pumps',
        'Rainwater collection & greywater filtration loops',
        'Recycled and locally sourced non-toxic materials',
      ],
      timeline: '6 - 18 Months',
      warranty: 'Lifetime Thermal Envelope',
    },
  ];

  const handleBookService = (serviceTitle) => {
    setSelectedService(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const styles = {
    section: {
      padding: '120px 0',
      background: 'linear-gradient(180deg, #0a0f1d 0%, #111827 100%)',
      position: 'relative',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px',
    },
    header: {
      textAlign: 'center',
      marginBottom: '72px',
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
      fontSize: 'clamp(2rem, 4vw, 3rem)',
      fontWeight: 800,
      color: '#fff',
      lineHeight: 1.2,
      marginBottom: '16px',
    },
    headingHighlight: {
      color: '#eab308',
    },
    subHeading: {
      fontSize: '1.1rem',
      color: 'rgba(255,255,255,0.6)',
      maxWidth: '600px',
      margin: '0 auto',
      lineHeight: 1.7,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
      gap: '28px',
    },
    card: {
      position: 'relative',
      padding: '40px 32px',
      borderRadius: '20px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.06)',
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
      overflow: 'hidden',
    },
    cardGlow: (color) => ({
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '3px',
      background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
      opacity: 0,
      transition: 'opacity 0.4s ease',
    }),
    iconBox: (color) => ({
      width: '64px',
      height: '64px',
      borderRadius: '16px',
      background: `${color}15`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '24px',
      transition: 'all 0.4s ease',
    }),
    cardTitle: {
      fontSize: '1.3rem',
      fontWeight: 700,
      color: '#fff',
      marginBottom: '12px',
    },
    cardDesc: {
      fontSize: '0.95rem',
      color: 'rgba(255,255,255,0.55)',
      lineHeight: 1.7,
      marginBottom: '20px',
    },
    learnMore: (color) => ({
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      color: color,
      fontSize: '0.9rem',
      fontWeight: 600,
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      padding: 0,
    }),
    modalOverlay: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.8)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      zIndex: 2000,
    },
    modalContent: {
      background: '#0f172a',
      border: '1px solid rgba(234, 179, 8, 0.3)',
      borderRadius: '24px',
      padding: '40px',
      maxWidth: '640px',
      width: '100%',
      position: 'relative',
      boxShadow: '0 25px 60px rgba(0,0,0,0.7)',
    },
    modalClose: {
      position: 'absolute',
      top: '20px',
      right: '20px',
      background: 'rgba(255,255,255,0.06)',
      border: 'none',
      color: '#fff',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
    },
  };

  return (
    <section id="services" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} data-aos="fade-up" data-aos-duration="800">
          <div style={styles.sectionTag}>
            <div style={styles.tagLine} />
            Our Services
            <div style={styles.tagLine} />
          </div>
          <h2 style={styles.heading}>
            What We <span style={styles.headingHighlight}>Offer</span>
          </h2>
          <p style={styles.subHeading}>
            Comprehensive construction services tailored to meet your unique
            needs with unmatched quality, safety, and professionalism.
          </p>
        </div>

        <div style={styles.grid}>
          {services.map((service, i) => (
            <div
              key={i}
              style={styles.card}
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={i * 100}
              onClick={() => setSelectedService(service)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.borderColor = `${service.color}44`;
                e.currentTarget.style.boxShadow = `0 20px 60px ${service.color}20`;
                const glow = e.currentTarget.querySelector('.card-glow');
                const iconBox = e.currentTarget.querySelector('.icon-box');
                if (glow) glow.style.opacity = '1';
                if (iconBox) iconBox.style.transform = 'scale(1.1) rotate(5deg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.boxShadow = 'none';
                const glow = e.currentTarget.querySelector('.card-glow');
                const iconBox = e.currentTarget.querySelector('.icon-box');
                if (glow) glow.style.opacity = '0';
                if (iconBox) iconBox.style.transform = 'scale(1) rotate(0)';
              }}
            >
              <div className="card-glow" style={styles.cardGlow(service.color)} />
              <div className="icon-box" style={styles.iconBox(service.color)}>
                <service.icon size={28} color={service.color} />
              </div>
              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardDesc}>{service.desc}</p>
              <button
                type="button"
                style={styles.learnMore(service.color)}
              >
                Explore Deliverables →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div style={styles.modalOverlay} onClick={() => setSelectedService(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              style={styles.modalClose}
              onClick={() => setSelectedService(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <div style={styles.iconBox(selectedService.color)}>
                <selectedService.icon size={32} color={selectedService.color} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.6rem', color: '#fff', fontWeight: 800 }}>
                  {selectedService.title}
                </h3>
                <span style={{ color: selectedService.color, fontSize: '0.9rem', fontWeight: 600 }}>
                  Warranty: {selectedService.warranty}
                </span>
              </div>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '24px' }}>
              {selectedService.desc}
            </p>

            <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Core Engineering Deliverables:
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
              {selectedService.features.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckCircle size={18} color="#eab308" />
                  <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem' }}>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button
                style={{
                  flex: 1,
                  background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                  color: '#0a0f1d',
                  padding: '14px 24px',
                  borderRadius: '12px',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
                onClick={() => handleBookService(selectedService.title)}
              >
                Inquire For This Service <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
