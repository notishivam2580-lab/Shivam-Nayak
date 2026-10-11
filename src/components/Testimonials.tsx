import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((current) => (current === 0 ? TESTIMONIALS.length - 1 : current - 1));
  };

  const next = () => {
    setActiveIndex((current) => (current === TESTIMONIALS.length - 1 ? 0 : current + 1));
  };

  return (
    <section id="testimonials" className="section-wrapper" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Heading & Carousel Controls */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '20px',
            marginBottom: '48px',
          }}
        >
          <div>
            <span className="section-tag">TESTIMONIALS</span>
            <h2 className="section-heading-lg" style={{ marginBottom: '8px' }}>
              KIND <span className="text-gradient-neon">WORDS</span>
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                color: 'var(--text-secondary)',
              }}
            >
              Direct feedback from founders and team leads on delivered analytics & BI solutions.
            </p>
          </div>

          {/* Carousel Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={prev}
              className="btn-glass"
              style={{
                width: '42px',
                height: '42px',
                padding: 0,
                borderRadius: '50%',
              }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="btn-glass"
              style={{
                width: '42px',
                height: '42px',
                padding: 0,
                borderRadius: '50%',
              }}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div
          className="testimonials-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: TESTIMONIALS.length === 2 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
            gap: '28px',
            alignItems: 'stretch',
          }}
        >
          {TESTIMONIALS.map((item, index) => {
            const isHighlighted = activeIndex === index;
            return (
              <div
                key={item.id}
                className="cyber-card testimonial-card-item"
                style={{
                  borderRadius: '14px',
                  padding: '32px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: isHighlighted ? 'rgba(16, 23, 54, 0.9)' : 'rgba(11, 16, 36, 0.75)',
                  backdropFilter: 'blur(16px)',
                  border: isHighlighted ? '1px solid var(--neon-pink)' : '1px solid var(--border-neon)',
                  boxShadow: isHighlighted
                    ? '0 16px 40px rgba(0, 0, 0, 0.7), 0 0 25px rgba(255, 41, 199, 0.25)'
                    : '0 8px 30px rgba(0, 0, 0, 0.5)',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                }}
                onClick={() => setActiveIndex(index)}
              >
                {/* Subtle Top Quotation Icon */}
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '20px',
                    }}
                  >
                    <Quote
                      size={28}
                      style={{
                        color: isHighlighted ? 'var(--neon-pink)' : 'var(--neon-cyan)',
                        opacity: 0.8,
                      }}
                    />
                    {/* Stars */}
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="#FFD700" color="#FFD700" />
                      ))}
                    </div>
                  </div>

                  {/* Quote Text */}
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '15.5px',
                      fontStyle: 'italic',
                      lineHeight: 1.7,
                      color: 'var(--text-primary)',
                      marginBottom: '28px',
                    }}
                  >
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(125, 100, 255, 0.25)',
                  }}
                >
                  {/* Small Circular Avatar */}
                  <div
                    style={{
                      position: 'relative',
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '2px solid var(--neon-pink)',
                      boxShadow: '0 0 12px rgba(255, 41, 199, 0.45)',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={item.avatar}
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center 20%',
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '15px',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {item.name}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: 'var(--text-secondary)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {item.role}
                      {item.company ? ` • ${item.company}` : ''}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .testimonials-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </section>
  );
};
