import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Layers, Calendar, UserCheck } from 'lucide-react';
import { GithubIcon } from '../SocialIcons';
import type { Project } from '../../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenContact }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 150,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: 'rgba(3, 6, 17, 0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        animation: 'modalFadeIn 0.25s ease',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '780px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '16px',
          border: '1px solid var(--neon-pink)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(255, 41, 199, 0.3)',
          background: 'rgba(7, 11, 27, 0.96)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(11, 16, 36, 0.8)',
            border: '1px solid var(--border-neon)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--neon-pink)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#FFFFFF')}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Modal Artwork Banner */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', overflow: 'hidden' }}>
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: project.imagePosition || 'center' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(7, 11, 27, 1) 0%, transparent 60%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '24px',
              right: '24px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--neon-pink)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              {project.category}
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                fontWeight: 800,
                color: '#FFFFFF',
                marginTop: '4px',
                letterSpacing: '-0.02em',
              }}
            >
              {project.title}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div style={{ padding: '24px 28px 32px' }}>
          {/* Metadata Specs Bar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              padding: '16px',
              borderRadius: '8px',
              background: 'rgba(3, 6, 17, 0.7)',
              border: '1px solid rgba(125, 100, 255, 0.25)',
              marginBottom: '24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={16} style={{ color: 'var(--neon-cyan)' }} />
              <div>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                  TIMELINE
                </span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                  {project.year}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UserCheck size={16} style={{ color: 'var(--neon-pink)' }} />
              <div>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                  CLIENT
                </span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                  {project.client}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={16} style={{ color: 'var(--neon-purple)' }} />
              <div>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                  ROLE
                </span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                  {project.role}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '24px' }}>
            <h4
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--neon-cyan)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              // ARCHITECTURAL OVERVIEW
            </h4>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                marginBottom: '14px',
              }}
            >
              {project.longDescription}
            </p>
          </div>

          {/* Key Metric Highlight */}
          {project.metrics && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 16px',
                borderRadius: '6px',
                background: 'rgba(0, 255, 136, 0.08)',
                border: '1px solid rgba(0, 255, 136, 0.3)',
                marginBottom: '24px',
              }}
            >
              <CheckCircle2 size={16} style={{ color: 'var(--neon-green)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: '#00FF88' }}>
                Key Benchmark: {project.metrics}
              </span>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div style={{ marginBottom: '32px' }}>
            <h4
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--neon-cyan)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '10px',
              }}
            >
              // TECHNOLOGIES DEPLOYED
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--text-primary)',
                    background: 'rgba(125, 100, 255, 0.15)',
                    border: '1px solid rgba(125, 100, 255, 0.35)',
                    padding: '4px 10px',
                    borderRadius: '4px',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="btn-neon-pink"
              style={{ padding: '12px 24px', fontSize: '12.5px' }}
            >
              <span>INQUIRE SIMILAR BUILD</span>
              <ExternalLink size={14} />
            </button>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
              style={{ padding: '12px 20px', fontSize: '12.5px' }}
            >
              <GithubIcon size={15} />
              <span>SOURCE SPEC</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
