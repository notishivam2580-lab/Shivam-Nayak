import React from 'react';
import { Award, Briefcase, Smile, Sparkles, ChevronDown } from 'lucide-react';
import { STATS } from '../data/portfolioData';

export const StatsBar: React.FC = () => {
  const icons = [
    <Briefcase key="0" size={18} style={{ color: 'var(--neon-pink)' }} />,
    <Sparkles key="1" size={18} style={{ color: 'var(--neon-cyan)' }} />,
    <Smile key="2" size={18} style={{ color: 'var(--neon-purple)' }} />,
    <Award key="3" size={18} style={{ color: '#FFD700' }} />,
  ];

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="stats-panel-wrapper"
      style={{
        width: '100%',
        marginTop: 'auto',
        paddingTop: '32px',
      }}
    >
      <div
        className="glass-panel"
        style={{
          borderRadius: '12px',
          padding: '24px 32px',
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          alignItems: 'center',
          gap: '32px',
          position: 'relative',
          overflow: 'hidden',
          borderColor: 'rgba(125, 100, 255, 0.35)',
        }}
      >
        {/* Subtle decorative edge line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '10%',
            right: '10%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, var(--neon-pink), var(--neon-blue), transparent)',
          }}
        />

        {/* Left: Scroll indicator */}
        <button
          onClick={scrollToAbout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            paddingRight: '28px',
            borderRight: '1px solid rgba(125, 100, 255, 0.25)',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'color 0.2s ease',
          }}
          className="scroll-indicator-btn"
          aria-label="Scroll to About section"
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--neon-cyan)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
        >
          <div
            style={{
              width: '24px',
              height: '36px',
              borderRadius: '12px',
              border: '2px solid rgba(125, 100, 255, 0.5)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '6px',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: '4px',
                height: '8px',
                borderRadius: '2px',
                backgroundColor: 'var(--neon-pink)',
                boxShadow: '0 0 6px var(--neon-pink)',
                animation: 'mouseScroll 1.8s infinite',
              }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <span>SCROLL</span>
            <span style={{ color: 'var(--neon-cyan)', fontSize: '10px' }}>EXPLORE</span>
          </div>
          <ChevronDown size={14} style={{ color: 'var(--neon-pink)', animation: 'bounceDown 1.5s infinite' }} />
        </button>

        {/* Right: Metrics Grid */}
        <div
          className="stats-metrics-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            alignItems: 'center',
          }}
        >
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                position: 'relative',
                paddingLeft: idx > 0 ? '20px' : '0',
                borderLeft: idx > 0 ? '1px solid rgba(125, 100, 255, 0.2)' : 'none',
              }}
              className="stat-col"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ display: 'flex', alignItems: 'center' }}>{icons[idx]}</span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                    textShadow: '0 0 15px rgba(255, 255, 255, 0.2)',
                  }}
                >
                  {stat.value}
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  color: 'var(--text-secondary)',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes mouseScroll {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        @keyframes bounceDown {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(4px); }
        }
        @media (max-width: 1024px) {
          .stats-panel-wrapper .glass-panel {
            grid-template-columns: 1fr;
            padding: 20px;
            gap: 20px;
          }
          .scroll-indicator-btn {
            display: none !important;
          }
          .stats-metrics-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 20px !important;
          }
          .stat-col {
            border-left: none !important;
            padding-left: 0 !important;
          }
        }
        @media (max-width: 600px) {
          .stats-metrics-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </div>
  );
};
