import React from 'react';

interface TechItem {
  name: string;
  category: string;
  color: string;
  svg: React.ReactNode;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: 'Python',
    category: 'Programming',
    color: '#3880FF',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M11.9 2c-3.1 0-5.1 1.4-5.1 3.5v2.6h5.3v.8H4.6C2.5 8.9 1 10.8 1 13.7c0 3.1 1.7 4.9 4.3 4.9h2.2v-2.7c0-2.2 1.9-4 4.2-4h5.1V9.3c0-2.4-2.1-4.2-4.9-4.2V2zm-1.8 1.9c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z" fill="#3880FF" />
        <path d="M12.1 22c3.1 0 5.1-1.4 5.1-3.5v-2.6h-5.3v-.8h7.5c2.1 0 3.6-1.9 3.6-4.8 0-3.1-1.7-4.9-4.3-4.9h-2.2v2.7c0 2.2-1.9 4-4.2 4H6.4v2.6c0 2.4 2.1 4.2 4.9 4.2V22zm1.8-1.9c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" fill="#FFD43B" />
      </svg>
    ),
  },
  {
    name: 'SQL',
    category: 'Database',
    color: '#00D2FF',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    name: 'Power BI',
    category: 'BI & Analytics',
    color: '#F2C811',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <rect x="2" y="12" width="4" height="9" rx="1" fill="#F2C811" />
        <rect x="8" y="7" width="4" height="14" rx="1" fill="#F2C811" opacity="0.9" />
        <rect x="14" y="3" width="4" height="18" rx="1" fill="#F2C811" opacity="0.8" />
        <rect x="20" y="9" width="3" height="12" rx="1" fill="#F2C811" opacity="0.65" />
      </svg>
    ),
  },
  {
    name: 'Tableau',
    category: 'Data Viz',
    color: '#E97627',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <rect x="11" y="2" width="2" height="5" rx="0.5" fill="#E97627" />
        <rect x="9.5" y="3.5" width="5" height="2" rx="0.5" fill="#E97627" />
        <rect x="11" y="17" width="2" height="5" rx="0.5" fill="#E97627" />
        <rect x="9.5" y="18.5" width="5" height="2" rx="0.5" fill="#E97627" />
        <rect x="2" y="11" width="5" height="2" rx="0.5" fill="#E97627" />
        <rect x="3.5" y="9.5" width="2" height="5" rx="0.5" fill="#E97627" />
        <rect x="17" y="11" width="5" height="2" rx="0.5" fill="#E97627" />
        <rect x="18.5" y="9.5" width="2" height="5" rx="0.5" fill="#E97627" />
        <circle cx="12" cy="12" r="2.5" fill="#E97627" />
      </svg>
    ),
  },
  {
    name: 'Excel',
    category: 'Spreadsheets',
    color: '#107C41',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-6.5 14l-2-3.5-2 3.5H6.2l3.2-5.1-3-4.9h2.3l1.8 3.3 1.8-3.3h2.3l-3 4.9 3.2 5.1h-2.3zM18 17h-2.5v-2H18v2zm0-4h-2.5v-2H18v2zm0-4h-2.5V7H18v2z" />
      </svg>
    ),
  },
  {
    name: 'Pandas',
    category: 'Data Wrangling',
    color: '#FF29C7',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <rect x="4" y="3" width="4" height="18" rx="1" fill="#FF29C7" />
        <rect x="10" y="8" width="4" height="13" rx="1" fill="#FF29C7" opacity="0.8" />
        <rect x="16" y="5" width="4" height="16" rx="1" fill="#FF29C7" opacity="0.6" />
        <circle cx="6" cy="6" r="1.5" fill="#FFFFFF" />
        <circle cx="12" cy="11" r="1.5" fill="#FFFFFF" />
        <circle cx="18" cy="8" r="1.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'NumPy',
    category: 'Numerical',
    color: '#4DABCF',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" />
        <path d="M3 7l9 5 9-5" />
        <path d="M12 12v10" />
        <path d="M8 9.5l8 4.5" />
      </svg>
    ),
  },
  {
    name: 'R',
    category: 'Statistics',
    color: '#276DC3',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm1.2 14.8h-2.4l-1.8-3.4H7.6v3.4H5.4V6.8h4.6c2.4 0 3.8 1.1 3.8 3.1 0 1.5-.9 2.5-2.2 2.9l2.6 4zm-4.2-5.4h2c1.1 0 1.7-.5 1.7-1.4 0-.8-.6-1.3-1.7-1.3H9v2.7z" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    category: 'Relational DB',
    color: '#336791',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12 2a9 9 0 00-9 9c0 3.8 2.4 7.1 5.9 8.3-.1-.5-.1-1.1 0-1.6.4-1.8 1.9-3.2 3.7-3.4-.3-.8-.3-1.7.1-2.5.6-1.2 1.9-2 3.3-2 1.1 0 2.1.5 2.8 1.4.5-.2 1-.3 1.5-.3 1.8 0 3.3 1.2 3.7 2.9 1.2-1.2 1.9-2.8 1.9-4.8 0-4.9-4-9-8.9-9z" />
      </svg>
    ),
  },
  {
    name: 'Snowflake',
    category: 'Data Warehouse',
    color: '#29B5E8',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12 1v22m-7.8-4.5l15.6-9m-15.6 0l15.6 9" stroke="#29B5E8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2.5" fill="#29B5E8" />
        <circle cx="12" cy="2" r="1.5" fill="#29B5E8" />
        <circle cx="12" cy="22" r="1.5" fill="#29B5E8" />
        <circle cx="4.2" cy="7.5" r="1.5" fill="#29B5E8" />
        <circle cx="19.8" cy="16.5" r="1.5" fill="#29B5E8" />
        <circle cx="4.2" cy="16.5" r="1.5" fill="#29B5E8" />
        <circle cx="19.8" cy="7.5" r="1.5" fill="#29B5E8" />
      </svg>
    ),
  },
  {
    name: 'Jupyter',
    category: 'Notebooks',
    color: '#F37626',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <circle cx="12" cy="5" r="2.5" fill="#F37626" />
        <circle cx="12" cy="19" r="2.5" fill="#F37626" />
        <circle cx="19" cy="14" r="1.5" fill="#F37626" />
        <path d="M4 12c0-3.3 3.6-6 8-6s8 2.7 8 6-3.6 6-8 6-8-2.7-8-6z" fill="none" stroke="#F37626" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: 'Git',
    category: 'Version Control',
    color: '#F05032',
    svg: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M21.7 11.3l-9-9a1.5 1.5 0 00-2.1 0l-1.8 1.8 2.3 2.3a1.8 1.8 0 012.3 2.3l2.2 2.2a1.8 1.8 0 11-1.1 1l-2-2v4.5a1.8 1.8 0 11-1.5 0v-4.7a1.8 1.8 0 01-1-2.3L7.7 5.1 2.3 10.5a1.5 1.5 0 000 2.1l9 9a1.5 1.5 0 002.1 0l8.3-8.2a1.5 1.5 0 000-2.1z" />
      </svg>
    ),
  },
];

