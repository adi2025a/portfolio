import React from 'react';
import { timeline } from '../data';
import { DynamicIcon } from './DynamicIcon';

export const TimelineSection: React.FC = () => {
  if (!timeline || timeline.length === 0) return null;

  return (
    <section id="timeline" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-index">06</span>
            <span className="kicker-line" />
            <span className="kicker-label">EVOLUTIONARY MILESTONES</span>
          </div>
          <h2 className="section-heading">Engineering Journey</h2>
          <p className="section-subheading">
            From algorithmic foundations and competitive DSA to cutting-edge GenAI security architectures.
          </p>
        </div>

        {/* Timeline Stream */}
        <div className="timeline-stream">
          <div className="timeline-rail" />

          {timeline.map((item, idx) => (
            <div key={item.id} className="timeline-entry">
              {/* Node Marker */}
              <div className="timeline-node-wrap">
                <div className="timeline-node">
                  <DynamicIcon name={item.icon} size={16} />
                </div>
              </div>

              {/* Timeline Card */}
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <span className="timeline-year-badge">{item.year}</span>
                  <span className="mono-subtext">// STEP {String(idx + 1).padStart(2, '0')}</span>
                </div>

                <h3 className="timeline-entry-title">{item.title}</h3>
                <p className="timeline-entry-desc">{item.description}</p>

                {/* Topics Pills */}
                <div className="timeline-topics-wrap">
                  {item.topics.map((topic, tIdx) => (
                    <span key={tIdx} className="mono-pill">
                      {topic}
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
