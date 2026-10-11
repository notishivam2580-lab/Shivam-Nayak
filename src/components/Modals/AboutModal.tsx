import React, { useEffect } from 'react';
import { X, Sparkles, Award, Code2, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, onOpenContact }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
          maxWidth: '720px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '16px',
          border: '1px solid var(--neon-purple)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(155, 66, 255, 0.3)',
          background: 'rgba(7, 11, 27, 0.96)',
          position: 'relative',
          padding: '36px 32px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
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
          }}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Sparkles size={16} style={{ color: 'var(--neon-pink)' }} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--neon-pink)',
              letterSpacing: '0.15em',
            }}
          >
            DOSSIER // SHIVAM NAYAK
          </span>
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '28px',
            fontWeight: 800,
            color: '#FFFFFF',
            marginBottom: '16px',
          }}
        >
          DATA ANALYST & BUSINESS INTELLIGENCE SPECIALIST
        </h2>

        {/* Extended Bio */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
            {PERSONAL_INFO.extendedBio}
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            My analytical philosophy centers on the conviction that data should never remain trapped in static spreadsheets. Instead, it must transform into dynamic, interactive intelligence—uncovering hidden correlations, predicting operational bottlenecks, and empowering leaders with quantifiable decisions.
          </p>
        </div>

        {/* Core Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px', marginBottom: '32px' }}>
          <div
            style={{
              padding: '16px',
              borderRadius: '8px',
              background: 'rgba(3, 6, 17, 0.65)',
              border: '1px solid rgba(125, 100, 255, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Code2 size={18} style={{ color: 'var(--neon-cyan)' }} />
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>
                STATISTICAL PRECISION
              </span>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Rigorous data validation, anomaly detection, predictive regression models, and automated ETL pipelines.
            </p>
          </div>

          <div
            style={{
              padding: '16px',
              borderRadius: '8px',
              background: 'rgba(3, 6, 17, 0.65)',
              border: '1px solid rgba(125, 100, 255, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Award size={18} style={{ color: 'var(--neon-pink)' }} />
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>
                EXECUTIVE BI STORYTELLING
              </span>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Interactive Power BI & Tableau dashboards translating multi-terabyte datasets into clear KPIs.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div>
          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="btn-neon-pink"
            style={{ width: '100%', padding: '14px', fontSize: '13px' }}
          >
            <span>CONNECT WITH SHIVAM</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
