import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES = ['ALL', 'HR ANALYTICS', 'FINANCIAL MODELING', 'EXPLORATORY EDA', 'DATA STORYTELLING', 'SQL & DATABASE'];

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  const filteredProjects = selectedFilter === 'ALL'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header with Right-Side Link */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div>
            <span className="section-tag">SELECTED WORKS</span>
            <h2 className="section-heading-lg" style={{ marginBottom: '8px' }}>
              FEATURED <span className="text-gradient-neon">PROJECTS</span>
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                color: 'var(--text-secondary)',
              }}
            >
              Interactive BI dashboards, financial modeling, and data pipelines driving business results.
            </p>
          </div>

          <button
            onClick={() => setSelectedFilter('ALL')}
            className="btn-glass"
            style={{
              padding: '10px 20px',
              fontSize: '12px',
            }}
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowRight size={14} style={{ color: 'var(--neon-pink)' }} />
          </button>
        </div>

        {/* Filter Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '36px',
          }}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '7px 16px',
                  borderRadius: '20px',
                  background: isSelected ? 'var(--neon-pink)' : 'rgba(11, 16, 36, 0.6)',
                  color: isSelected ? '#FFFFFF' : 'var(--text-secondary)',
                  border: isSelected ? '1px solid var(--neon-pink)' : '1px solid rgba(125, 100, 255, 0.25)',
                  boxShadow: isSelected ? '0 0 15px rgba(255, 41, 199, 0.4)' : 'none',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Portfolio Project Cards Grid */}
        <div
          className="projects-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '18px',
            alignItems: 'stretch',
          }}
        >
          {filteredProjects.map((project) => {
            return (
              <div
                key={project.id}
                className="cyber-card project-card-item"
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  background: 'rgba(11, 16, 36, 0.85)',
                  backdropFilter: 'blur(14px)',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                }}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectProject(project);
                  }
                }}
              >
                {/* Upper Portion: Artwork */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16/9',
                    overflow: 'hidden',
                    backgroundColor: '#030611',
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-card-image"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: project.imagePosition || 'center',
                      display: 'block',
                      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />

                  {/* Gradient Overlay for integrated title contrast */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(11, 16, 36, 0.98) 0%, rgba(11, 16, 36, 0.6) 35%, transparent 70%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      padding: '12px 14px',
                    }}
                  >
                    {/* Integrated Project Title */}
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '15px',
                        fontWeight: 800,
                        letterSpacing: '0.04em',
                        color: '#FFFFFF',
                        lineHeight: 1.22,
                        textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
                      }}
                    >
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Lower Portion: Dark Metadata Panel */}
                <div
                  style={{
                    padding: '12px 16px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* Category Label in small uppercase */}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        color: 'var(--neon-pink)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {project.category}
                    </span>

                    {/* External Link Icon Button */}
                    <div
                      className="project-link-btn"
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: 'rgba(255, 41, 199, 0.1)',
                        border: '1px solid rgba(255, 41, 199, 0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--neon-pink)',
                        transition: 'all 0.25s ease',
                      }}
                      title="View Project Details"
                    >
                      <ArrowUpRight size={14} />
                    </div>
                  </div>

                  {/* Tags */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '5px',
                    }}
                  >
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '9.5px',
                          color: 'var(--text-secondary)',
                          background: 'rgba(255, 255, 255, 0.05)',
                          padding: '2px 6px',
                          borderRadius: '3px',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .project-card-item:hover .project-card-image {
          transform: scale(1.06);
        }
        .project-card-item:hover .project-link-btn {
          background: var(--neon-pink) !important;
          color: #FFFFFF !important;
          box-shadow: 0 0 15px var(--neon-pink) !important;
          transform: rotate(45deg);
        }
        @media (max-width: 1080px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 640px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
};
