import { ArrowUp, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'GitHub':
        return <GithubIcon size={15} />;
      case 'LinkedIn':
        return <LinkedinIcon size={15} />;
      default:
        return null;
    }
  };

  return (
    <footer
      style={{
        position: 'relative',
        backgroundColor: '#02040B',
        borderTop: '1px solid rgba(125, 100, 255, 0.25)',
        padding: '36px 0',
        zIndex: 10,
      }}
    >
      <div className="container">
        <div
          className="footer-grid"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          {/* Left: Brand & Copyright */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'var(--font-heading)',
                fontSize: '18px',
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: '#FFFFFF',
              }}
            >
              <span>SHIVAM</span>
              <span style={{ color: 'var(--neon-pink)', textShadow: '0 0 10px rgba(255, 41, 199, 0.8)' }}>✦</span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'var(--text-muted)',
              }}
            >
              © 2026 Shivam Nayak. All rights reserved.
            </span>
          </div>

          {/* Center: Attribution */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
            }}
          >
            <span>DESIGNED & CODED WITH</span>
            <Heart size={13} fill="var(--neon-pink)" color="var(--neon-pink)" style={{ filter: 'drop-shadow(0 0 4px var(--neon-pink))' }} />
            <span>BY SHIVAM NAYAK</span>
          </div>

          {/* Right: Social Links & Back to Top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              {PERSONAL_INFO.socials.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.name}
                  aria-label={item.name}
                  style={{
                    color: 'var(--text-secondary)',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--neon-cyan)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {getSocialIcon(item.name)}
                </a>
              ))}
            </div>

            <button
              onClick={scrollToTop}
              className="btn-glass"
              style={{
                width: '34px',
                height: '34px',
                padding: 0,
                borderRadius: '50%',
              }}
              title="Return to top"
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 18px !important;
          }
        }
      `}</style>
    </footer>
  );
};