export const TechStack: React.FC = () => {
  return (
    <section id="tools" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span className="section-tag">ANALYTICS ARSENAL</span>
          <h2 className="section-heading-lg">
            TOOLS <span className="text-gradient-neon">I USE</span>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14.5px',
              color: 'var(--text-secondary)',
              maxWidth: '640px',
              margin: '0 auto',
            }}
          >
            A curated stack of statistical programming languages, cloud data warehouses, and executive BI visualization engines.
          </p>
        </div>

        {/* Long Horizontal Glass Panel */}
        <div
          className="glass-panel"
          style={{
            borderRadius: '16px',
            padding: '24px 28px',
            border: '1px solid rgba(125, 100, 255, 0.35)',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.6)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle top/bottom luminous border lines */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '1px',
              background: 'linear-gradient(90deg, transparent, var(--neon-pink), var(--neon-cyan), transparent)',
            }}
          />

          {/* Horizontally scrollable container on smaller screens */}
          <div
            className="tech-scroll-container"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              overflowX: 'auto',
              paddingBottom: '8px',
              scrollbarWidth: 'thin',
            }}
          >
            {TECH_ITEMS.map((item) => (
              <div
                key={item.name}
                className="tech-item-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '88px',
                  padding: '16px 12px',
                  borderRadius: '10px',
                  background: 'rgba(3, 6, 17, 0.6)',
                  border: '1px solid rgba(125, 100, 255, 0.2)',
                  transition: 'all 0.25s ease',
                  cursor: 'pointer',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = item.color;
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = `0 8px 24px rgba(0, 0, 0, 0.6), 0 0 16px ${item.color}55`;
                  e.currentTarget.style.background = 'rgba(11, 16, 36, 0.9)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(125, 100, 255, 0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.background = 'rgba(3, 6, 17, 0.6)';
                }}
              >
                {/* Icon with colored glow */}
                <div
                  style={{
                    color: item.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '10px',
                    filter: `drop-shadow(0 0 8px ${item.color}66)`,
                  }}
                >
                  {item.svg}
                </div>

                {/* Small Label Beneath */}
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    color: 'var(--text-primary)',
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.name}
                </span>

                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '9px',
                    color: 'var(--text-muted)',
                    marginTop: '2px',
                  }}
                >
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .tech-scroll-container::-webkit-scrollbar {
          height: 4px;
        }
        .tech-scroll-container::-webkit-scrollbar-thumb {
          background: rgba(125, 100, 255, 0.4);
          border-radius: 2px;
        }
      `}</style>
    </section>
  );
};
