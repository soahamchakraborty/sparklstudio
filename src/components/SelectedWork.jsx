import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

export default function SelectedWork({ limit = 4 }) {
  const projects = projectsData.slice(0, limit);

  return (
    <section id="work" aria-labelledby="selected-work-title" style={{ padding: '8rem 0', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', marginBottom: '5rem', alignItems: 'end' }}>
          <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 7' } }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
              01 // PORTFOLIO
            </div>
            <h2 id="selected-work-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
              SELECTED<br />WORK
            </h2>
          </div>
          <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 5' } }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '440px' }}>
              A selection of visual identities, platforms, and digital experiences built with intent.
            </p>
          </div>
        </div>

        {/* Asymmetric Portfolio Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem 2.5rem' }}>
          {projects.map((project, idx) => (
            <article
              key={project.id}
              style={{
                gridColumn: idx === 0 ? 'span 7' : idx === 1 ? 'span 5' : idx === 2 ? 'span 5' : 'span 7',
                '@media (max-width: 1024px)': { gridColumn: 'span 12' }
              }}
              className="project-card"
            >
              <Link
                to={`/work/${project.id}`}
                data-cursor="view"
                data-cursor-text="VIEW"
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: idx % 3 === 0 ? '16/10' : '4/3',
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
                      transition: 'transform 0.8s var(--ease-out-expo), filter 0.5s ease',
                      filter: 'grayscale(15%)'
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
                  <div>
                    <h3
                      className="project-title"
                      style={{
                        fontSize: 'clamp(1.75rem, 3vw, 2.75rem)',
                        marginBottom: '0.25rem',
                        textTransform: 'uppercase',
                        transition: 'color 0.3s ease'
                      }}
                    >
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
                      {project.category}
                    </p>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>
                    {project.year}
                  </span>
                </div>

                <p style={{ marginTop: '0.75rem', fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '580px' }}>
                  {project.summary}
                </p>
              </Link>
            </article>
          ))}
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <Link to="/work" className="btn-secondary">
            <span>View all selected work</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      <style>{`
        .project-card:hover .project-image {
          transform: scale(1.05);
          filter: grayscale(0%);
        }
        .project-card:hover .arrow-badge {
          background-color: var(--accent);
          color: #FFF;
          transform: translate(4px, -4px);
        }
        .project-card:hover .project-title {
          color: var(--accent);
        }
      `}</style>
    </section>
  );
}
