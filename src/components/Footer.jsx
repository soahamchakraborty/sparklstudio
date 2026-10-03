import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        paddingTop: '5rem',
        paddingBottom: '2.5rem',
        borderTop: '1px solid var(--border-color)'
      }}
    >
      <div className="container">
        <div className="grid-12" style={{ marginBottom: '4.5rem' }}>
          {/* Brand & Mission Statement */}
          <div className="col-12 col-lg-6">
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 'clamp(3.5rem, 9vw, 10rem)',
                  lineHeight: 0.85,
                  letterSpacing: '-0.04em',
                  marginBottom: '1.25rem'
                }}
              >
                SPARKL
              </h2>
            </Link>

            <p
              style={{
                fontSize: 'clamp(1.1rem, 2.2vw, 1.6rem)',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                marginBottom: '1.75rem'
              }}
            >
              DESIGN FOR THE <span className="editorial-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>BOLD & CURIOUS.</span>
            </p>

            {/* Timezone Clock Widget */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 1rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', fontSize: '0.8rem', fontWeight: 700, flexWrap: 'wrap' }}>
              <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent)', borderRadius: '50%' }} />
              <span>PARIS / NEW YORK / TOKYO</span>
              <span style={{ color: 'var(--text-tertiary)' }}>•</span>
              <span style={{ fontFamily: 'monospace', color: 'var(--text-primary)' }}>{time || '20:11:35'}</span>
            </div>
          </div>

          {/* Nav & Socials */}
          <div className="col-12 col-lg-6">
            <div className="grid-12">
              <div className="col-6 col-md-6">
                <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-tertiary)', marginBottom: '1.25rem' }}>
                  NAVIGATION
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem', padding: 0 }}>
                  {[
                    { name: 'Work Index', path: '/work', external: false },
                    { name: 'Services', path: '/services', external: false },
                    { name: 'About Studio', path: '/about', external: false },
                    { name: 'Start a Project (Cal.com)', path: 'https://cal.com/soaham-chakraborty/studiosparkl', external: true },
                    { name: 'Contact Brief', path: '/contact', external: false },
                  ].map((link) => (
                    <li key={link.name}>
                      {link.external ? (
                        <a
                          href={link.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: '1rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            color: 'var(--text-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            textDecoration: 'none'
                          }}
                        >
                          {link.name}
                          <ArrowUpRight size={14} color="var(--accent)" />
                        </a>
                      ) : (
                        <Link
                          to={link.path}
                          style={{
                            fontSize: '1rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            color: 'var(--text-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            textDecoration: 'none'
                          }}
                        >
                          {link.name}
                          <ArrowUpRight size={14} color="var(--accent)" />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-6 col-md-6">
                <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-tertiary)', marginBottom: '1.25rem' }}>
                  CONNECT
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem', padding: 0 }}>
                  {[
                    { name: 'Instagram', url: 'https://www.instagram.com/studiosparkl/' },
                    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/sparklstudio/' },
                    { name: 'Behance', url: 'https://www.behance.net/studiosparkl' }
                  ].map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '1rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          color: 'var(--text-primary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          textDecoration: 'none'
                        }}
                      >
                        {social.name}
                        <ArrowUpRight size={14} />
                      </a>
                    </li>
                  ))}
                </ul>

                <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-tertiary)', marginBottom: '0.4rem' }}>
                  DIRECT INQUIRIES
                </h3>
                <a
                  href="mailto:studiosparkl@outlook.com"
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: 'var(--accent)',
                    textDecoration: 'none',
                    wordBreak: 'break-all'
                  }}
                >
                  studiosparkl@outlook.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Footer Bar */}
        <div
          style={{
            paddingTop: '2rem',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)'
          }}
        >
          <div>
            © 2026 Sparkl Studio. Independent design studio.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            <span>Made with intent.</span>
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%' }} />
          </div>
        </div>
      </div>
    </footer>
  );
}
