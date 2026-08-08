import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: '01',
      title: 'MotionLabs',
      category: 'EV / Technology / Brand Identity',
      image: '/assets/motionlabs.jpg',
      description: 'A complete futuristic brand visual system, interface paradigm, and motion language designed for an electric vertical takeoff mobility startup.',
      deliverables: ['Brand Architecture', 'Interface Design', '3D Motion System', 'Design Guidelines'],
      year: '2026',
      gridClass: 'col-span-12 lg:col-span-8'
    },
    {
      id: '02',
      title: 'Sparkl',
      category: 'Studio Identity / Art Direction',
      image: '/assets/sparkl.jpg',
      description: 'Our own visual playground. Built around high contrast Swiss typography, radical monochrome balance, and editorial spatial clarity.',
      deliverables: ['Visual Identity', 'Typography System', 'Digital Experience', 'Print Collateral'],
      year: '2026',
      gridClass: 'col-span-12 lg:col-span-4'
    },
    {
      id: '03',
      title: 'Project Nova',
      category: 'Technology / Product / Visual Identity',
      image: '/assets/nova.jpg',
      description: 'Crafting the launch visual identity and digital web experience for an AI hardware compute platform engineered for edge intelligence.',
      deliverables: ['Product Branding', 'Web Platform', 'Packaging System', 'Launch Campaign'],
      year: '2025',
      gridClass: 'col-span-12 lg:col-span-5'
    },
    {
      id: '04',
      title: 'Project Atlas',
      category: 'Branding / Digital / Creative Direction',
      image: '/assets/atlas.jpg',
      description: 'Architectural art direction and digital flagship experience for a global high-end spatial research gallery.',
      deliverables: ['Creative Direction', 'Exhibition Design', 'E-Commerce Platform', 'Spatial Guidelines'],
      year: '2025',
      gridClass: 'col-span-12 lg:col-span-7'
    }
  ];

  return (
    <section id="work" style={{ padding: '8rem 0', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', marginBottom: '5rem', alignItems: 'end' }}>
          <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 7' } }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
              01 // PORTFOLIO
            </div>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
              SELECTED<br />WORK
            </h2>
          </div>
          <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 5' } }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '440px' }}>
              A selection of things we've made, shaped, and obsessively refined.
            </p>
          </div>
        </div>

        {/* Asymmetric Portfolio Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem 2rem' }}>
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              data-cursor="view"
              data-cursor-text="VIEW"
              className="project-card"
              style={{
                gridColumn: project.id === '01' ? 'span 12' : project.id === '02' ? 'span 12' : project.id === '03' ? 'span 12' : 'span 12',
                cursor: 'pointer'
              }}
            >
              {/* Image Container with Hover Scale */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: project.id === '01' ? '16/9' : project.id === '02' ? '4/3' : project.id === '03' ? '16/10' : '16/9',
                  backgroundColor: 'var(--bg-secondary)',
                  overflow: 'hidden',
                  marginBottom: '1.5rem',
                  border: '1px solid var(--border-color)'
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.8s var(--ease-out-expo), filter 0.5s ease',
                    filter: 'grayscale(20%)'
                  }}
                  className="project-image"
                />
                
                {/* Number Badge overlay */}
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
                    fontSize: '0.875rem'
                  }}
                >
                  {project.id}
                </div>

                {/* Arrow Action Badge */}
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

              {/* Project Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: '0.5rem' }}>
                <div>
                  <h3
                    className="project-title"
                    style={{
                      fontSize: 'clamp(1.75rem, 3vw, 2.75rem)',
                      marginBottom: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      transition: 'color 0.3s ease'
                    }}
                  >
                    {project.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                    {project.category}
                  </p>
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>
                  {project.year}
                </div>
              </div>

              <p style={{ marginTop: '1rem', fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '600px' }}>
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(13, 13, 13, 0.85)',
            backdropFilter: 'blur(10px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--bg-primary)',
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '3rem',
              border: '1px solid var(--border-color)',
              position: 'relative'
            }}
          >
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute',
                top: '2rem',
                right: '2rem',
                padding: '0.5rem',
                color: 'var(--text-primary)',
                cursor: 'pointer'
              }}
            >
              <X size={32} />
            </button>

            <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '1rem' }}>
              PROJECT {selectedProject.id}
            </div>

            <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{selectedProject.title}</h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2rem', fontWeight: 600 }}>
              {selectedProject.category}
            </p>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', marginBottom: '2rem', border: '1px solid var(--border-color)' }}
            />

            <p style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'var(--text-primary)', marginBottom: '2rem' }}>
              {selectedProject.description}
            </p>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>DELIVERABLES</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {selectedProject.deliverables.map((item, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      textTransform: 'uppercase'
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid specific responsive CSS & Hover styles */}
      <style>{`
        @media (min-width: 1024px) {
          .project-card:nth-child(1) { grid-column: span 7 !important; }
          .project-card:nth-child(2) { grid-column: span 5 !important; }
          .project-card:nth-child(3) { grid-column: span 5 !important; }
          .project-card:nth-child(4) { grid-column: span 7 !important; }
        }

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
