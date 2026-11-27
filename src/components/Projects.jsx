import { useState } from 'react';
import { ArrowUpRight, X, Calendar, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ['All', 'Commercial', 'Residential', 'Industrial', 'Renovation'];

  const projects = [
    {
      title: 'Skyline Commercial Center',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
      location: 'New York, NY',
      year: '2024',
      budget: '$48.5 Million',
      client: 'Metropolitan Commercial REIT',
      highlights: [
        '42 floors of Class-A commercial office space',
        'LEED Platinum certification with solar glass facade',
        'Seismic damper tuned mass system integrated at level 38',
        'High-speed destination dispatch elevator technology',
      ],
      description: 'A monument of architectural innovation in the heart of Manhattan featuring energy-efficient structural curtain walls and zero-vibration mechanical systems.',
    },
    {
      title: 'Modern Eco Villa',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
      location: 'Los Angeles, CA',
      year: '2023',
      budget: '$14.2 Million',
      client: 'Private Executive Client',
      highlights: [
        'Cantilevered infinity pool suspended over natural canyon',
        'Off-grid solar Tesla Powerwall battery backup system',
        'Custom Spanish porcelain slabs & acoustic ceilings',
        'Integrated biometric access & smart automation',
      ],
      description: 'A sanctuary of modern luxury and sustainability perched on the Hollywood Hills, harmonizing natural cedar and reinforced architectural concrete.',
    },
    {
      title: 'Industrial Manufacturing Hub',
      category: 'Industrial',
      image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1200&q=80',
      location: 'Chicago, IL',
      year: '2024',
      budget: '$62.0 Million',
      client: 'NexGen Logistics & Tech',
      highlights: [
        '320,000 sq ft heavy industrial automated distribution center',
        'Fiber-reinforced laser-screed flat industrial flooring',
        '40-foot clear interior ceiling height with crane gantries',
        'Smart fire sprinkler ESFR early suppression system',
      ],
      description: 'Built for extreme loads and 24/7 robotic fulfillment, this high-throughput logistics complex is an engineering benchmark.',
    },
    {
      title: 'Oceanfront Luxury Towers',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
      location: 'Miami, FL',
      year: '2023',
      budget: '$85.0 Million',
      client: 'Riviera Development Group',
      highlights: [
        'Category 5 hurricane-rated impact structural glazing',
        'Deep post-tensioned marine foundation piles',
        'Rooftop sky garden with private residential helipad',
        'Marine-grade anti-corrosive stainless steel rebar',
      ],
      description: 'Twin 28-story luxury waterfront residences blending coastal aesthetics with military-grade hurricane resistance and private yacht docks.',
    },
    {
      title: 'Silicon Innovation Campus',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1554435493-93422e8220c8?w=1200&q=80',
      location: 'San Francisco, CA',
      year: '2024',
      budget: '$38.4 Million',
      client: 'Apex Quantum Technologies',
      highlights: [
        'Mass timber and cross-laminated timber (CLT) superstructure',
        'Living green biological wall with bio-filtration',
        'Acoustically isolated laboratories & clean rooms',
        'Microgrid powered by rooftop photovoltaic canopies',
      ],
      description: 'Silicon Valley research headquarters featuring biophilic open architecture that fosters creativity and minimizes operational carbon emissions.',
    },
    {
      title: 'Heritage Architectural Restoration',
      category: 'Renovation',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
      location: 'Boston, MA',
      year: '2023',
      budget: '$18.7 Million',
      client: 'Historic Preservation Trust',
      highlights: [
        'Restoration of 19th-century handcrafted masonry facade',
        'Concealed steel portal frames for modern earthquake code',
        'Reclaimed antique oak beam structural enhancement',
        'Subterranean moisture barrier injection treatment',
      ],
      description: 'Preserving over 120 years of architectural heritage while introducing 21st-century thermal envelope efficiency and modern safety codes.',
    },
  ];

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  const styles = {
    section: {
      padding: '120px 0',
      background: '#0a0f1d',
      position: 'relative',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 24px',
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px',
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
      marginBottom: '16px',
    },
    headingHighlight: {
      color: '#eab308',
    },
    subHeading: {
      fontSize: '1.05rem',
      color: 'rgba(255,255,255,0.6)',
      maxWidth: '600px',
      margin: '0 auto',
      lineHeight: 1.7,
    },
    filterRow: {
      display: 'flex',
      justifyContent: 'center',
      gap: '10px',
      marginBottom: '40px',
      flexWrap: 'wrap',
    },
    filterBtn: (active) => ({
      padding: '9px 20px',
      borderRadius: '50px',
      border: 'none',
      background: active ? 'linear-gradient(135deg, #eab308, #ca8a04)' : 'rgba(255,255,255,0.06)',
      color: active ? '#0a0f1d' : 'rgba(255,255,255,0.7)',
      fontWeight: active ? 700 : 500,
      fontSize: '0.85rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      whiteSpace: 'nowrap',
      flexShrink: 0,
    }),
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
      gap: '24px',
    },
    card: {
      position: 'relative',
      borderRadius: '20px',
      overflow: 'hidden',
      cursor: 'pointer',
      border: '1px solid rgba(255,255,255,0.08)',
      background: '#151e33',
    },
    cardImage: {
      width: '100%',
      height: '320px',
      objectFit: 'cover',
      display: 'block',
      transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    cardOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to top, rgba(10,15,29,0.95) 0%, rgba(10,15,29,0.4) 50%, transparent 100%)',
      transition: 'all 0.4s ease',
    },
    cardContent: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: '24px 20px',
      transition: 'transform 0.4s ease',
    },
    cardCategory: {
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: '50px',
      background: 'rgba(234, 179, 8, 0.2)',
      color: '#eab308',
      fontSize: '0.72rem',
      fontWeight: 600,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      marginBottom: '8px',
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      color: '#fff',
      marginBottom: '6px',
    },
    cardMeta: {
      display: 'flex',
      gap: '14px',
      fontSize: '0.82rem',
      color: 'rgba(255,255,255,0.6)',
      flexWrap: 'wrap',
    },
    cardArrow: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: 0,
      transform: 'translateY(10px)',
      transition: 'all 0.4s ease',
      boxShadow: '0 4px 15px rgba(234,179,8,0.4)',
    },
    modalOverlay: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.88)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      zIndex: 2500,
    },
    modalCard: {
      background: '#0f172a',
      borderRadius: '24px',
      border: '1px solid rgba(234,179,8,0.3)',
      maxWidth: '720px',
      width: '100%',
      maxHeight: '90vh',
      overflowY: 'auto',
      position: 'relative',
      boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
    },
    modalClose: {
      position: 'absolute',
      top: '14px',
      right: '14px',
      background: 'rgba(0,0,0,0.65)',
      border: 'none',
      color: '#fff',
      borderRadius: '50%',
      width: '36px',
      height: '36px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      zIndex: 10,
    },
  };

  return (
    <section id="projects" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} data-aos="fade-up" data-aos-duration="800">
          <div style={styles.sectionTag}>
            <div style={styles.tagLine} />
            Our Projects
            <div style={styles.tagLine} />
          </div>
          <h2 style={styles.heading}>
            Featured <span style={styles.headingHighlight}>Masterpieces</span>
          </h2>
          <p style={styles.subHeading}>
            Explore our state-of-the-art construction projects built with craftsmanship, modern safety standards, and sustainable design.
          </p>
        </div>

        <div className="projects-filter-row" style={styles.filterRow} data-aos="fade-up" data-aos-delay="200">
          {filters.map((f) => (
            <button
              key={f}
              style={styles.filterBtn(activeFilter === f)}
              onClick={() => setActiveFilter(f)}
              onMouseEnter={(e) => {
                if (activeFilter !== f) {
                  e.target.style.background = 'rgba(234,179,8,0.15)';
                  e.target.style.color = '#eab308';
                }
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== f) {
                  e.target.style.background = 'rgba(255,255,255,0.06)';
                  e.target.style.color = 'rgba(255,255,255,0.7)';
                }
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid" style={styles.grid}>
          {filtered.map((project, i) => (
            <div
              key={project.title}
              style={styles.card}
              data-aos="zoom-in"
              data-aos-duration="800"
              data-aos-delay={i * 80}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector('img');
                const arrow = e.currentTarget.querySelector('.project-arrow');
                if (img) img.style.transform = 'scale(1.08)';
                if (arrow) {
                  arrow.style.opacity = '1';
                  arrow.style.transform = 'translateY(0)';
                }
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector('img');
                const arrow = e.currentTarget.querySelector('.project-arrow');
                if (img) img.style.transform = 'scale(1)';
                if (arrow) {
                  arrow.style.opacity = '0';
                  arrow.style.transform = 'translateY(10px)';
                }
              }}
            >
              <img src={project.image} alt={project.title} className="project-card-image" style={styles.cardImage} />
              <div style={styles.cardOverlay} />
              <div style={styles.cardContent}>
                <div style={styles.cardCategory}>{project.category}</div>
                <h3 style={styles.cardTitle}>{project.title}</h3>
                <div style={styles.cardMeta}>
                  <span>📍 {project.location}</span>
                  <span>📅 {project.year}</span>
                </div>
              </div>
              <div className="project-arrow" style={styles.cardArrow}>
                <ArrowUpRight size={20} color="#0a0f1d" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div style={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div className="responsive-modal-content" style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button
              style={styles.modalClose}
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div style={{ position: 'relative', height: '240px' }}>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{ position: 'absolute', bottom: '14px', left: '18px' }}>
                <span style={{ background: '#eab308', color: '#0a0f1d', padding: '5px 12px', borderRadius: '50px', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase' }}>
                  {selectedProject.category}
                </span>
              </div>
            </div>

            <div style={{ padding: '24px 20px' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#fff', fontWeight: 800, marginBottom: '10px' }}>
                {selectedProject.title}
              </h3>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#eab308', fontSize: '0.85rem' }}>
                  <MapPin size={16} /> {selectedProject.location}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
                  <Calendar size={16} /> {selectedProject.year}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '0.85rem', fontWeight: 700 }}>
                  <ShieldCheck size={16} /> Budget: {selectedProject.budget}
                </div>
              </div>

              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '20px' }}>
                {selectedProject.description}
              </p>

              <h4 style={{ color: '#fff', fontSize: '0.92rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Engineering Milestones:
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                {selectedProject.highlights.map((h, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <CheckCircle size={16} color="#eab308" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem' }}>{h}</span>
                  </div>
                ))}
              </div>

              <button
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                  color: '#0a0f1d',
                  padding: '14px',
                  borderRadius: '12px',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  boxShadow: '0 8px 25px rgba(234,179,8,0.35)',
                }}
                onClick={() => {
                  setSelectedProject(null);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Inquire About A Similar Build
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
