import React from 'react';
import { ArrowRight } from 'lucide-react';
import { StatsBar } from './StatsBar';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: '100px',
        paddingBottom: '40px',
        overflow: 'hidden',
      }}
    >
      {/* Main Hero Split Content */}
      <div className="container" style={{ position: 'relative', zIndex: 10, flex: 1, display: 'flex', alignItems: 'center' }}>
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '48% 52%',
            alignItems: 'center',
            width: '100%',
            position: 'relative',
          }}
        >
          {/* Left Column (48% width) */}
          <div
            className="hero-left-col"
            style={{
              display: 'flex',
              flexDirection: 'column',
              zIndex: 10,
              paddingRight: '20px',
            }}
          >
            {/* Oversized Hero Heading */}
            <h1
              style={{
                display: 'flex',
                flexDirection: 'column',
                lineHeight: 0.9,
                marginBottom: '36px',
                userSelect: 'none',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3.4rem, 8.8vw, 8.8rem)',
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  color: '#FFFFFF',
                  textShadow: '0 0 35px rgba(255, 255, 255, 0.35), 0 0 10px rgba(255, 41, 199, 0.4)',
                }}
              >
                SHIVAM
              </span>
              <span
                className="text-gradient-neon"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3.2rem, 8.2vw, 8.2rem)',
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  marginTop: '-5px',
                  filter: 'drop-shadow(0 0 25px rgba(155, 66, 255, 0.45))',
                }}
              >
                NAYAK
              </span>
            </h1>

            {/* CTA Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <button
                onClick={() => scrollTo('projects')}
                className="btn-neon-pink"
                id="hero-view-projects-btn"
                style={{
                  padding: '14px 30px',
                  fontSize: '13px',
                }}
              >
                <span>VIEW PROJECTS</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => scrollTo('about')}
                className="btn-glass"
                id="hero-about-me-btn"
                style={{
                  padding: '14px 28px',
                  fontSize: '13px',
                }}
              >
                <span>ABOUT ME</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Direct Social Links */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginTop: '22px',
                flexWrap: 'wrap',
              }}
            >
              <a
                href="https://www.linkedin.com/feed/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  fontSize: '12px',
                  borderRadius: '20px',
                }}
              >
                <LinkedinIcon size={14} />
                <span>LINKEDIN</span>
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  fontSize: '12px',
                  borderRadius: '20px',
                }}
              >
                <GithubIcon size={14} />
                <span>GITHUB</span>
              </a>
            </div>
          </div>

          {/* Right Column (52% width - Hero Artwork) */}
          <div
            className="hero-right-col"
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              minHeight: '520px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Artwork Container with Dark Edge Blend Gradients */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxHeight: '680px',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(255, 41, 199, 0.15)',
                border: '1px solid rgba(125, 100, 255, 0.3)',
              }}
            >
              <img
                src="/assets/hero.jpg"
                alt="Shivam Nayak - Cyberpunk Creative Coder in techwear with illuminated visor in neon city"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'contrast(1.08) brightness(1.02)',
                  transform: 'scale(1.01)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />

              {/* Edge Gradient Overlays to seamlessly blend with background */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background: `
                    linear-gradient(to right, rgba(3, 6, 17, 0.95) 0%, rgba(3, 6, 17, 0.4) 22%, transparent 55%),
                    linear-gradient(to top, rgba(3, 6, 17, 0.95) 0%, rgba(3, 6, 17, 0.3) 25%, transparent 60%),
                    linear-gradient(to bottom, rgba(3, 6, 17, 0.7) 0%, transparent 20%)
                  `,
                }}
              />

            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Statistics Panel */}
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <StatsBar />
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px;
          }
          .hero-left-col {
            padding-right: 0 !important;
          }
          .hero-right-col {
            min-height: 400px !important;
          }
        }
      `}</style>
    </section>
  );
};
