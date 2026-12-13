import { useEffect, useRef, useState, type RefObject } from 'react'
import {
  cubicBezier,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight, ChevronDown, Code2 } from 'lucide-react'
import { projects } from '../data'

export type PortfolioProject = (typeof projects)[number]

const TYPEFACE =
  "'Manrope', 'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif"

// Keep % on every value: mixing 0 with 0% breaks the tween and the clip silently drops.
const HIDDEN_CLIP = {
  down: 'inset(0% 0% 100% 0%)',
  right: 'inset(0% 100% 0% 0%)',
  up: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 0% 0% 100%)',
} as const

const REVEALED_CLIP = 'inset(0% 0% 0% 0%)'
const DIRECTIONS = ['down', 'right', 'up', 'left'] as const
type Direction = (typeof DIRECTIONS)[number]

// Alternating subtle dark surfaces so each directional wipe has a crisp visual edge
const LAYER_SURFACES = ['#0A0A0A', '#111113', '#0D0D0F', '#131315'] as const

const WIPE_SEQUENCE = projects.slice(1).map((project, index) => {
  const segment = 1 / (projects.length - 1)
  const segmentStart = index * segment
  const from = segmentStart + segment * 0.18
  const to = segmentStart + segment * 0.72
  return {
    project,
    index: index + 1,
    direction: DIRECTIONS[index % DIRECTIONS.length],
    surface: LAYER_SURFACES[(index + 1) % LAYER_SURFACES.length],
    from,
    to,
    settled: to + (to - from) * 0.45,
  }
})

const SECTION_HEIGHT = `${projects.length * 220}vh`
const TOTAL_LABEL = String(projects.length).padStart(2, '0')
const ENTER_TRACKING = 0.12
const SETTLED_TRACKING = -0.02
const ENTER_OFFSET = 40
const ENTER_EASE = cubicBezier(0.16, 1, 0.3, 1)

const ENTER_FROM = {
  down: { axis: 'y', sign: -1 },
  right: { axis: 'x', sign: -1 },
  up: { axis: 'y', sign: 1 },
  left: { axis: 'x', sign: 1 },
} as const

function findScrollContext(element: HTMLElement): {
  scroller: HTMLElement | null
  clipper: HTMLElement | null
} {
  let ancestor = element.parentElement
  let clipper: HTMLElement | null = null
  while (ancestor) {
    const { overflowY } = window.getComputedStyle(ancestor)
    if (overflowY !== 'visible') {
      if (!clipper) clipper = ancestor
      if (
        (overflowY === 'auto' || overflowY === 'scroll') &&
        ancestor.scrollHeight > ancestor.clientHeight
      ) {
        return { scroller: ancestor, clipper: clipper ?? ancestor }
      }
    }
    ancestor = ancestor.parentElement
  }
  return { scroller: null, clipper }
}

function useElementScrollProgress(targetRef: RefObject<HTMLElement | null>): {
  progress: MotionValue<number>
  viewportHeight: number | null
} {
  const progress = useMotionValue(0)
  const [viewportHeight, setViewportHeight] = useState<number | null>(null)

  useEffect(() => {
    const target = targetRef.current
    if (!target) return

    const { scroller: scrollContainer, clipper } = findScrollContext(target)
    let animationFrame: number | null = null

    const updateProgress = () => {
      animationFrame = null
      const rect = target.getBoundingClientRect()
      const containerTop = scrollContainer
        ? scrollContainer.getBoundingClientRect().top
        : 0
      const availableHeight = scrollContainer
        ? scrollContainer.clientHeight
        : window.innerHeight
      const nextViewportHeight =
        clipper && clipper !== scrollContainer
          ? Math.min(availableHeight, clipper.clientHeight)
          : availableHeight
      const cropped =
        !!clipper &&
        clipper !== scrollContainer &&
        clipper.clientHeight < rect.height
      const scrollDistance = Math.max(rect.height - nextViewportHeight, 1)
      const nextProgress = cropped
        ? 0
        : Math.min(Math.max((containerTop - rect.top) / scrollDistance, 0), 1)
      setViewportHeight(nextViewportHeight)
      progress.set(nextProgress)
    }

    const requestUpdate = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    scrollContainer?.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    const observer = new ResizeObserver(requestUpdate)
    observer.observe(scrollContainer ?? clipper ?? document.documentElement)
    if (clipper && clipper !== scrollContainer) observer.observe(clipper)

    return () => {
      scrollContainer?.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      observer.disconnect()
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
      }
    }
  }, [progress, targetRef])

  return { progress, viewportHeight }
}

