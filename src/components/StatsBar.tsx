import React from 'react';
import { achievements } from '../data';
import { DynamicIcon } from './DynamicIcon';

export const StatsBar: React.FC = () => {
  if (!achievements || achievements.length === 0) return null;

  return (
    <section className="stats-section" aria-label="Key Milestones">
      <div className="section-container">
        <div className="stats-grid">
          {achievements.map((item) => (
            <div key={item.id} className="stat-card">
              <div className="stat-icon-wrap">
                <DynamicIcon name={item.icon} size={20} className="stat-icon" />
              </div>
              <div className="stat-content">
                <div className="stat-value-row">
                  <span className="stat-value">{item.value}</span>
                  {item.suffix && <span className="stat-suffix">{item.suffix}</span>}
                </div>
                <div className="stat-label">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
