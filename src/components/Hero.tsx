import React, { useState, useEffect } from 'react';
import { profile, socialLinks } from '../data';
import { DynamicIcon } from './DynamicIcon';
import { ArrowUpRight, FileText, ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for rotatingRoles
  useEffect(() => {
    if (!profile.rotatingRoles || profile.rotatingRoles.length === 0) return;

    const currentRole = profile.rotatingRoles[roleIndex % profile.rotatingRoles.length];
    const typingSpeed = isDeleting ? 40 : 80;
    const pauseDuration = 2200;

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && displayText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
      }, 200);
    } else {
      timeout = setTimeout(() => {
        const nextText = isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1);
        setDisplayText(nextText);
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-glow-grid" />
      <div className="section-container hero-inner">
        {/* Availability / Location Pill */}
        <div className="hero-status-bar">
          <div className="status-indicator">
            <span className="status-ping" />
            <span className="status-dot" />
          </div>
          <span className="mono-subtext">AVAILABLE FOR ROLES & COLLABORATION</span>
          <span className="status-separator">/</span>
          <span className="mono-subtext">{profile.location}</span>
        </div>

        {/* Primary Name Display */}
        <h1 className="hero-headline">
          {profile.name}
        </h1>

        {/* Dynamic Rotating Role / Typewriter */}
        <div className="hero-role-wrapper">
          <span className="hero-role-prefix">Specialized in</span>
          <span className="hero-role-dynamic">
            {displayText}
            <span className="hero-cursor">_</span>
          </span>
        </div>

        {/* Title Subheading from profile.title */}
        <p className="hero-title-sub">
          {profile.title}
        </p>

        {/* Summary text */}
        <p className="hero-summary">
          {profile.summary}
        </p>

        {/* Highlights Pills dynamically from profile.highlights */}
        {profile.highlights && profile.highlights.length > 0 && (
          <div className="hero-highlights-wrap">
            {profile.highlights.map((highlight, idx) => (
              <span key={idx} className="mono-pill highlight-pill">
                <span className="pill-prefix">#</span>
                {highlight}
              </span>
            ))}
          </div>
        )}

        {/* CTA Actions */}
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            <span>Explore Projects</span>
            <ChevronRight size={16} />
          </a>

          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target={profile.resumeUrl.startsWith('http') ? '_blank' : undefined}
              rel={profile.resumeUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="btn btn-secondary"
            >
              <FileText size={16} />
              <span>Resume</span>
              <ArrowUpRight size={14} />
            </a>
          )}

          <a href="#contact" className="btn btn-outline">
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Social Links Row */}
        <div className="hero-social-row">
          <span className="mono-subtext">CONNECT //</span>
          <div className="hero-social-links">
            {socialLinks.map((item, idx) => {
              const isEmail = item.icon === 'mail' || item.label.toLowerCase() === 'email';
              const href = isEmail && !item.url.startsWith('mailto:') ? `mailto:${item.url}` : item.url;
              return (
                <a
                  key={idx}
                  href={href}
                  target={isEmail ? undefined : '_blank'}
                  rel={isEmail ? undefined : 'noopener noreferrer'}
                  className="hero-social-btn"
                  title={item.label}
                  aria-label={item.label}
                >
                  <DynamicIcon name={item.icon} size={16} />
                  <span className="social-label">{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
