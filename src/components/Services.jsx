import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';

export default function Services({ onOpenContact }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const services = [
    {
      number: '01',
      title: 'Brand Identity',
      summary: 'Logos, visual systems, typography, color systems and brand guidelines.',
      deliverables: [
        'Logo & Icon Marks',
        'Visual Identity Systems',
        'Typography Frameworks',
        'Color Systems & Palettes',
        'Comprehensive Brand Guidelines'
      ]
    },
    {
      number: '02',
      title: 'Digital Design',
      summary: 'Websites, landing pages, interfaces and digital experiences.',
      deliverables: [
        'High-End Web Applications',
        'Landing Pages & Microsites',
        'User Interfaces (UI/UX)',
        'Design Systems & UI Kits',
        'Interactive Prototypes'
      ]
    },
    {
      number: '03',
      title: 'Social & Content',
      summary: 'Social media systems, campaign visuals, thumbnails, posts and creative direction.',
      deliverables: [
        'Social Media Templates',
        'Campaign Art Direction',
        'Launch Asset Suites',
        'Content Visual Systems',
        'Custom Graphic Assets'
      ]
    },
    {
      number: '04',
      title: 'Creative Direction',
      summary: 'Turning ideas into coherent visual worlds.',
      deliverables: [
        'Art & Design Direction',
        'Brand Positioning & Narrative',
        'Visual Strategy',
        'Product & Editorial Direction',
        'Creative Consulting'
      ]
    },
    {
      number: '05',
      title: 'Motion & Visuals',
      summary: 'Motion graphics, launch visuals and dynamic brand assets.',
      deliverables: [
        '2D & 3D Motion Graphics',
        'Brand Reveal Animations',
        'Launch Videos & Teasers',
        'Interactive Web Animations',
        'Dynamic Asset Libraries'
      ]
    }
  ];

  return (
    <section id="services" style={{ padding: '8rem 0', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', marginBottom: '5rem', alignItems: 'end' }}>
          <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 7' } }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
              02 // CAPABILITIES
            </div>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
              WHAT WE DO
            </h2>
          </div>
          <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 5' } }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
              We build coherent, sharp visual ecosystems for modern brands looking to stand out.
            </p>
          </div>
        </div>

        {/* Accordion Service List */}
        <div style={{ borderTop: '1px solid var(--border-color)' }}>
          {services.map((service, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={service.number}
                onClick={() => setActiveIndex(isOpen ? null : index)}
                style={{
                  borderBottom: '1px solid var(--border-color)',
                  transition: 'background-color 0.3s ease',
                  backgroundColor: isOpen ? 'var(--bg-secondary)' : 'transparent',
                  padding: '2rem 0',
                  cursor: 'pointer'
                }}
                className="service-row"
              >
                <div style={{ padding: '0 1rem' }}>
                  {/* Top Row Title & Toggle */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: '1.25rem',
                          color: isOpen ? 'var(--accent)' : 'var(--text-tertiary)',
                          transition: 'color 0.3s ease'
                        }}
                      >
                        {service.number}
                      </span>
                      <h3
                        style={{
                          fontSize: 'clamp(1.75rem, 3.5vw, 3.2rem)',
                          color: 'var(--text-primary)',
                          margin: 0,
                          textTransform: 'uppercase'
                        }}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: isOpen ? 'var(--text-primary)' : 'transparent',
                        color: isOpen ? 'var(--bg-primary)' : 'var(--text-primary)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </div>

                  {/* Summary string visible when closed */}
                  {!isOpen && (
                    <p style={{ marginTop: '0.75rem', marginLeft: '4rem', fontSize: '1rem', color: 'var(--text-secondary)' }}>
                      {service.summary}
                    </p>
                  )}

                  {/* Expandable Content Panel */}
                  {isOpen && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(12, 1fr)',
                        gap: '2rem',
                        marginTop: '2rem',
                        paddingTop: '2rem',
                        borderTop: '1px solid var(--border-color)',
                        animation: 'fadeInAccordion 0.4s var(--ease-out-expo)'
                      }}
                    >
                      <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }}>
                        <p style={{ fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.6 }}>
                          {service.summary}
                        </p>
                        <a
                          href="https://cal.com/soaham-chakraborty/studiosparkl"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="btn-primary"
                          style={{ marginTop: '2rem', fontSize: '0.85rem', display: 'inline-flex' }}
                        >
                          <span>Request {service.title}</span>
                          <ArrowUpRight size={16} />
                        </a>
                      </div>

                      <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }}>
                        <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '1rem' }}>
                          CORE DELIVERABLES
                        </h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          {service.deliverables.map((item, i) => (
                            <li
                              key={i}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                fontSize: '1rem',
                                color: 'var(--text-primary)',
                                fontWeight: 600
                              }}
                            >
                              <span style={{ width: '5px', height: '5px', backgroundColor: 'var(--accent)', borderRadius: '50%' }} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes fadeInAccordion {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
