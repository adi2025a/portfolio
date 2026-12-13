import React from 'react'
import { skills } from '../data'

export const StackSection: React.FC = () => {
  return (
    <section id="stack" className="ed-section">
      <div className="ed-container">
        <div className="ed-grid">
          <div className="ed-sticky-col">
            <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
              03 / CAPABILITIES
            </span>
            <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 800, letterSpacing: '-0.02em', marginTop: 12, textTransform: 'uppercase', lineHeight: 1 }}>
              Technical Stack
            </h2>
            <p style={{ fontSize: 14, color: 'var(--ink-secondary)', marginTop: 14, lineHeight: 1.6 }}>
              Core frameworks, vector stores, and infrastructure used across production AI systems and research.
            </p>
          </div>

          <div className="stack-grid">
            {skills.map((group, idx) => (
              <div key={group.category} className="stack-cell">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                    {group.items.length} TOOLS
                  </span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>
                  {group.category}
                </h3>
                <div className="stack-items">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
