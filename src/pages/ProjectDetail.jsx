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
      <main id="main-content" style={{ paddingTop: 'clamp(7rem, 15vh, 9.5rem)', paddingBottom: '6rem' }}>
        <article className="container">
          {/* Back Navigation */}
          <Link
            to="/work"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              marginBottom: '2rem'
            }}
          >
            <ArrowLeft size={16} />
            Back to selected work
          </Link>

          {/* Header & Meta */}
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '2.5rem', marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              CASE STUDY // {project.num}
            </div>

            <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 7.5rem)', lineHeight: 0.9, textTransform: 'uppercase', marginBottom: '1.25rem', wordBreak: 'break-word' }}>
              {project.title}
            </h1>

            <div className="grid-12" style={{ alignItems: 'end' }}>
              <div className="col-12 col-md-8">
                <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: 'var(--text-primary)', lineHeight: 1.5, margin: 0 }}>
                  {project.summary}
                </p>
              </div>
              <div className="col-12 col-md-4" style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, color: 'var(--text-tertiary)' }}>
                  DISCIPLINE: {project.category}
                </span>
              </div>
            </div>
          </div>

          {/* Main Hero Visual */}
          <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', marginBottom: '4rem', border: '1px solid var(--border-color)' }}>
            <img
              src={project.image}
              alt={`${project.title} flagship project visual`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid-12" style={{ marginBottom: '4rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '4rem' }}>
            <div className="col-12 col-md-6">
              <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '1rem' }}>
                01 // THE CHALLENGE
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>
                {project.challenge}
              </p>
            </div>

            <div className="col-12 col-md-6">
              <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent)', marginBottom: '1rem' }}>
                02 // THE STRATEGY & EXECUTION
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables List */}
          <div style={{ marginBottom: '4rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '4rem' }}>
            <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '1.5rem' }}>
              SYSTEM DELIVERABLES
            </h2>
            <div className="grid-12">
              {project.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="col-12 col-md-6 col-lg-3"
                  style={{
                    padding: '1.25rem',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <span style={{ width: '5px', height: '5px', backgroundColor: 'var(--accent)', borderRadius: '50%' }} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Project Gallery */}
          <div style={{ marginBottom: '5rem' }}>
            <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '2rem' }}>
              VISUAL SYSTEM ARCHIVE
            </h2>
            <div className="grid-12">
              {project.gallery.map((imgUrl, i) => (
                <div
                  key={i}
                  className={i === 0 ? 'col-12' : 'col-12 col-md-6'}
                  style={{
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', paddingTop: '3rem', borderTop: '1px solid var(--border-color)' }}>
            <Link
              to={`/work/${prevProject.id}`}
              style={{ textDecoration: 'none', color: 'inherit', textAlign: 'left' }}
            >
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                PREVIOUS PROJECT
              </span>
              <h3 style={{ fontSize: '1.35rem', margin: 0, textTransform: 'uppercase' }}>
                ← {prevProject.title}
              </h3>
            </Link>

            <Link
              to={`/work/${nextProject.id}`}
              style={{ textDecoration: 'none', color: 'inherit', textAlign: 'right' }}
            >
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                NEXT PROJECT
              </span>
              <h3 style={{ fontSize: '1.35rem', margin: 0, textTransform: 'uppercase', color: 'var(--accent)' }}>
                {nextProject.title} →
              </h3>
            </Link>
          </div>
        </article>
      </main>
    </>
  );
}
