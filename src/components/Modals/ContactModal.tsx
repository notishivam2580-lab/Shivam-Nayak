import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Sparkles, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import confetti from 'canvas-confetti';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Consultation',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    if (!formData.email.includes('@')) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#FF29C7', '#25DFFF', '#9B42FF', '#00FF88'],
      });
    }, 900);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 160,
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
          maxWidth: '560px',
          maxHeight: '92vh',
          overflowY: 'auto',
          borderRadius: '16px',
          border: '1px solid var(--neon-pink)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(255, 41, 199, 0.35)',
          background: 'rgba(7, 11, 27, 0.97)',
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

        {isSubmitted ? (
          <div style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(0, 255, 136, 0.15)',
                border: '2px solid var(--neon-green)',
                boxShadow: '0 0 20px rgba(0, 255, 136, 0.4)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--neon-green)',
                marginBottom: '20px',
              }}
            >
              <CheckCircle2 size={32} />
            </div>

            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>
              MESSAGE DISPATCHED!
            </h3>

            <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
              Your inquiry has been queued. You can also write directly to{' '}
              <a href={`mailto:${PERSONAL_INFO.email}`} style={{ color: 'var(--neon-cyan)' }}>
                {PERSONAL_INFO.email}
              </a>.
            </p>

            <button onClick={onClose} className="btn-glass" style={{ padding: '10px 24px', fontSize: '12px' }}>
              CLOSE WINDOW
            </button>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Sparkles size={16} style={{ color: 'var(--neon-pink)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, color: 'var(--neon-pink)', letterSpacing: '0.15em' }}>
                DIRECT COMM LINK //
              </span>
            </div>

            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>
              LET'S CONNECT
            </h2>

            <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Initiate a project inquiry, discuss dataset architecture, or schedule a BI dashboard consultation.
            </p>

            {/* Quick Email link button */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: '6px',
                background: 'rgba(3, 6, 17, 0.8)',
                border: '1px solid rgba(125, 100, 255, 0.25)',
                marginBottom: '20px',
              }}
            >
              <Mail size={16} style={{ color: 'var(--neon-pink)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>Email:</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: '#FFFFFF', textDecoration: 'underline' }}
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            {errorMsg && (
              <div
                style={{
                  background: 'rgba(255, 41, 199, 0.15)',
                  border: '1px solid var(--neon-pink)',
                  padding: '10px',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  color: '#FFFFFF',
                  marginBottom: '16px',
                }}
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label
                  htmlFor="modal-name"
                  style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}
                >
                  YOUR NAME *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  placeholder="e.g. Jordan Cross"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    background: 'rgba(3, 6, 17, 0.85)',
                    border: '1px solid rgba(125, 100, 255, 0.3)',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-body)',
                    fontSize: '14px',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="modal-email"
                  style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}
                >
                  EMAIL ADDRESS *
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  placeholder="e.g. jordan@enterprise.io"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    background: 'rgba(3, 6, 17, 0.85)',
                    border: '1px solid rgba(125, 100, 255, 0.3)',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-body)',
                    fontSize: '14px',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="modal-message"
                  style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}
                >
                  MESSAGE *
                </label>
                <textarea
                  id="modal-message"
                  required
                  rows={3}
                  placeholder="Describe your project brief..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    background: 'rgba(3, 6, 17, 0.85)',
                    border: '1px solid rgba(125, 100, 255, 0.3)',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-body)',
                    fontSize: '14px',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-neon-pink"
                style={{ width: '100%', padding: '12px', fontSize: '12.5px', marginTop: '6px' }}
              >
                <span>{isSubmitting ? 'TRANSMITTING...' : 'SEND INQUIRY'}</span>
                <Send size={14} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
