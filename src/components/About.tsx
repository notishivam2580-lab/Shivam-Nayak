import React from 'react';
import { ArrowRight, Cpu, Fingerprint, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface AboutProps {
  onOpenAboutModal: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenAboutModal }) => {
  return (
    <section id="about" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Three-column layout */}
        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr 1.15fr',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          {/* Column 1 (Left) */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="section-tag">ABOUT ME</span>
            <h2
              className="section-heading-lg"
              style={{
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              <span>I TRANSFORM DATA </span>
              <br />
              <span className="text-gradient-pink">INTO ACTIONABLE </span>
              <br />
              <span className="text-gradient-neon">INTELLIGENCE.</span>
            </h2>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginTop: '16px',
                padding: '12px 16px',
                background: 'rgba(11, 16, 36, 0.5)',
                borderLeft: '2px solid var(--neon-pink)',
                borderRadius: '0 8px 8px 0',
              }}
            >
              <Cpu size={18} style={{ color: 'var(--neon-pink)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                QUANTUM ANALYTICS // PREDICTIVE MODELING & BI INTELLIGENCE
              </span>
            </div>
          </div>

          {/* Column 2 (Center) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                lineHeight: 1.8,
                color: 'var(--text-secondary)',
              }}
            >
              {PERSONAL_INFO.aboutBio}
            </p>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                lineHeight: 1.7,
                color: 'var(--text-muted)',
              }}
            >
              Bridging statistical rigor with executive-level clarity. From automated SQL pipelines and Python predictive models to interactive Power BI & Tableau dashboards, every metric is optimized for precision, scalability, and decisive impact.
            </p>

            <div>
              <button
                onClick={onOpenAboutModal}
                className="btn-glass"
                style={{
                  border: '1px solid rgba(255, 41, 199, 0.5)',
                  boxShadow: '0 0 15px rgba(255, 41, 199, 0.2)',
                }}
                id="about-more-btn"
              >
                <span>MORE ABOUT ME</span>
                <ArrowRight size={15} style={{ color: 'var(--neon-pink)' }} />
              </button>
            </div>
          </div>

          {/* Column 3 (Right: Futuristic Digital Identity Card) */}
          <div
            className="identity-card-wrapper"
            style={{
              position: 'relative',
              borderRadius: '16px',
              padding: '2px',
              background: 'linear-gradient(135deg, rgba(37, 223, 255, 0.6), rgba(155, 66, 255, 0.3), rgba(255, 41, 199, 0.6))',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(37, 223, 255, 0.15)',
            }}
          >
            <div
              className="glass-panel"
              style={{
                borderRadius: '14px',
                padding: '24px',
                background: 'rgba(7, 11, 27, 0.9)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Identity Header HUD */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '14px',
                  marginBottom: '16px',
                  borderBottom: '1px dashed rgba(125, 100, 255, 0.3)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={16} style={{ color: 'var(--neon-cyan)' }} />
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      color: 'var(--neon-cyan)',
                    }}
                  >
                    CYBERNETIC_ID: KS-8891
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--neon-green)',
                    background: 'rgba(0, 255, 136, 0.1)',
                    padding: '2px 8px',
                    borderRadius: '2px',
                    border: '1px solid rgba(0, 255, 136, 0.3)',
                  }}
                >
                  VERIFIED
                </div>
              </div>

              {/* Holographic Wireframe Head Image with Scanning Line */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '1/1',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  border: '1px solid rgba(37, 223, 255, 0.3)',
                  background: '#030611',
                }}
              >
                <img
                  src="/assets/about_hologram.jpg"
                  alt="Shivam Nayak - Futuristic Blue Holographic Wireframe Digital Head Identity"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    filter: 'contrast(1.1) brightness(1.05)',
                  }}
                />

                {/* Animated Horizontal Scan Beam */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, transparent, var(--neon-cyan), transparent)',
                    boxShadow: '0 0 15px var(--neon-cyan)',
                    animation: 'scanLaser 3s ease-in-out infinite alternate',
                  }}
                />

                {/* Telemetry overlay pills */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    right: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: '#FFFFFF',
                    background: 'rgba(3, 6, 17, 0.85)',
                    backdropFilter: 'blur(8px)',
                    padding: '6px 10px',
                    borderRadius: '4px',
                    border: '1px solid rgba(125, 100, 255, 0.3)',
                  }}
                >
                  <span>NEURAL ACCURACY: 99.8%</span>
                  <span style={{ color: 'var(--neon-pink)' }}>SQL • PANDAS • BI</span>
                </div>
              </div>

              {/* Code Fragment HUD */}
              <div
                style={{
                  marginTop: '16px',
                  padding: '12px',
                  backgroundColor: 'rgba(3, 6, 17, 0.8)',
                  borderRadius: '8px',
                  border: '1px solid rgba(125, 100, 255, 0.25)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  lineHeight: 1.5,
                  color: 'var(--neon-cyan)',
                }}
              >
                <div style={{ color: 'var(--text-muted)' }}>// Predictive Analytics Pipeline</div>
                <div>
                  <span style={{ color: 'var(--neon-pink)' }}>const</span> analyst ={' '}
                  <span style={{ color: 'var(--neon-blue)' }}>new</span> DataAnalyst(
                  <span style={{ color: '#00FF88' }}>'Shivam Nayak'</span>);
                </div>
                <div>
                  <span style={{ color: 'var(--neon-pink)' }}>await</span> analyst.synthesizeInsights(bigData);
                </div>
              </div>

              {/* Handwritten-Style Cyberpunk Signature */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '16px',
                  paddingTop: '12px',
                  borderTop: '1px solid rgba(125, 100, 255, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Fingerprint size={16} style={{ color: 'var(--neon-pink)' }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)' }}>
                    SIGNATURE_HASH
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '19px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: 'var(--neon-pink)',
                    textShadow: '0 0 12px rgba(255, 41, 199, 0.6)',
                  }}
                >
                  Shivam Nayak
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scanLaser {
          0% { top: 5%; opacity: 0.8; }
          100% { top: 92%; opacity: 0.9; }
        }
        @media (max-width: 1024px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          .identity-card-wrapper {
            max-width: 480px;
            margin: 0 auto;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
