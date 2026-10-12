import React, { useState, useEffect } from 'react';
import { profile } from '../data';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Hackathons', href: '#hackathons' },
    { label: 'Skills', href: '#skills' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand / Logo */}
        <a href="#top" className="navbar-brand">
          <span className="brand-dot" />
          <span className="brand-text">{profile.name}</span>
          <span className="brand-sub">/ portfolio</span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="navbar-desktop-nav" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target={profile.resumeUrl.startsWith('http') ? '_blank' : undefined}
              rel={profile.resumeUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="navbar-resume-btn"
              title="View Resume"
            >
              <FileText size={14} />
              <span>Resume</span>
              <ArrowUpRight size={13} className="resume-arrow-icon" />
            </a>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-modal="true">
          <div className="mobile-nav-inner">
            <div className="mobile-nav-header">
              <span className="mono-subtext">NAVIGATION</span>
              <button
                type="button"
                className="mobile-close-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <ul className="mobile-nav-list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="mobile-nav-item"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} className="mobile-nav-arrow" />
                  </a>
                </li>
              ))}
            </ul>
            {profile.resumeUrl && (
              <div className="mobile-resume-wrap">
                <a
                  href={profile.resumeUrl}
                  target={profile.resumeUrl.startsWith('http') ? '_blank' : undefined}
                  rel={profile.resumeUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="btn btn-primary full-width"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FileText size={16} />
                  <span>View Resume</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
