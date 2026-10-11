import React from 'react';
import { TrendingUp, BarChart3, Cpu, Database, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import type { Service } from '../types';

interface ServicesProps {
  onSelectService: (service: Service) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp size={28} style={{ color: 'var(--neon-pink)' }} />;
      case 'BarChart':
        return <BarChart3 size={28} style={{ color: 'var(--neon-cyan)' }} />;
      case 'Cpu':
        return <Cpu size={28} style={{ color: 'var(--neon-purple)' }} />;
      case 'Database':
        return <Database size={28} style={{ color: '#00FF88' }} />;
      default:
        return <BarChart3 size={28} style={{ color: 'var(--neon-pink)' }} />;
    }
  };

  const getGlowColor = (index: number) => {
    switch (index % 4) {
      case 0:
        return 'rgba(255, 41, 199, 0.4)';
      case 1:
        return 'rgba(37, 223, 255, 0.4)';
      case 2:
        return 'rgba(155, 66, 255, 0.4)';
      case 3:
        return 'rgba(0, 255, 136, 0.4)';
      default:
        return 'rgba(255, 41, 199, 0.4)';
    }
  };

  return (
    <section id="services" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: '48px', maxWidth: '640px' }}>
          <span className="section-tag">ANALYTICAL CAPABILITIES</span>
          <h2 className="section-heading-lg">
            SERVICES <span className="text-gradient-neon">& EXPERTISE</span>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
            }}
          >
            Delivering rigorous statistical modeling, automated data pipelines, and executive BI dashboards crafted to turn raw numbers into strategic growth.
          </p>
        </div>

        {/* Four Cards in One Row on Desktop */}
        <div
          className="services-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            alignItems: 'stretch',
          }}
        >
          {SERVICES.map((service, idx) => {
            const glowColor = getGlowColor(idx);
            return (
              <div
                key={service.id}
                className="cyber-card"
                style={{
                  borderRadius: '12px',
                  padding: '32px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'rgba(11, 16, 36, 0.8)',
                  backdropFilter: 'blur(14px)',
                  position: 'relative',
                  border: '1px solid var(--border-neon)',
                  minHeight: '340px',
                  cursor: 'pointer',
                }}
                onClick={() => onSelectService(service)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = glowColor;
                  e.currentTarget.style.boxShadow = `0 12px 30px rgba(0, 0, 0, 0.6), 0 0 25px ${glowColor}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-neon)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Subtle Gradient in Corner */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '120px',
                    height: '120px',
                    background: `radial-gradient(circle at top right, ${glowColor.replace('0.4', '0.15')}, transparent 70%)`,
                    pointerEvents: 'none',
                  }}
                />

                {/* Top: Icon & Step Indicator */}
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '24px',
                    }}
                  >
                    <div
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '10px',
                        background: 'rgba(3, 6, 17, 0.85)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 16px ${glowColor.replace('0.4', '0.25')}`,
                      }}
                    >
                      {getIcon(service.iconName)}
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.15em',
                        color: 'var(--text-muted)',
                      }}
                    >
                      0{idx + 1} //
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '18px',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      color: '#FFFFFF',
                      marginBottom: '12px',
                      lineHeight: 1.25,
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '13.5px',
                      lineHeight: 1.6,
                      color: 'var(--text-secondary)',
                      marginBottom: '20px',
                    }}
                  >
                    {service.shortDesc}
                  </p>
                </div>

                {/* Bottom: VIEW DETAILS Link */}
                <div
                  style={{
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(125, 100, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      color: 'var(--neon-pink)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    VIEW DETAILS <ArrowRight size={13} />
                  </span>

                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    EXPLORE
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1200px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 640px) {
          .services-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
};
