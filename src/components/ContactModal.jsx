import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      const scriptUrl = 'https://tally.so/widgets/embed.js';
      if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
        const script = document.createElement('script');
        script.src = scriptUrl;
        script.async = true;
        document.body.appendChild(script);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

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
          padding: 'clamp(2rem, 4vw, 3.5rem)',
          border: '1px solid var(--border-color)',
          position: 'relative',
          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            padding: '0.5rem',
            color: 'var(--text-primary)',
            cursor: 'pointer'
          }}
          aria-label="Close form"
        >
          <X size={28} />
        </button>

        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
            07 // START A PROJECT
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 0.95, textTransform: 'uppercase', marginBottom: '1.5rem' }}>
            LET'S MAKE<br />
            <span className="editorial-italic" style={{ fontWeight: 400, color: 'var(--accent)' }}>SOMETHING GOOD.</span>
          </h2>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <a
              href="https://cal.com/soaham-chakraborty/studiosparkl"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ fontSize: '0.85rem' }}
            >
              <span>Or Book Call via Cal.com</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Embedded Tally Form */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', border: '1px solid var(--border-color)' }}>
            <iframe
              data-tally-src="https://tally.so/embed/WObWZe?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              src="https://tally.so/embed/WObWZe?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              loading="lazy"
              width="100%"
              height="550"
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
              title="Sparkl Project Brief"
              style={{ border: 'none', backgroundColor: 'transparent' }}
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
