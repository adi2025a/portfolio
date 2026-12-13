import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { projects } from '../data'

export type PortfolioProject = (typeof projects)[number]

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const

interface ScrollWipeGalleryProps {
  onSelectProject: (project: PortfolioProject) => void
  onActiveProjectChange?: (index: number) => void
}

export function ScrollWipeGallery({
  onSelectProject,
  onActiveProjectChange,
}: ScrollWipeGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const itemRefs = useRef<(HTMLElement | null)[]>([])
  const shouldReduceMotion = useReducedMotion() ?? false

  useEffect(() => {
    const handleScroll = () => {
      const triggerY = window.innerHeight * 0.42
      let nextIndex = 0

      itemRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          nextIndex = idx
        }
      })

      setActiveIndex((prev) => {
        if (prev !== nextIndex) {
          onActiveProjectChange?.(nextIndex)
          return nextIndex
        }
        return prev
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [onActiveProjectChange])

  const activeProject = projects[activeIndex] ?? projects[0]
  const totalLabel = String(projects.length).padStart(2, '0')

  const jumpToProject = (index: number) => {
    const el = itemRefs.current[index]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="works" aria-label="Selected Works" className="ed-section">
      <div className="ed-container">
        <div className="works-header">
          <div>
            <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
              02 / SELECTED WORKS
            </span>
            <h2
              style={{
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                marginTop: 10,
                textTransform: 'uppercase',
                lineHeight: 0.98,
              }}
            >
              AI Systems &amp; Research
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => jumpToProject(idx)}
                className="ed-micro"
                style={{
                  padding: '6px 10px',
                  border: '1px solid',
                  borderColor:
                    idx === activeIndex
                      ? 'var(--robo-accent)'
                      : 'var(--hairline)',
                  color:
                    idx === activeIndex
                      ? 'var(--robo-accent)'
                      : 'var(--ink-muted)',
                  transition: 'all 0.2s ease',
                }}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
            <span className="ed-micro" style={{ color: 'var(--ink-muted)', marginLeft: 4 }}>
              / {totalLabel}
            </span>
          </div>
        </div>

        <div className="works-split">
          {/* Left Column: Naturally scrolling written project dossiers */}
          <div className="works-list">
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex
              const hasLiveDemo =
                project.demo &&
                project.demo !== '#' &&
                project.demo !== project.github

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  className={`works-card ${isActive ? 'is-active' : ''}`}
                >
                  <div className="works-card-meta">
                    <span
                      className="ed-micro"
                      style={{
                        color: isActive
                          ? 'var(--robo-accent)'
                          : 'var(--ink-muted)',
                      }}
                    >
                      PROJECT {String(idx + 1).padStart(2, '0')} / {totalLabel}
                    </span>
                    <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                      {project.tagline}
                    </span>
                  </div>

                  <h3 className="works-card-title">{project.title}</h3>

                  <p className="works-card-desc">{project.description}</p>

                  {/* Inline preview image on mobile/tablet (< 960px) */}
                  <button
                    type="button"
                    className="works-mobile-preview"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title} preview`}
                  >
                    <img src={project.image} alt={project.title} />
                  </button>

                  <ul className="exp-bullets" style={{ marginTop: 14 }}>
                    {project.features.slice(0, 4).map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>

                  <div className="tag-row" style={{ marginTop: 18 }}>
                    {project.tech.map((t) => (
                      <span key={t} className="ed-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="works-card-actions">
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
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="ed-btn"
                    >
                      Visual Preview <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Right Column: Sticky framed visual preview that wipes cleanly between projects */}
          <div className="works-sticky-col">
            <div className="works-preview-frame">
              <div className="works-preview-bar">
                <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                  FIG. {String(activeIndex + 1).padStart(2, '0')} — {activeProject.title.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject)}
                  className="ed-micro"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  Expand <ArrowUpRight size={12} />
                </button>
              </div>

              <button
                type="button"
                className="works-preview-stage"
                onClick={() => onSelectProject(activeProject)}
                aria-label={`Open ${activeProject.title} case study`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeProject.id}
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="works-preview-img"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.6 }
                    }
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                    }
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.6 }
                    }
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  />
                </AnimatePresence>
              </button>

              <div className="works-preview-caption">
                <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                  {activeProject.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
