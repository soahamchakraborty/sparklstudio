import React, { useState } from 'react';
import SEO from '../components/SEO';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    building: '',
    budget: '$25k - $50k'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Start a Project — Sparkl Studio"
        description="Tell us about your brand, timeline, and goals. Let's make your visual identity and digital experience impossible to ignore."
        path="/contact"
      />
      <main id="main-content" style={{ paddingTop: '9rem', paddingBottom: '8rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4rem', alignItems: 'start' }}>
            {/* Left Column: Heading & Contact Metadata */}
            <div style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                INITIATE // PROJECT BRIEF
              </div>

              <h1 style={{ fontSize: 'clamp(2.8rem, 5.5vw, 6rem)', lineHeight: 0.92, textTransform: 'uppercase', marginBottom: '2rem' }}>
                LET'S MAKE<br />
                <span className="editorial-italic" style={{ fontWeight: 400, color: 'var(--accent)' }}>
                  SOMETHING GOOD.
                </span>
              </h1>

              <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '3rem' }}>
                Have an ambitious brand, product, or digital project in mind? Tell us what you are building and we will respond within 24 hours.
              </p>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>
                  SCHEDULE A CALL (CAL.COM)
                </h2>
                <a
                  href="https://cal.com/soaham-chakraborty/studiosparkl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ display: 'inline-flex', marginTop: '0.5rem' }}
                >
                  <span>Book Discovery Call</span>
                  <ArrowUpRight size={18} />
                </a>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>
                  DIRECT EMAIL INQUIRIES
                </h2>
                <a href="mailto:studiosparkl@outlook.com" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', textDecoration: 'none' }}>
                  studiosparkl@outlook.com
                </a>
              </div>
            </div>

            {/* Right Column: Brief Builder Form */}
            <div style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } }}>
              {!submitted ? (
                <form onSubmit={handleSubmit} style={{ backgroundColor: 'var(--bg-secondary)', padding: 'clamp(2rem, 4vw, 3.5rem)', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }}>
                      <label htmlFor="name-input" style={labelStyle}>YOUR NAME *</label>
                      <input
                        id="name-input"
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={inputStyle}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }}>
                      <label htmlFor="email-input" style={labelStyle}>EMAIL ADDRESS *</label>
                      <input
                        id="email-input"
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }}>
                      <label htmlFor="company-input" style={labelStyle}>COMPANY / ORGANIZATION</label>
                      <input
                        id="company-input"
                        type="text"
                        placeholder="Acme Tech"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        style={inputStyle}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }}>
                      <label htmlFor="budget-select" style={labelStyle}>ESTIMATED BUDGET</label>
                      <select
                        id="budget-select"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        style={inputStyle}
                      >
                        <option value="$10k - $25k">$10k - $25k</option>
                        <option value="$25k - $50k">$25k - $50k</option>
                        <option value="$50k - $100k">$50k - $100k</option>
                        <option value="$100k+">$100k+</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <label htmlFor="brief-textarea" style={labelStyle}>WHAT ARE YOU BUILDING? *</label>
                    <textarea
                      id="brief-textarea"
                      required
                      rows={5}
                      placeholder="Tell us about your brand vision, goals, and desired deliverables..."
                      value={formData.building}
                      onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1.2rem' }}>
                    <span>Submit brief</span>
                    <ArrowUpRight size={20} />
                  </button>
                </form>
              ) : (
                <div style={{ padding: '4rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                  <CheckCircle2 size={64} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
                  <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textTransform: 'uppercase' }}>BRIEF RECEIVED</h2>
                  <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '480px', margin: '0 auto 2.5rem auto' }}>
                    Thank you, {formData.name}. We review every project brief within 24 hours and will reach out to schedule an introduction call.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="btn-secondary">
                    <span>Submit another brief</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.75rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  marginBottom: '0.5rem',
  color: 'var(--text-secondary)'
};

const inputStyle = {
  width: '100%',
  padding: '1rem 1.25rem',
  backgroundColor: 'var(--bg-primary)',
  border: '1px solid var(--border-color)',
  borderRadius: '0px',
  fontSize: '1rem',
  fontFamily: 'var(--font-sans)',
  color: 'var(--text-primary)',
  transition: 'border-color 0.3s ease'
};
