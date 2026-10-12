import React from 'react';
import { profile } from '../data';
import { TechEcosystem } from './TechEcosystem';
import { MapPin, Briefcase, FileText, ArrowUpRight, Terminal } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-index">01</span>
            <span className="kicker-line" />
            <span className="kicker-label">BIOGRAPHY & CORE STACK</span>
          </div>
          <h2 className="section-heading">About Me</h2>
          <p className="section-subheading">
            Architecting scalable artificial intelligence, modular agent pipelines, and secure LLM systems.
          </p>
        </div>

        {/* 2-Column Grid: Left is Biography & Specs, Right is Interactive Radar */}
        <div className="about-grid">
          {/* Left Column: Bio Details */}
          <div className="about-details">
            <div className="bio-card">
              <div className="card-top-bar">
                <span className="mono-subtext">// BACKGROUND OVERVIEW</span>
                <span className="card-dot" />
              </div>
              <p className="bio-paragraph">{profile.about}</p>
              <p className="bio-paragraph secondary">{profile.summary}</p>

              {/* Meta specifications list */}
              <div className="about-meta-grid">
                <div className="about-meta-item">
                  <div className="meta-icon-box">
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <span className="meta-label">Domain</span>
                    <span className="meta-value">{profile.title}</span>
                  </div>
                </div>

                <div className="about-meta-item">
                  <div className="meta-icon-box">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="meta-label">Location</span>
                    <span className="meta-value">{profile.location}</span>
                  </div>
                </div>

                <div className="about-meta-item">
                  <div className="meta-icon-box">
                    <Terminal size={16} />
                  </div>
                  <div>
                    <span className="meta-label">Discipline</span>
                    <span className="meta-value">RAG, LLM Security & ML</span>
                  </div>
                </div>
              </div>

              {/* Resume download / link */}
              {profile.resumeUrl && (
                <div className="about-resume-cta">
                  <a
                    href={profile.resumeUrl}
                    target={profile.resumeUrl.startsWith('http') ? '_blank' : undefined}
                    rel={profile.resumeUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="btn btn-primary"
                  >
                    <FileText size={16} />
                    <span>View Resume</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Tech Ecosystem Constellation */}
          <div className="about-ecosystem-col">
            <TechEcosystem />
          </div>
        </div>
      </div>
    </section>
  );
};
