import React from 'react';
import { experience } from '../data';
import { DynamicIcon } from './DynamicIcon';
import { ExternalLink, Calendar, MapPin, Check } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-index">03</span>
            <span className="kicker-line" />
            <span className="kicker-label">INDUSTRY TRACK RECORD</span>
          </div>
          <h2 className="section-heading">Work Experience</h2>
          <p className="section-subheading">
            Engineering production LLM pipelines, autonomous agents, and enterprise AI consulting.
          </p>
        </div>

        {/* Experience Timeline Stream */}
        <div className="experience-stream">
          {experience.map((exp) => {
            const hasCompanyUrl = exp.companyUrl && exp.companyUrl !== '#';

            const isCurrent =
              exp.endDate?.toLowerCase().trim() === 'present' ||
              Boolean(exp.current && !/\d{4}/.test(exp.endDate ?? ''));

            return (
              <div key={exp.id} className="experience-card">
                {/* Header row with role & status */}
                <div className="experience-card-header">
                  <div className="exp-role-meta">
                    <div className="exp-icon-wrap">
                      <DynamicIcon name={exp.icon} size={18} />
                    </div>
                    <div>
                      <h3 className="exp-role-title">{exp.role}</h3>
                      <div className="exp-company-row">
                        {hasCompanyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="exp-company-link"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink size={13} />
                          </a>
                        ) : (
                          <span className="exp-company-name">{exp.company}</span>
                        )}
                        <span className="exp-dot-separator">•</span>
                        <span className="exp-location">
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dates & Current Tag */}
                  <div className="exp-date-meta">
                    <div className="exp-date-range">
                      <Calendar size={13} />
                      <span>
                        {exp.startDate} — {exp.endDate}
                      </span>
                    </div>
                    {isCurrent && (
                      <span className="status-pill-active">PRESENT / ACTIVE</span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="exp-description">{exp.description}</p>

                {/* Achievements list */}
                <div className="exp-achievements">
                  <span className="exp-section-title">KEY IMPACT & DELIVERABLES</span>
                  <ul className="exp-achievements-list">
                    {exp.achievements.map((ach, achIdx) => (
                      <li key={achIdx} className="exp-achievement-item">
                        <Check size={14} className="achievement-check" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech tags */}
                <div className="exp-tech-row">
                  <span className="tech-row-label">TECH STACK:</span>
                  <div className="exp-tech-tags">
                    {exp.tech.map((t, tIdx) => (
                      <span key={tIdx} className="mono-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
