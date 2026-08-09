import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import { projectsData } from '../data/projectsData';

export default function ProjectDetail() {
  const { id } = useParams();
  const projectIndex = projectsData.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    return <Navigate to="/work" replace />;
  }

  const project = projectsData[projectIndex];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];
  const prevProject = projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length];

  return (
    <>
      <SEO
        title={`${project.title} — Case Study`}
        description={`${project.title}: ${project.summary}`}
        path={`/work/${project.id}`}
        ogImage={project.image}
      />
      <main id="main-content" style={{ paddingTop: '9rem', paddingBottom: '8rem' }}>
        <article className="container">
          {/* Back Navigation */}
          <Link
            to="/work"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              marginBottom: '3rem'
            }}
          >
            <ArrowLeft size={16} />
            Back to selected work
          </Link>

          {/* Header & Meta */}
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '3rem', marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
              CASE STUDY // {project.num}
            </div>

            <h1 style={{ fontSize: 'clamp(3.5rem, 8vw, 8rem)', lineHeight: 0.9, textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              {project.title}
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', alignItems: 'end' }}>
              <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 8' } }}>
                <p style={{ fontSize: 'clamp(1.2rem, 2vw, 1.6rem)', color: 'var(--text-primary)', lineHeight: 1.5, margin: 0 }}>
                  {project.summary}
                </p>
              </div>
              <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 4' }, textAlign: 'right' }}>
                <span style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, color: 'var(--text-tertiary)' }}>
                  DISCIPLINE: {project.category}
                </span>
              </div>
            </div>
          </div>

          {/* Main Hero Visual */}
          <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', marginBottom: '5rem', border: '1px solid var(--border-color)' }}>
            <img
              src={project.image}
              alt={`${project.title} flagship project visual`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Challenge & Solution Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4rem', marginBottom: '6rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '6rem' }}>
            <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }}>
              <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '1.5rem' }}>
                01 // THE CHALLENGE
              </h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                {project.challenge}
              </p>
            </div>

            <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 6' } }}>
              <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent)', marginBottom: '1.5rem' }}>
                02 // THE STRATEGY & EXECUTION
              </h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables List */}
          <div style={{ marginBottom: '6rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '6rem' }}>
            <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '2rem' }}>
              SYSTEM DELIVERABLES
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
              {project.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    gridColumn: 'span 12',
                    '@media (min-width: 768px)': { gridColumn: 'span 6' },
                    '@media (min-width: 1024px)': { gridColumn: 'span 3' },
                    padding: '1.5rem',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}
                >
                  <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%' }} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Project Gallery */}
          <div style={{ marginBottom: '8rem' }}>
            <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '3rem' }}>
              VISUAL SYSTEM ARCHIVE
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
              {project.gallery.map((imgUrl, i) => (
                <div
                  key={i}
                  style={{
                    gridColumn: i === 0 ? 'span 12' : 'span 6',
                    aspectRatio: i === 0 ? '16/9' : '4/3',
                    overflow: 'hidden',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <img
                    src={imgUrl}
                    alt={`${project.title} gallery archive ${i + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Next / Prev Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '4rem', borderTop: '1px solid var(--border-color)' }}>
            <Link
              to={`/work/${prevProject.id}`}
              style={{ textDecoration: 'none', color: 'inherit', textAlign: 'left' }}
            >
              <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                PREVIOUS PROJECT
              </span>
              <h3 style={{ fontSize: '1.75rem', margin: 0, textTransform: 'uppercase' }}>
                ← {prevProject.title}
              </h3>
            </Link>

            <Link
              to={`/work/${nextProject.id}`}
              style={{ textDecoration: 'none', color: 'inherit', textAlign: 'right' }}
            >
              <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                NEXT PROJECT
              </span>
              <h3 style={{ fontSize: '1.75rem', margin: 0, textTransform: 'uppercase', color: 'var(--accent)' }}>
                {nextProject.title} →
              </h3>
            </Link>
          </div>
        </article>
      </main>
    </>
  );
}
