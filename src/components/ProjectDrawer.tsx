import React, { useEffect } from 'react'
import { ArrowUpRight, Code2, X } from 'lucide-react'
import type { PortfolioProject } from './ScrollWipeGallery'

interface ProjectDrawerProps {
  project: PortfolioProject | null
  onClose: () => void
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [project, onClose])

  if (!project) return null

  const hasLiveDemo = project.demo && project.demo !== '#' && project.demo !== project.github

  return (
    <>
      <div
        className="modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--hairline)', paddingBottom: 16 }}>
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            CASE STUDY — {project.id.toUpperCase()}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase' }}
          >
            Close <X size={16} />
          </button>
        </div>

        <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', border: '1px solid var(--hairline)' }}>
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div>
          <h3 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 1.05 }}>
            {project.title}
          </h3>
          <p className="ed-micro" style={{ color: 'var(--ink-muted)', marginTop: 8 }}>
            {project.tagline}
          </p>
        </div>

        <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
          {project.description}
        </p>

        <div>
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            KEY CAPABILITIES
          </span>
          <ul className="exp-bullets" style={{ marginTop: 12 }}>
            {project.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        </div>

        <div>
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            ARCHITECTURE STACK
          </span>
          <div className="tag-row" style={{ marginTop: 12 }}>
            {project.tech.map((t) => (
              <span key={t} className="ed-tag">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 16, borderTop: '1px solid var(--hairline)', marginTop: 'auto' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ed-btn ed-btn-primary"
          >
            <Code2 size={14} /> Source Code <ArrowUpRight size={14} />
          </a>
          {hasLiveDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-btn"
            >
              Live / Paper <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </>
  )
}
