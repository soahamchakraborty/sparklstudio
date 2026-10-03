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
      <main id="main-content" style={{ paddingTop: 'clamp(7rem, 15vh, 9.5rem)', paddingBottom: '6rem' }}>
        <div className="container">
          {/* Header */}
          <div className="grid-12" style={{ marginBottom: '3.5rem', alignItems: 'end' }}>
            <div className="col-12 col-md-8">
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                INDEX // PORTFOLIO
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 6.5vw, 7.5rem)', lineHeight: 0.92, textTransform: 'uppercase' }}>
                SELECTED<br />WORK
              </h1>
            </div>
            <div className="col-12 col-md-4">
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', margin: 0 }}>
                A curated selection of visual identities, digital platforms, and art direction built with intent.
              </p>
            </div>
          </div>

          {/* Discipline Filters */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem' }}>
            {['ALL', 'BRANDING', 'DIGITAL', 'MOTION'].map((discipline) => (
              <button
                key={discipline}
                onClick={() => setActiveFilter(discipline)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: activeFilter === discipline ? 'var(--text-primary)' : 'var(--bg-secondary)',
                  color: activeFilter === discipline ? 'var(--bg-primary)' : 'var(--text-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  minHeight: '40px'
                }}
              >
                {discipline}
              </button>
            ))}
          </div>

          {/* Asymmetric Portfolio Grid */}
          <div className="grid-12" style={{ rowGap: '3.5rem' }}>
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className={`col-12 ${index % 3 === 0 ? 'col-lg-12' : index % 3 === 1 ? 'col-lg-7' : 'col-lg-5'} project-archive-item`}
              >
                <Link to={`/work/${project.id}`} data-cursor="view" data-cursor-text="VIEW" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: index % 2 === 0 ? '16/10' : '4/3',
                      backgroundColor: 'var(--bg-secondary)',
                      overflow: 'hidden',
                      marginBottom: '1.25rem',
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
                        top: '1rem',
                        left: '1rem',
                        padding: '0.35rem 0.7rem',
                        backgroundColor: 'var(--text-primary)',
                        color: 'var(--bg-primary)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '0.8rem'
                      }}
                    >
                      {project.num}
                    </div>

                    <div
                      className="arrow-badge"
                      style={{
                        position: 'absolute',
                        bottom: '1rem',
                        right: '1rem',
                        width: '42px',
                        height: '42px',
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.4s var(--ease-out-expo), background-color 0.3s ease, color 0.3s ease'
                      }}
                    >
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h2
                      className="project-title"
                      style={{
                        fontSize: 'clamp(1.6rem, 3.5vw, 2.75rem)',
                        textTransform: 'uppercase',
                        margin: 0,
                        transition: 'color 0.3s ease'
                      }}
                    >
                      {project.title}
                    </h2>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>
                      {project.year}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginTop: '0.3rem' }}>
                    {project.category}
                  </p>

                  <p style={{ marginTop: '0.65rem', fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '640px' }}>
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
