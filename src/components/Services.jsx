import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';

export default function Services() {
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
    <section id="services" className="section-padding" style={{ borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="grid-12" style={{ marginBottom: '3.5rem', alignItems: 'end' }}>
          <div className="col-12 col-md-7">
            <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              02 // CAPABILITIES
            </div>
            <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 5.5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
              WHAT WE DO
            </h2>
          </div>
          <div className="col-12 col-md-5">
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', margin: 0 }}>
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
                  padding: '1.5rem 0',
                  cursor: 'pointer'
                }}
                className="service-row"
              >
                <div style={{ padding: '0 0.5rem' }}>
                  {/* Top Row Title & Toggle */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: '1rem',
                          color: isOpen ? 'var(--accent)' : 'var(--text-tertiary)',
                          transition: 'color 0.3s ease'
                        }}
                      >
                        {service.number}
                      </span>
                      <h3
                        style={{
                          fontSize: 'clamp(1.35rem, 3.5vw, 3rem)',
                          color: 'var(--text-primary)',
                          margin: 0,
                          textTransform: 'uppercase',
                          wordBreak: 'break-word'
                        }}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        minWidth: '38px',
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
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </div>
                  </div>

                  {/* Summary string visible when closed */}
                  {!isOpen && (
                    <p style={{ marginTop: '0.5rem', marginLeft: '2rem', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                      {service.summary}
                    </p>
                  )}

                  {/* Expandable Content Panel */}
                  {isOpen && (
                    <div
                      className="grid-12"
                      style={{
                        marginTop: '1.5rem',
                        paddingTop: '1.5rem',
                        borderTop: '1px solid var(--border-color)',
                        animation: 'fadeInAccordion 0.4s var(--ease-out-expo)'
                      }}
                    >
                      <div className="col-12 col-md-6">
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.6, margin: 0 }}>
                          {service.summary}
                        </p>
                        <a
                          href="https://cal.com/soaham-chakraborty/studiosparkl"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="btn-primary"
                          style={{ marginTop: '1.5rem', fontSize: '0.85rem', display: 'inline-flex' }}
                        >
                          <span>Request {service.title}</span>
                          <ArrowUpRight size={16} />
                        </a>
                      </div>

                      <div className="col-12 col-md-6">
                        <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '0.75rem' }}>
                          CORE DELIVERABLES
                        </h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: 0 }}>
                          {service.deliverables.map((item, i) => (
                            <li
                              key={i}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.6rem',
                                fontSize: '0.95rem',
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
