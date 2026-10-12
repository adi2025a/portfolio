import React from 'react';
import { hackathons } from '../data';
import { Award, Calendar, MapPin, Check } from 'lucide-react';

export const HackathonsSection: React.FC = () => {
  if (!hackathons || hackathons.length === 0) return null;

  return (
    <section id="hackathons" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-index">04</span>
            <span className="kicker-line" />
            <span className="kicker-label">COMPETITIVE HONORS</span>
          </div>
          <h2 className="section-heading">Hackathons & Accolades</h2>
          <p className="section-subheading">
            Rapid prototyping, high-intensity hackathons, and award-winning AI solutions.
          </p>
        </div>

        {/* Hackathons Grid */}
        <div className="hackathons-grid">
          {hackathons.map((hack) => (
            <div key={hack.id} className="hackathon-card">
              {/* Event Image Banner */}
              <div className="hackathon-image-box">
                <img
                  src={hack.image}
                  alt={hack.title}
                  className="hackathon-image"
                  loading="lazy"
                />
                <div className="hackathon-image-overlay" />
                <div className="hackathon-badge">
                  <Award size={14} />
                  <span>HONOR</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="hackathon-body">
                <div className="hackathon-meta-row">
                  <span className="hackathon-role">{hack.role}</span>
                  <div className="hackathon-date">
                    <Calendar size={13} />
                    <span>{hack.date}</span>
                  </div>
                </div>

                <h3 className="hackathon-title">{hack.title}</h3>

                <div className="hackathon-host">
                  <MapPin size={13} />
                  <span>{hack.host}</span>
                </div>

                <p className="hackathon-description">{hack.description}</p>

                {/* Achievements */}
                <div className="hackathon-achievements">
                  <span className="mono-subtext">// RECOGNITIONS</span>
                  <ul className="hackathon-achievements-list">
                    {hack.achievements.map((ach, idx) => (
                      <li key={idx} className="hackathon-achievement-item">
                        <Check size={14} className="hackathon-check" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="hackathon-tech-pills">
                  {hack.tech.map((t, idx) => (
                    <span key={idx} className="mono-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
