import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Work', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1000,
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          padding: scrolled ? '0.85rem 0' : '1.5rem 0',
          backgroundColor: scrolled || mobileMenuOpen ? 'rgba(245, 244, 240, 0.96)' : 'transparent',
          backdropFilter: scrolled || mobileMenuOpen ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(13, 13, 13, 0.12)' : '1px solid transparent'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label="Sparkl Studio Home"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
              letterSpacing: '-0.04em',
              color: 'var(--text-primary)',
              textDecoration: 'none'
            }}
          >
            SPARKL
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent)',
              display: 'inline-block'
            }} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation" className="desktop-nav" style={{ display: 'none', alignItems: 'center', gap: '2.5rem' }}>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path || (link.path === '/work' && location.pathname.startsWith('/work'));
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                    position: 'relative',
                    padding: '0.25rem 0',
                    textDecoration: 'none'
                  }}
                  className="nav-link-item"
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA Button & Mobile Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a
              href="https://cal.com/soaham-chakraborty/studiosparkl"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary desktop-btn-cta"
              style={{
                fontSize: '0.8rem',
                padding: '0.65rem 1.1rem',
                minHeight: '40px'
              }}
            >
              <span>Start a project</span>
              <ArrowUpRight size={15} />
            </a>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="mobile-toggle"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.6rem',
                minWidth: '44px',
                minHeight: '44px',
                color: 'var(--text-primary)'
              }}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay Menu Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'var(--bg-primary)',
            zIndex: 999,
            padding: '6rem 1.5rem 2.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border-color)',
            overflowY: 'auto'
          }}
        >
          <nav aria-label="Mobile Navigation" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {navLinks.map((link, idx) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 8vw, 3rem)',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: location.pathname === link.path ? 'var(--accent)' : 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid var(--border-color)'
                }}
              >
                <span>0{idx + 1} — {link.name}</span>
                <ArrowUpRight size={28} color="var(--accent)" />
              </Link>
            ))}

            <a
              href="https://cal.com/soaham-chakraborty/studiosparkl"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{
                marginTop: '1.5rem',
                width: '100%',
                justifyContent: 'center',
                padding: '1rem'
              }}
            >
              <span>Book Discovery Call (Cal.com)</span>
              <ArrowUpRight size={18} />
            </a>
          </nav>

          <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Sparkl Studio © 2026 • Independent Design Studio
            </p>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .desktop-btn-cta {
            display: none !important;
          }
        }
        .nav-link-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background-color: var(--accent);
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-link-item:hover::after {
          width: 100%;
        }
      `}</style>
    </>
  );
}
