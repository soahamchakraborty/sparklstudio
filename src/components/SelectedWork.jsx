import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

export default function SelectedWork({ limit = 4 }) {
  const projects = projectsData.slice(0, limit);

  return (
    <section id="work" aria-labelledby="selected-work-title" className="section-padding" style={{ borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="grid-12" style={{ marginBottom: '3.5rem', alignItems: 'end' }}>
          <div className="col-12 col-md-7">
            <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              01 // PORTFOLIO
            </div>
            <h2 id="selected-work-title" style={{ fontSize: 'clamp(2.2rem, 5vw, 5.5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
              SELECTED<br />WORK
            </h2>
          </div>
          <div className="col-12 col-md-5">
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '440px', margin: 0 }}>
              A selection of visual identities, platforms, and digital experiences built with intent.
            </p>
          </div>
        </div>

        {/* Asymmetric Portfolio Grid */}
        <div className="grid-12" style={{ rowGap: '3rem' }}>
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className={`col-12 ${idx % 3 === 0 ? 'col-lg-7' : idx % 3 === 1 ? 'col-lg-5' : idx % 2 === 0 ? 'col-lg-5' : 'col-lg-7'} project-card`}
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
                      transition: 'transform 0.8s var(--ease-out-expo), filter 0.5s ease',
                      filter: 'grayscale(15%)'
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
                  <div>
                    <h3
                      className="project-title"
                      style={{
                        fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                        marginBottom: '0.2rem',
                        textTransform: 'uppercase',
                        transition: 'color 0.3s ease'
                      }}
                    >
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, margin: 0 }}>
                      {project.category}
                    </p>
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>
                    {project.year}
                  </span>
                </div>

                <p style={{ marginTop: '0.65rem', fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '580px' }}>
                  {project.summary}
                </p>
              </Link>
            </article>
          ))}
        </div>

        <div style={{ marginTop: '3.5rem', textAlign: 'center' }}>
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
          transform: translate(3px, -3px);
        }
        .project-card:hover .project-title {
          color: var(--accent);
        }
      `}</style>
    </section>
  );
}
