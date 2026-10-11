import React from 'react';
import { Database, Filter, TrendingUp, BarChart3, Rocket, ArrowRight } from 'lucide-react';
import { PROCESS_STAGES } from '../data/portfolioData';

export const Process: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Database':
        return <Database size={22} style={{ color: 'var(--neon-pink)' }} />;
      case 'Filter':
        return <Filter size={22} style={{ color: 'var(--neon-cyan)' }} />;
      case 'TrendingUp':
        return <TrendingUp size={22} style={{ color: 'var(--neon-purple)' }} />;
      case 'BarChart3':
        return <BarChart3 size={22} style={{ color: '#00FF88' }} />;
      case 'Rocket':
        return <Rocket size={22} style={{ color: '#FFD700' }} />;
      default:
        return <Database size={22} style={{ color: 'var(--neon-pink)' }} />;
    }
  };

  return (
    <section id="process" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Heading */}
        <div style={{ marginBottom: '48px', maxWidth: '640px' }}>
          <span className="section-tag">METHODOLOGY</span>
          <h2 className="section-heading-lg">
            MY <span className="text-gradient-neon">PROCESS</span>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              color: 'var(--text-secondary)',
            }}
          >
            A battle-tested 5-phase data analytics protocol transforming raw complex datasets into actionable business intelligence.
          </p>
        </div>

        {/* Wide Bordered Panel with Five Connected Stages */}
        <div
          className="glass-panel process-main-panel"
          style={{
            borderRadius: '16px',
            padding: '40px 32px',
            position: 'relative',
            border: '1px solid var(--border-neon)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
          }}
        >
          {/* Subtle Corner Tech Accents */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              color: 'var(--text-muted)',
              letterSpacing: '0.15em',
            }}
          >
            DATA PIPELINE // STAGE 01-05
          </div>

          {/* Desktop Connected Horizontal Stages */}
          <div
            className="process-horizontal-stages"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '20px',
              position: 'relative',
              marginTop: '16px',
            }}
          >
            {PROCESS_STAGES.map((stage, idx) => (
              <div
                key={stage.step}
                className="stage-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  padding: '20px 16px',
                  borderRadius: '10px',
                  background: 'rgba(7, 11, 27, 0.65)',
                  border: '1px solid rgba(125, 100, 255, 0.25)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--neon-pink)';
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 41, 199, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(125, 100, 255, 0.25)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Connecting arrow indicator for items before the last one */}
                {idx < PROCESS_STAGES.length - 1 && (
                  <div
                    className="stage-connecting-arrow"
                    style={{
                      position: 'absolute',
                      right: '-16px',
                      top: '32px',
                      zIndex: 2,
                      color: 'var(--neon-pink)',
                      filter: 'drop-shadow(0 0 6px var(--neon-pink))',
                    }}
                  >
                    <ArrowRight size={16} />
                  </div>
                )}

                {/* Top: Step Number & Outlined Icon */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '18px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '32px',
                      fontWeight: 900,
                      color: 'var(--neon-pink)',
                      textShadow: '0 0 15px rgba(255, 41, 199, 0.6)',
                      lineHeight: 1,
                    }}
                  >
                    {stage.step}
                  </span>

                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '8px',
                      background: 'rgba(3, 6, 17, 0.8)',
                      border: '1px solid rgba(125, 100, 255, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {getIcon(stage.iconName)}
                  </div>
                </div>

                {/* Uppercase Title */}
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '16px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                  }}
                >
                  {stage.title}
                </h3>

                {/* Compact Description */}
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile Vertical Timeline Layout */}
          <div
            className="process-vertical-timeline"
            style={{
              display: 'none',
              flexDirection: 'column',
              gap: '24px',
              position: 'relative',
              paddingLeft: '24px',
              borderLeft: '2px solid rgba(255, 41, 199, 0.4)',
              marginTop: '20px',
            }}
          >
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                style={{
                  position: 'relative',
                  padding: '16px 20px',
                  borderRadius: '10px',
                  background: 'rgba(7, 11, 27, 0.8)',
                  border: '1px solid var(--border-neon)',
                }}
              >
                {/* Glowing Timeline Dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: '-31px',
                    top: '20px',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--neon-pink)',
                    boxShadow: '0 0 10px var(--neon-pink)',
                    border: '2px solid #030611',
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '22px',
                      fontWeight: 900,
                      color: 'var(--neon-pink)',
                    }}
                  >
                    {stage.step}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '15px',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {stage.title}
                  </span>
                </div>

                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .process-horizontal-stages {
            display: none !important;
          }
          .process-vertical-timeline {
            display: flex !important;
          }
          .process-main-panel {
            padding: 24px 20px !important;
          }
        }
      `}</style>
    </section>
  );
};
