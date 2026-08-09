import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import { projectsData } from '../data/projectsData';

export default function WorkIndex() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredProjects = activeFilter === 'ALL'
    ? projectsData
    : projectsData.filter((p) => p.discipline === activeFilter);

  return (
    <>
      <SEO
        title="Selected Work — Sparkl Studio"
        description="Explore selected brand identities, visual systems, digital platforms, and creative direction built by Sparkl design studio."
        path="/work"
      />
      <main id="main-content" style={{ paddingTop: '9rem', paddingBottom: '8rem' }}>
        <div className="container">
          {/* Header */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', marginBottom: '4rem', alignItems: 'end' }}>
            <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 8' } }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                INDEX // PORTFOLIO
              </div>
              <h1 style={{ fontSize: 'clamp(3rem, 7vw, 7.5rem)', lineHeight: 0.92, textTransform: 'uppercase' }}>
                SELECTED<br />WORK
              </h1>
            </div>
            <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 4' } }}>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                A curated selection of visual identities, digital platforms, and art direction built with intent.
              </p>
            </div>
          </div>

          {/* Discipline Filters */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '4rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
            {['ALL', 'BRANDING', 'DIGITAL', 'MOTION'].map((discipline) => (
              <button
                key={discipline}
                onClick={() => setActiveFilter(discipline)}
                style={{
                  padding: '0.6rem 1.25rem',
                  backgroundColor: activeFilter === discipline ? 'var(--text-primary)' : 'var(--bg-secondary)',
                  color: activeFilter === discipline ? 'var(--bg-primary)' : 'var(--text-primary)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                {discipline}
              </button>
            ))}
          </div>

          {/* Asymmetric Portfolio Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4rem 2.5rem' }}>
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                style={{
                  gridColumn: index % 3 === 0 ? 'span 12' : index % 3 === 1 ? 'span 7' : 'span 5',
                  '@media (max-width: 1024px)': { gridColumn: 'span 12' }
                }}
                className="project-archive-item"
              >
                <Link to={`/work/${project.id}`} data-cursor="view" data-cursor-text="VIEW" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: index % 2 === 0 ? '16/10' : '4/3',
                      backgroundColor: 'var(--bg-secondary)',
                      overflow: 'hidden',
                      marginBottom: '1.5rem',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} - ${project.category}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'grayscale(15%)',
                        transition: 'transform 0.8s var(--ease-out-expo), filter 0.5s ease'
                      }}
                      className="project-image"
                    />

                    <div
                      style={{
                        position: 'absolute',
                        top: '1.5rem',
                        left: '1.5rem',
                        padding: '0.4rem 0.8rem',
                        backgroundColor: 'var(--text-primary)',
                        color: 'var(--bg-primary)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '0.85rem'
                      }}
                    >
                      {project.num}
                    </div>

                    <div
                      className="arrow-badge"
                      style={{
                        position: 'absolute',
                        bottom: '1.5rem',
                        right: '1.5rem',
                        width: '48px',
                        height: '48px',
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.4s var(--ease-out-expo), background-color 0.3s ease, color 0.3s ease'
                      }}
                    >
                      <ArrowUpRight size={22} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h2
                      className="project-title"
                      style={{
                        fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                        textTransform: 'uppercase',
                        margin: 0,
                        transition: 'color 0.3s ease'
                      }}
                    >
                      {project.title}
                    </h2>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>
                      {project.year}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginTop: '0.4rem' }}>
                    {project.category}
                  </p>

                  <p style={{ marginTop: '0.75rem', fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '640px' }}>
                    {project.summary}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
