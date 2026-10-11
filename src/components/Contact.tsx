import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import confetti from 'canvas-confetti';

interface ContactProps {
  onStartProject?: () => void;
}

export const Contact: React.FC<ContactProps> = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Power BI / Tableau Dashboards',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete all required fields before initiating transmission.');
      return;
    }

    if (!formData.email.includes('@')) {
      setErrorMsg('Please provide a valid communication email address.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger cyberpunk celebratory confetti
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.7 },
        colors: ['#FF29C7', '#25DFFF', '#9B42FF', '#00FF88'],
      });
    }, 1000);
  };

  return (
    <section id="contact" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Large Horizontal CTA Panel */}
        <div
          className="glass-panel"
          style={{
            borderRadius: '20px',
            padding: '48px 40px',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(255, 41, 199, 0.45)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 35px rgba(255, 41, 199, 0.2)',
          }}
        >
          {/* Ambient Corner Glows */}
          <div
            style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '260px',
              height: '260px',
              background: 'radial-gradient(circle, rgba(255, 41, 199, 0.2) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-50px',
              left: '-50px',
              width: '260px',
              height: '260px',
              background: 'radial-gradient(circle, rgba(35, 139, 255, 0.2) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div
            className="contact-layout-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 1fr',
              gap: '48px',
              alignItems: 'center',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {/* Left Column: Heading and Info Blocks */}
            <div>
              <span className="section-tag">INITIATE TRANSMISSION</span>

              {/* Large Heading */}
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
                  fontWeight: 900,
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                  textTransform: 'uppercase',
                  marginBottom: '28px',
                }}
              >
                <span>LET'S BUILD SOMETHING </span>
                <br />
                <span className="text-gradient-neon">EXTRAORDINARY</span>
              </h2>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '36px',
                  maxWidth: '520px',
                }}
              >
                Have raw data requiring structured analytics, executive BI dashboards, or automated reporting pipelines? Let's connect and turn your numbers into actionable business intelligence.
              </p>

              {/* Compact Information Blocks */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  marginBottom: '32px',
                }}
              >
                {/* Email Block */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '12px 18px',
                    borderRadius: '8px',
                    background: 'rgba(7, 11, 27, 0.8)',
                    border: '1px solid rgba(125, 100, 255, 0.25)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--neon-pink)';
                    e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 41, 199, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(125, 100, 255, 0.25)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '6px',
                      background: 'rgba(255, 41, 199, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--neon-pink)',
                    }}
                  >
                    <Mail size={18} />
                  </div>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                      EMAIL (DIRECT TRANSMISSION)
                    </span>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF' }}>
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </a>

                {/* Phone Block */}
                <a
                  href={`tel:${PERSONAL_INFO.phone || '7982762776'}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '12px 18px',
                    borderRadius: '8px',
                    background: 'rgba(7, 11, 27, 0.8)',
                    border: '1px solid rgba(125, 100, 255, 0.25)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--neon-cyan)';
                    e.currentTarget.style.boxShadow = '0 0 15px rgba(37, 223, 255, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(125, 100, 255, 0.25)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '6px',
                      background: 'rgba(37, 223, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--neon-cyan)',
                    }}
                  >
                    <Phone size={18} />
                  </div>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                      PHONE (DIRECT TRANSMISSION)
                    </span>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF' }}>
                      {PERSONAL_INFO.phone || '7982762776'}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Functional Interactive Contact Form */}
            <div
              className="glass-panel"
              style={{
                borderRadius: '16px',
                padding: '32px 28px',
                background: 'rgba(7, 11, 27, 0.9)',
                border: '1px solid var(--border-neon)',
              }}
            >
              {isSubmitted ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '40px 20px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: 'rgba(0, 255, 136, 0.15)',
                      border: '2px solid var(--neon-green)',
                      boxShadow: '0 0 20px rgba(0, 255, 136, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--neon-green)',
                      marginBottom: '20px',
                    }}
                  >
                    <CheckCircle2 size={32} />
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '22px',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      marginBottom: '10px',
                    }}
                  >
                    TRANSMISSION LOGGED!
                  </h3>

                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '14px',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                      marginBottom: '24px',
                    }}
                  >
                    Thank you, {formData.name}. In a production environment, this triggers an automated dispatch. You can also reach Shivam directly at{' '}
                    <span style={{ color: 'var(--neon-cyan)' }}>{PERSONAL_INFO.email}</span>.
                  </p>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Power BI / Tableau Dashboards', message: '' });
                    }}
                    className="btn-glass"
                    style={{ padding: '10px 20px', fontSize: '12px' }}
                  >
                    SEND ANOTHER INQUIRY
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <Sparkles size={16} style={{ color: 'var(--neon-pink)' }} />
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '15px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: '#FFFFFF',
                        textTransform: 'uppercase',
                      }}
                    >
                      PROJECT BRIEF
                    </span>
                  </div>

                  {errorMsg && (
                    <div
                      style={{
                        background: 'rgba(255, 41, 199, 0.15)',
                        border: '1px solid var(--neon-pink)',
                        padding: '10px 14px',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        color: '#FFFFFF',
                      }}
                    >
                      {errorMsg}
                    </div>
                  )}

                  {/* Name Input */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                        marginBottom: '6px',
                        letterSpacing: '0.1em',
                      }}
                    >
                      NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '6px',
                        background: 'rgba(3, 6, 17, 0.85)',
                        border: '1px solid rgba(125, 100, 255, 0.3)',
                        color: '#FFFFFF',
                        fontFamily: 'var(--font-body)',
                        fontSize: '14px',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'var(--neon-pink)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(125, 100, 255, 0.3)')}
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                        marginBottom: '6px',
                        letterSpacing: '0.1em',
                      }}
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. alex@studio.dev"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '6px',
                        background: 'rgba(3, 6, 17, 0.85)',
                        border: '1px solid rgba(125, 100, 255, 0.3)',
                        color: '#FFFFFF',
                        fontFamily: 'var(--font-body)',
                        fontSize: '14px',
                        outline: 'none',
                        transition: 'border-color 0.2s',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'var(--neon-pink)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(125, 100, 255, 0.3)')}
                    />
                  </div>

                  {/* Project Subject Select */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                        marginBottom: '6px',
                        letterSpacing: '0.1em',
                      }}
                    >
                      ENGAGEMENT TYPE
                    </label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '6px',
                        background: 'rgba(3, 6, 17, 0.95)',
                        border: '1px solid rgba(125, 100, 255, 0.3)',
                        color: '#FFFFFF',
                        fontFamily: 'var(--font-body)',
                        fontSize: '14px',
                        outline: 'none',
                      }}
                    >
                      <option value="Power BI / Tableau Dashboards">Power BI / Tableau Dashboards</option>
                      <option value="Exploratory Data Analysis (EDA)">Exploratory Data Analysis (EDA)</option>
                      <option value="Advanced Excel & Financial Modeling">Advanced Excel & Financial Modeling</option>
                      <option value="SQL Queries & Data Architecture">SQL Queries & Data Architecture</option>
                      <option value="Predictive Modeling & Python Analytics">Predictive Modeling & Python Analytics</option>
                      <option value="Freelance Analytics Consultation">Freelance Analytics Consultation</option>
                    </select>
                  </div>

                  {/* Message Input */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                        marginBottom: '6px',
                        letterSpacing: '0.1em',
                      }}
                    >
                      PROJECT SCOPE & TIMELINE *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder="Tell me about your datasets, business KPIs, and target deliverables..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '6px',
                        background: 'rgba(3, 6, 17, 0.85)',
                        border: '1px solid rgba(125, 100, 255, 0.3)',
                        color: '#FFFFFF',
                        fontFamily: 'var(--font-body)',
                        fontSize: '14px',
                        outline: 'none',
                        resize: 'vertical',
                      }}
                      onFocus={(e) => (e.target.style.borderColor = 'var(--neon-pink)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(125, 100, 255, 0.3)')}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-neon-pink"
                    id="contact-submit-btn"
                    style={{
                      width: '100%',
                      padding: '14px',
                      fontSize: '13px',
                      opacity: isSubmitting ? 0.7 : 1,
                    }}
                  >
                    <span>{isSubmitting ? 'TRANSMITTING...' : 'START A PROJECT'}</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .contact-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  );
};
