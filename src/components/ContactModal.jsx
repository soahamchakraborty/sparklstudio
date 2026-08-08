import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    building: '',
    budget: '$25k - $50k'
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', company: '', building: '', budget: '$25k - $50k' });
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(13, 13, 13, 0.92)',
        backdropFilter: 'blur(16px)',
        zIndex: 3000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)',
          maxWidth: '840px',
          width: '100%',
          padding: 'clamp(2rem, 5vw, 4rem)',
          border: '1px solid var(--border-color)',
          position: 'relative',
          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '2rem',
            right: '2rem',
            padding: '0.5rem',
            color: 'var(--text-primary)',
            cursor: 'pointer'
          }}
          aria-label="Close form"
        >
          <X size={28} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
              07 // START A PROJECT
            </div>

            <h2 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4.2rem)', lineHeight: 0.95, textTransform: 'uppercase', marginBottom: '2.5rem' }}>
              LET'S MAKE<br />
              <span className="editorial-italic" style={{ fontWeight: 400, color: 'var(--accent)' }}>SOMETHING GOOD.</span>
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
                <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }} className="form-group">
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={inputStyle}
                  />
                </div>

                <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }} className="form-group">
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
                <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }} className="form-group">
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Acme Tech"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    style={inputStyle}
                  />
                </div>

                <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }} className="form-group">
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                    Estimated Budget
                  </label>
                  <select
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

              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                  What are you building? *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your brand, timeline, and vision..."
                  value={formData.building}
                  onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '1.2rem', fontSize: '1rem', justifyContent: 'center' }}>
                <span>Submit brief →</span>
              </button>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <CheckCircle2 size={64} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
            <h3 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>MESSAGE RECEIVED.</h3>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 2.5rem auto' }}>
              Thank you, {formData.name || 'friend'}. We review every project brief within 24 hours and will reach out to schedule an introduction call.
            </p>
            <button onClick={handleReset} className="btn-secondary">
              <span>Back to site</span>
            </button>
          </div>
        )}
      </div>

      <style>{`
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
          outline: none;
          border-color: var(--text-primary) !important;
          background-color: #FFF !important;
        }
      `}</style>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '1rem 1.25rem',
  backgroundColor: 'var(--bg-secondary)',
  border: '1px solid var(--border-color)',
  borderRadius: '0px',
  fontSize: '1rem',
  fontFamily: 'var(--font-sans)',
  color: 'var(--text-primary)',
  transition: 'border-color 0.3s ease, background-color 0.3s ease'
};
