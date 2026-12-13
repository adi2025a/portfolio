import React from 'react'
import { ArrowDown, ArrowUpRight, VolumeX } from 'lucide-react'
import { profile } from '../data'

interface HeroProps {
  onShutUpRobot?: () => void
  onShutUpHover?: (hovered: boolean) => void
}

export const Hero: React.FC<HeroProps> = ({ onShutUpRobot, onShutUpHover }) => {
  const scrollToWorks = () => {
    const el = document.getElementById('works')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="ed-hero">
      <div className="ed-container">
        <div
          style={{
            marginBottom: 'clamp(20px, 3vw, 32px)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            00 / EDITORIAL PORTFOLIO — {profile.location.toUpperCase()}
          </span>
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            RAG · LLM SECURITY · MULTI-AGENT SYSTEMS
          </span>
        </div>

        <div className="ed-hero-stage">
          <div className="ed-hero-left">
            <h1 className="ed-hero-title">
              Aditya
              <br />
              Singh
            </h1>

            <div className="ed-hero-meta-compact">
              <p className="ed-hero-summary">{profile.summary}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                  CURRENT FOCUS
                </span>
                <span style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
                  AI Engineer @ SISGAIN · Production LLMs &amp; Agentic Workflows
                </span>
              </div>

              <div className="ed-hero-actions" style={{ justifyContent: 'flex-start' }}>
                <button type="button" onClick={scrollToWorks} className="ed-btn ed-btn-primary">
                  Selected Works <ArrowDown size={14} />
                </button>
                <a href="#/resume" className="ed-btn">
                  Resume <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Right column below Toothless in Hero */}
          <div className="ed-hero-guide-slot">
            {onShutUpRobot && (
              <button
                type="button"
                onClick={onShutUpRobot}
                onMouseEnter={() => onShutUpHover?.(true)}
                onMouseLeave={() => onShutUpHover?.(false)}
                className="ed-btn ed-hero-shutup-btn"
                title="Switch to the plain resume view"
              >
                <VolumeX size={14} /> Shut up, Toothless
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
