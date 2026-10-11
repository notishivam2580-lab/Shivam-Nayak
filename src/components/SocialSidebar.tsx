import React from 'react';
import { Globe, User, LayoutGrid, Mail } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

interface SocialSidebarProps {
  onOpenContact: () => void;
}

export const SocialSidebar: React.FC<SocialSidebarProps> = ({ onOpenContact }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    {
      id: 'globe',
      icon: <Globe size={16} />,
      label: 'Portfolio Home',
      action: () => scrollTo('hero'),
    },
    {
      id: 'profile',
      icon: <User size={16} />,
      label: 'About Shivam',
      action: () => scrollTo('about'),
    },
    {
      id: 'grid',
      icon: <LayoutGrid size={16} />,
      label: 'Projects',
      action: () => scrollTo('projects'),
    },
    {
      id: 'mail',
      icon: <Mail size={16} />,
      label: 'Contact',
      action: onOpenContact,
    },
  ];

  const socialLinks = [
    {
      id: 'linkedin',
      icon: <LinkedinIcon size={15} />,
      label: 'LinkedIn Profile',
      url: 'https://www.linkedin.com/feed/',
    },
    {
      id: 'github',
      icon: <GithubIcon size={15} />,
      label: 'GitHub Profile',
      url: 'https://github.com/',
    },
  ];

  return (
    <div
      className="social-sidebar-wrap"
      style={{
        position: 'fixed',
        left: '24px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 40,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
      }}
      aria-label="Quick navigation and social links toolbar"
    >
      {/* Decorative vertical line */}
      <div
        style={{
          width: '1px',
          height: '36px',
          background: 'linear-gradient(to bottom, transparent, rgba(125, 100, 255, 0.4))',
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          background: 'rgba(11, 16, 36, 0.7)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          padding: '8px 6px',
          borderRadius: '24px',
          border: '1px solid var(--border-neon)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        }}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={item.action}
            title={item.label}
            aria-label={item.label}
            className="social-sidebar-btn"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              background: 'transparent',
              transition: 'all 0.25s ease',
              position: 'relative',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--neon-pink)';
              e.currentTarget.style.background = 'rgba(255, 41, 199, 0.15)';
              e.currentTarget.style.boxShadow = '0 0 12px rgba(255, 41, 199, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {item.icon}
          </button>
        ))}

        {/* Subtle separator */}
        <div
          style={{
            width: '18px',
            height: '1px',
            background: 'rgba(125, 100, 255, 0.35)',
            margin: '2px auto',
          }}
        />

        {socialLinks.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={item.label}
            aria-label={item.label}
            className="social-sidebar-btn"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              background: 'transparent',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--neon-cyan)';
              e.currentTarget.style.background = 'rgba(37, 223, 255, 0.15)';
              e.currentTarget.style.boxShadow = '0 0 12px rgba(37, 223, 255, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {item.icon}
          </a>
        ))}
      </div>

      <div
        style={{
          width: '1px',
          height: '36px',
          background: 'linear-gradient(to top, transparent, rgba(125, 100, 255, 0.4))',
        }}
      />

      <style>{`
        @media (max-width: 1024px) {
          .social-sidebar-wrap {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
