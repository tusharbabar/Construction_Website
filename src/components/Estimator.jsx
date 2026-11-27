import { useState, useId } from 'react';
import { Calculator, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const Estimator = () => {
  const sqftInputId = useId();
  const [projectType, setProjectType] = useState('commercial');
  const [sqft, setSqft] = useState(2500);
  const [tier, setTier] = useState('premium');
  const [addons, setAddons] = useState({
    solar: true,
    smartHome: false,
    landscaping: true,
    interiorDesign: false,
  });

  const baseRates = {
    residential: { standard: 160, premium: 240, luxury: 380, timePerSqft: 0.05 },
    commercial: { standard: 210, premium: 320, luxury: 490, timePerSqft: 0.04 },
    renovation: { standard: 90, premium: 150, luxury: 260, timePerSqft: 0.03 },
    interior: { standard: 65, premium: 110, luxury: 195, timePerSqft: 0.02 },
  };

  const addonPrices = {
    solar: 18500,
    smartHome: 12000,
    landscaping: 15000,
    interiorDesign: 9500,
  };

  const toggleAddon = (key) => {
    setAddons((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentRate = baseRates[projectType][tier];
  let calculatedCost = sqft * currentRate;
  Object.keys(addons).forEach((k) => {
    if (addons[k]) calculatedCost += addonPrices[k];
  });

  const minCost = Math.round(calculatedCost * 0.95);
  const maxCost = Math.round(calculatedCost * 1.15);
  const estimatedMonths = Math.max(2, Math.round(sqft * baseRates[projectType].timePerSqft + 2));

  const handleBookEstimate = () => {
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
      marginBottom: '50px',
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
      maxWidth: '650px',
      margin: '0 auto',
      lineHeight: 1.7,
    },
    cardWrapper: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 500px), 1fr))',
      gap: '32px',
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '24px',
      padding: '36px',
      backdropFilter: 'blur(16px)',
      boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
    },
    controlsCol: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    label: {
      display: 'block',
      fontSize: '0.9rem',
      fontWeight: 600,
      color: '#fff',
      marginBottom: '10px',
    },
    pillGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
      gap: '8px',
    },
    pillBtn: (active) => ({
      padding: '11px 12px',
      borderRadius: '12px',
      border: active ? '1px solid #eab308' : '1px solid rgba(255,255,255,0.1)',
      background: active ? 'rgba(234,179,8,0.15)' : 'rgba(255,255,255,0.04)',
      color: active ? '#eab308' : 'rgba(255,255,255,0.7)',
      fontWeight: active ? 700 : 500,
      fontSize: '0.82rem',
      cursor: 'pointer',
      transition: 'all 0.25s ease',
      textAlign: 'center',
    }),
    sliderWrap: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    sliderValue: {
      fontSize: '1.25rem',
      fontWeight: 800,
      color: '#eab308',
    },
    rangeInput: {
      width: '100%',
      accentColor: '#eab308',
      cursor: 'pointer',
      height: '6px',
    },
    addonsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      gap: '10px',
    },
    addonCard: (active) => ({
      padding: '12px',
      borderRadius: '12px',
      border: active ? '1px solid rgba(234,179,8,0.5)' : '1px solid rgba(255,255,255,0.06)',
      background: active ? 'rgba(234,179,8,0.08)' : 'rgba(255,255,255,0.02)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '0.82rem',
      fontWeight: 600,
      color: active ? '#fff' : 'rgba(255,255,255,0.6)',
      transition: 'all 0.2s ease',
    }),
    outputCol: {
      background: 'linear-gradient(135deg, rgba(234,179,8,0.08) 0%, rgba(20,28,48,0.6) 100%)',
      borderRadius: '20px',
      border: '1px solid rgba(234,179,8,0.25)',
      padding: '32px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
    },
    priceTag: {
      fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)',
      fontWeight: 800,
      color: '#eab308',
      lineHeight: 1.1,
      margin: '10px 0',
      letterSpacing: '-1px',
    },
    ctaBtn: {
      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
      color: '#0a0f1d',
      padding: '15px 24px',
      borderRadius: '14px',
      border: 'none',
      fontWeight: 700,
      fontSize: '0.95rem',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      transition: 'all 0.3s ease',
      boxShadow: '0 8px 25px rgba(234,179,8,0.35)',
      marginTop: '20px',
      width: '100%',
    },
  };

  return (
    <section id="estimator" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header} data-aos="fade-up">
          <div style={styles.sectionTag}>
            <div style={styles.tagLine} />
            Instant Cost Calculator
            <div style={styles.tagLine} />
          </div>
          <h2 style={styles.heading}>
            Calculate Your <span style={styles.headingHighlight}>Project Budget</span>
          </h2>
          <p style={styles.subHeading}>
            Get a real-time transparent estimate based on current construction material, labor costs, and architectural standards.
          </p>
        </div>

        <div className="estimator-wrapper" style={styles.cardWrapper} data-aos="fade-up" data-aos-delay="150">
          <div style={styles.controlsCol}>
            {/* 1. Project Type */}
            <div>
              <span style={styles.label}>1. Select Project Sector</span>
              <div className="estimator-pills" style={styles.pillGrid}>
                {[
                  { id: 'commercial', label: 'Commercial' },
                  { id: 'residential', label: 'Residential' },
                  { id: 'renovation', label: 'Renovation' },
                  { id: 'interior', label: 'Interior Fit-out' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    style={styles.pillBtn(projectType === item.id)}
                    onClick={() => setProjectType(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Square Footage */}
            <div style={styles.sliderWrap}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label htmlFor={sqftInputId} style={styles.label}>2. Total Area (sq ft)</label>
                <span style={styles.sliderValue}>{sqft.toLocaleString()} sq ft</span>
              </div>
              <input
                id={sqftInputId}
                type="range"
                min="500"
                max="20000"
                step="250"
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                style={styles.rangeInput}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>
                <span>500 sq ft</span>
                <span>10k sq ft</span>
                <span>20k+ sq ft</span>
              </div>
            </div>

            {/* 3. Build Quality Tier */}
            <div>
              <span style={styles.label}>3. Finish &amp; Material Quality Tier</span>
              <div className="estimator-pills" style={styles.pillGrid}>
                {[
                  { id: 'standard', label: 'Standard Code' },
                  { id: 'premium', label: 'Premium Architectural' },
                  { id: 'luxury', label: 'Ultra Luxury Bespoke' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    style={styles.pillBtn(tier === item.id)}
                    onClick={() => setTier(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Addon Features */}
            <div>
              <span style={styles.label}>4. Optional Infrastructure Upgrades</span>
              <div style={styles.addonsGrid}>
                {[
                  { key: 'solar', label: 'Solar Energy & Battery' },
                  { key: 'smartHome', label: 'Smart IoT Automation' },
                  { key: 'landscaping', label: 'Architectural Landscaping' },
                  { key: 'interiorDesign', label: 'Custom Furnishings' },
                ].map((addon) => (
                  <div
                    key={addon.key}
                    style={styles.addonCard(addons[addon.key])}
                    onClick={() => toggleAddon(addon.key)}
                  >
                    <CheckCircle2
                      size={16}
                      color={addons[addon.key] ? '#eab308' : 'rgba(255,255,255,0.3)'}
                    />
                    <span>{addon.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Result Output Card */}
          <div className="estimator-output" style={styles.outputCol}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#eab308', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                <Sparkles size={15} /> Estimated Budget Window
              </div>
              <div className="estimator-price" style={styles.priceTag}>
                ${minCost.toLocaleString()} - ${maxCost.toLocaleString()}
              </div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Based on <strong>{sqft.toLocaleString()} sq ft</strong> of <strong>{tier}</strong> grade {projectType} construction.
              </p>
            </div>

            <div style={{ margin: '20px 0', padding: '14px 0', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
                <span>Estimated Build Duration:</span>
                <strong style={{ color: '#fff' }}>~{estimatedMonths} Months</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
                <span>Permits &amp; Compliance:</span>
                <strong style={{ color: '#10b981' }}>Included 100%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
                <span>Structural Warranty:</span>
                <strong style={{ color: '#eab308' }}>15-Year Guarantee</strong>
              </div>
            </div>

            <div>
              <button
                style={styles.ctaBtn}
                onClick={handleBookEstimate}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 35px rgba(234,179,8,0.45)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(234,179,8,0.35)';
                }}
              >
                <Calculator size={18} /> Request Free On-Site Inspection <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Estimator;
