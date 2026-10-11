import React, { useEffect } from 'react';
import { X, CheckCircle2, Clock, Package, ArrowRight } from 'lucide-react';
import type { Service } from '../../types';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onOpenContact }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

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
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '16px',
          border: '1px solid var(--neon-cyan)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(37, 223, 255, 0.25)',
          background: 'rgba(7, 11, 27, 0.96)',
          position: 'relative',
          padding: '32px 32px 36px',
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
        <div style={{ marginBottom: '24px' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--neon-cyan)',
              letterSpacing: '0.15em',
            }}
          >
            SERVICE SPECIFICATION //
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '26px',
              fontWeight: 800,
              color: '#FFFFFF',
              marginTop: '4px',
            }}
          >
            {service.title}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              marginTop: '12px',
            }}
          >
            {service.fullDesc}
          </p>
        </div>

        {/* Features Checklist */}
        <div style={{ marginBottom: '24px' }}>
          <h4
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--neon-pink)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            CORE CAPABILITIES
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {service.features.map((feature) => (
              <div
                key={feature}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13.5px',
                  color: 'var(--text-primary)',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  background: 'rgba(3, 6, 17, 0.6)',
                  border: '1px solid rgba(125, 100, 255, 0.2)',
                }}
              >
                <CheckCircle2 size={15} style={{ color: 'var(--neon-cyan)', flexShrink: 0 }} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables & Timeline */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          {/* Deliverables */}
          <div
            style={{
              padding: '16px',
              borderRadius: '8px',
              background: 'rgba(3, 6, 17, 0.7)',
              border: '1px solid rgba(125, 100, 255, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <Package size={16} style={{ color: 'var(--neon-purple)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                DELIVERABLES
              </span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span style={{ color: 'var(--neon-pink)' }}>▹</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Timeline */}
          <div
            style={{
              padding: '16px',
              borderRadius: '8px',
              background: 'rgba(3, 6, 17, 0.7)',
              border: '1px solid rgba(125, 100, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Clock size={16} style={{ color: '#00FF88' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                ESTIMATED TIMELINE
              </span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, color: '#00FF88' }}>
              {service.timeline}
            </div>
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
            <span>DISCUSS THIS SERVICE</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
