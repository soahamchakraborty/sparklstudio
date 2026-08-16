import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO
        title="404 Page Not Found — Sparkl Studio"
        description="The requested page could not be found in the Sparkl studio archive."
        path="/404"
      />
      <main
        id="main-content"
        style={{
          minHeight: '85vh',
          paddingTop: '12rem',
          paddingBottom: '8rem',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="container">
          <div style={{ maxWidth: '900px' }}>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: 'var(--accent)',
                textTransform: 'uppercase',
                marginBottom: '1.5rem'
              }}
            >
              404 // ENTRY NOT FOUND
            </div>

            <h1
              style={{
                fontSize: 'clamp(3.5rem, 9vw, 9.5rem)',
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                textTransform: 'uppercase',
                marginBottom: '2rem'
              }}
            >
              PAGE NOT<br />
              <span className="editorial-italic" style={{ fontWeight: 400, color: 'var(--accent)' }}>
                FOUND.
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
                marginBottom: '3.5rem',
                maxWidth: '620px'
              }}
            >
              The page you are looking for has been moved, renamed, or does not exist in our studio archive.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <Link to="/" className="btn-primary">
                <ArrowLeft size={18} />
                <span>Return to Home</span>
              </Link>

              <Link to="/work" className="btn-secondary">
                <span>View Selected Work</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