function useWipeClip(
  progress: MotionValue<number>,
  from: number,
  to: number,
  hidden: string,
  reduceMotion: boolean,
): MotionValue<string> {
  const wipe = useTransform(progress, [from, to], [hidden, REVEALED_CLIP])
  const snap = useTransform(progress, (value) =>
    value < (from + to) / 2 ? hidden : REVEALED_CLIP,
  )
  return reduceMotion ? snap : wipe
}

type WipeStep = (typeof WIPE_SEQUENCE)[number]

function ProjectDossierContent({
  project,
  index,
  enter,
  direction,
  isInteractive,
  onSelectProject,
}: {
  project: PortfolioProject
  index: number
  enter?: MotionValue<number>
  direction?: Direction
  isInteractive: boolean
  onSelectProject: (project: PortfolioProject) => void
}) {
  const atRest = useMotionValue(1)
  const arrival = enter ?? atRest
  const from = direction ? ENTER_FROM[direction] : null
  const tracking = useTransform(
    arrival,
    [0, 1],
    [ENTER_TRACKING, SETTLED_TRACKING],
  )
  const letterSpacing = useTransform(tracking, (value) => `${value}em`)
  const offset = useTransform(
    arrival,
    [0, 1],
    [from ? ENTER_OFFSET * from.sign : 0, 0],
  )

  const hasLiveDemo =
    project.demo && project.demo !== '#' && project.demo !== project.github

  return (
    <div
      className="wipe-dossier"
      style={{ pointerEvents: isInteractive ? 'auto' : 'none' }}
    >
      <div className="ed-container">
        <div className="wipe-dossier-grid">
          {/* Left Column: Index, Tagline, Kinetic Title, Description & Links */}
          <div className="wipe-dossier-main">
            <div className="wipe-dossier-meta">
              <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                PROJECT {String(index + 1).padStart(2, '0')} / {TOTAL_LABEL}
              </span>
              <span className="ed-micro" style={{ color: 'var(--ink-secondary)' }}>
                {project.tagline}
              </span>
            </div>

            <motion.h3
              className="wipe-dossier-title"
              style={{
                letterSpacing,
                x: from?.axis === 'x' ? offset : 0,
                y: from?.axis === 'y' ? offset : 0,
              }}
            >
              {project.title}
            </motion.h3>

            <p className="wipe-dossier-desc">{project.description}</p>

            <div className="wipe-dossier-actions">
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
          </div>

          {/* Right Column: Key Capabilities & Architecture Stack */}
          <div className="wipe-dossier-specs">
            <div className="wipe-spec-block">
              <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                KEY CAPABILITIES
              </span>
              <ul className="exp-bullets" style={{ marginTop: 12 }}>
                {project.features.slice(0, 6).map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="wipe-spec-block">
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
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectWipeLayer({
  step,
  progress,
  reduceMotion,
  isInteractive,
  onSelectProject,
}: {
  step: WipeStep
  progress: MotionValue<number>
  reduceMotion: boolean
  isInteractive: boolean
  onSelectProject: (project: PortfolioProject) => void
}) {
  const clipPath = useWipeClip(
    progress,
    step.from,
    step.to,
    HIDDEN_CLIP[step.direction],
    reduceMotion,
  )
  const enter = useTransform(progress, [step.from, step.settled], [0, 1], {
    ease: ENTER_EASE,
  })

  return (
    <motion.div
      data-layer="project-dossier"
      className="wipe-layer"
      style={{
        clipPath,
        willChange: 'clip-path',
        backgroundColor: step.surface,
        borderTop: '1px solid var(--hairline)',
      }}
    >
      <ProjectDossierContent
        project={step.project}
        index={step.index}
        enter={reduceMotion ? undefined : enter}
        direction={step.direction}
        isInteractive={isInteractive}
        onSelectProject={onSelectProject}
      />
    </motion.div>
  )
}

interface ScrollWipeGalleryProps {
  onSelectProject: (project: PortfolioProject) => void
  onActiveProjectChange?: (index: number) => void
}

export function ScrollWipeGallery({
  onSelectProject,
  onActiveProjectChange,
}: ScrollWipeGalleryProps) {
  const wrapperRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion() ?? false
  const { progress: scrollYProgress, viewportHeight } =
    useElementScrollProgress(wrapperRef)
  const [activeIndex, setActiveIndex] = useState(0)

  const panelHeight = viewportHeight ? `${viewportHeight}px` : '100vh'
  const cueOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0])

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const passed = WIPE_SEQUENCE.filter(
      (step) => value >= (step.from + step.to) / 2,
    ).length
    if (passed !== activeIndex) {
      setActiveIndex(passed)
      onActiveProjectChange?.(passed)
    }
  })

  const frameLabel = String(activeIndex + 1).padStart(2, '0')

  return (
    <>
      <section
        id="works"
        ref={wrapperRef}
        aria-label="Selected Works Gallery"
        className="wipe-section"
        style={{ height: SECTION_HEIGHT, fontFamily: TYPEFACE }}
      >
        <div className="wipe-sticky" style={{ height: panelHeight }}>
          <h2 className="sr-only">
            {projects.map((p) => p.title).join('. ')}
          </h2>

          {/* Base Project Frame (01) */}
          <div
            className="wipe-layer"
            style={{ backgroundColor: LAYER_SURFACES[0] }}
          >
            <ProjectDossierContent
              project={projects[0]}
              index={0}
              isInteractive={activeIndex === 0}
              onSelectProject={onSelectProject}
            />
          </div>

          {/* Subsequent Scroll-Wipe Project Frames */}
          {WIPE_SEQUENCE.map((step) => (
            <ProjectWipeLayer
              key={step.project.id}
              step={step}
              progress={scrollYProgress}
              reduceMotion={shouldReduceMotion}
              isInteractive={activeIndex === step.index}
              onSelectProject={onSelectProject}
            />
          ))}

          {/* Editorial HUD Overlay */}
          <div className="wipe-hud">
            <div className="wipe-hud-top-left">
              <span className="ed-label">01 / Selected Works</span>
              <span className="ed-micro" style={{ opacity: 0.65 }}>
                AI Systems &amp; Research Dossier
              </span>
            </div>

            <div className="wipe-hud-top-right" aria-hidden="true">
              <span>{frameLabel}</span>
              <span style={{ opacity: 0.65 }}> / {TOTAL_LABEL}</span>
            </div>

            <motion.div
              aria-hidden="true"
              className="wipe-hud-cue"
              style={{ opacity: cueOpacity }}
            >
              <span className="ed-label">Scroll</span>
              <motion.span
                style={{ display: 'flex' }}
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <ChevronDown size={16} />
              </motion.span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Editorial Works Index Ledger */}
      <section id="works-index" className="ed-section">
        <div className="ed-container">
          <div className="ed-grid">
            <div className="ed-sticky-col">
              <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                01.B / WORKS INDEX
              </span>
              <h2
                style={{
                  fontSize: 'clamp(24px, 3vw, 36px)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  marginTop: 12,
                }}
              >
                Project Archive
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: 'var(--ink-secondary)',
                  marginTop: 12,
                  lineHeight: 1.6,
                }}
              >
                Select any system to open its visual preview and full architecture breakdown.
              </p>
            </div>

            <div>
              {projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className="ledger-row"
                  onClick={() => onSelectProject(project)}
                >
                  <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="ledger-title">{project.title}</div>
                    <div className="ledger-sub">{project.tagline}</div>
                  </div>
                  <ArrowUpRight size={20} style={{ opacity: 0.7 }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
