import { useState } from 'react';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const contactInfo = [
    { icon: MapPin, title: 'Visit Headquarters', info: '123 Construction Ave, New York, NY 10001', color: '#eab308' },
    { icon: Phone, title: 'Direct Hotline', info: '+1 (555) 123-4567', color: '#38bdf8' },
    { icon: Mail, title: 'Inquiries & Bids', info: 'info@buildcraft.com', color: '#10b981' },
    { icon: Clock, title: 'Operating Hours', info: 'Mon - Fri: 8:00 AM - 6:00 PM', color: '#f97316' },
  ];

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.12)',
    background: 'rgba(255,255,255,0.04)',
    color: '#fff',
    fontSize: '16px', // 16px prevents iOS zoom on focus
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  };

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
      marginBottom: '60px',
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
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
      gap: '40px',
      alignItems: 'start',
    },
    infoCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
    },
    infoCard: {
      padding: '24px 20px',
      borderRadius: '16px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.06)',
      transition: 'all 0.3s ease',
    },
    infoIcon: (color) => ({
      width: '44px',
      height: '44px',
      borderRadius: '12px',
      background: `${color}15`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '14px',
    }),
    infoTitle: {
      fontSize: '0.95rem',
      fontWeight: 700,
      color: '#fff',
      marginBottom: '6px',
    },
    infoText: {
      fontSize: '0.85rem',
      color: 'rgba(255,255,255,0.55)',
      lineHeight: 1.5,
    },
    form: {
      padding: '36px 32px',
      borderRadius: '24px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
    },
    formTitle: {
      fontSize: '1.45rem',
      fontWeight: 700,
      color: '#fff',
      marginBottom: '8px',
    },
    formSubtitle: {
      fontSize: '0.9rem',
      color: 'rgba(255,255,255,0.5)',
      marginBottom: '28px',
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '16px',
      marginBottom: '16px',
    },
    fieldGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      fontSize: '0.85rem',
      fontWeight: 600,
      color: 'rgba(255,255,255,0.7)',
      marginBottom: '8px',
    },
    submitBtn: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      background: submitted
        ? 'linear-gradient(135deg, #10b981, #059669)'
        : 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: submitted ? '#fff' : '#0a0f1d',
      padding: '16px 28px',
      borderRadius: '12px',
      border: 'none',
      fontWeight: 700,
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '8px',
    },
    successMsg: {
      textAlign: 'center',
      color: '#10b981',
      fontSize: '0.95rem',
      marginTop: '12px',
      fontWeight: 600,
    },
  };

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} data-aos="fade-up" data-aos-duration="800">
          <div style={styles.sectionTag}>
            <div style={styles.tagLine} />
            Contact Us
            <div style={styles.tagLine} />
          </div>
          <h2 style={styles.heading}>
            Let&apos;s Build Something <span style={styles.headingHighlight}>Legendary</span>
          </h2>
          <p style={styles.subHeading}>
            Ready to bring your commercial, residential, or industrial architectural project to life? Contact our engineering team today.
          </p>
        </div>

        <div className="contact-grid" style={styles.grid}>
          <div>
            <div className="contact-info-cards" style={styles.infoCards} data-aos="fade-right" data-aos-duration="800">
              {contactInfo.map((info, i) => (
                <div
                  key={i}
                  style={styles.infoCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${info.color}44`;
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={styles.infoIcon(info.color)}>
                    <info.icon size={22} color={info.color} />
                  </div>
                  <div style={styles.infoTitle}>{info.title}</div>
                  <div style={styles.infoText}>{info.info}</div>
                </div>
              ))}
            </div>
          </div>

          <form className="contact-form" style={styles.form} onSubmit={handleSubmit} data-aos="fade-left" data-aos-duration="800">
            <h3 style={styles.formTitle}>Request Project Consultation</h3>
            <p style={styles.formSubtitle}>Receive a free feasibility assessment and preliminary estimate within 24 hours.</p>

            <div className="contact-form-row" style={styles.formRow}>
              <div>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#eab308'; e.target.style.boxShadow = '0 0 0 3px rgba(234,179,8,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
              <div>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#eab308'; e.target.style.boxShadow = '0 0 0 3px rgba(234,179,8,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
            </div>

            <div className="contact-form-row" style={styles.formRow}>
              <div>
                <label style={styles.label}>Phone Number</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#eab308'; e.target.style.boxShadow = '0 0 0 3px rgba(234,179,8,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
              <div>
                <label style={styles.label}>Sector of Interest</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  required
                  style={{ ...inputStyle, cursor: 'pointer', appearance: 'auto' }}
                  onFocus={(e) => { e.target.style.borderColor = '#eab308'; e.target.style.boxShadow = '0 0 0 3px rgba(234,179,8,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.boxShadow = 'none'; }}
                >
                  <option value="" style={{ background: '#111827' }}>Select project type</option>
                  <option value="commercial" style={{ background: '#111827' }}>Commercial Construction</option>
                  <option value="residential" style={{ background: '#111827' }}>Residential Building</option>
                  <option value="renovation" style={{ background: '#111827' }}>Renovation &amp; Remodeling</option>
                  <option value="interior" style={{ background: '#111827' }}>Interior Fit-out</option>
                  <option value="architecture" style={{ background: '#111827' }}>Architecture &amp; Planning</option>
                  <option value="green" style={{ background: '#111827' }}>Green Sustainable Building</option>
                </select>
              </div>
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Project Scope &amp; Brief</label>
              <textarea
                placeholder="Tell us about location, square footage, budget, or architectural timeline..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows="4"
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={(e) => { e.target.style.borderColor = '#eab308'; e.target.style.boxShadow = '0 0 0 3px rgba(234,179,8,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            <button
              type="submit"
              style={styles.submitBtn}
              onMouseEnter={(e) => {
                if (!submitted) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(234,179,8,0.35)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {submitted ? '✓ Consultation Requested!' : <><Send size={18} /> Submit Consultation Request</>}
            </button>
            {submitted && <p style={styles.successMsg}>Thank you! Our engineering team will contact you shortly.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
