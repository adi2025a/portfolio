import React from 'react';
import { profile } from '../data';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-block">
      <div className="section-container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="brand-dot" />
            <span className="footer-name">{profile.name}</span>
            <span className="footer-pipe">/</span>
            <span className="footer-title">{profile.title}</span>
          </div>

          <button
            type="button"
            className="btn-back-to-top"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          </div>
          <div className="footer-aesthetic-tag">
            <span className="mono-subtext">MINIMALIST MONOCHROME EDITION • DATA DRIVEN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
