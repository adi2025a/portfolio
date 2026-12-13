import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { timeline } from '../data'

export const TrajectorySection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion() ?? false

  const updateCurve = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const trackRect = track.getBoundingClientRect()
    const centerX = trackRect.left + trackRect.width / 2

    let closestIdx = 0
    let closestDist = Infinity

    cardRefs.current.forEach((card, idx) => {
      if (!card) return
      const rect = card.getBoundingClientRect()
      const cardCenter = rect.left + rect.width / 2
      const dist = cardCenter - centerX
      const absDist = Math.abs(dist)

      if (absDist < closestDist) {
        closestDist = absDist
        closestIdx = idx
      }

      if (shouldReduceMotion) {
        card.style.transform = 'none'
        card.style.opacity = '1'
        return
      }

      const norm = Math.max(-1.6, Math.min(1.6, dist / (rect.width * 0.95)))
      const absNorm = Math.abs(norm)

      const rotateY = norm * -24
      const translateZ = -absNorm * 140
      const translateY = Math.pow(absNorm, 1.5) * 28
      const scale = Math.max(0.78, 1 - absNorm * 0.13)
      const opacity = Math.max(0.35, 1 - absNorm * 0.42)

      card.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`
      card.style.opacity = opacity.toFixed(3)
    })

    setActiveIndex(closestIdx)
  }, [shouldReduceMotion])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        updateCurve()
      })
    }

    updateCurve()
    track.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateCurve)

    return () => {
      track.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateCurve)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [updateCurve])

  const scrollToPhase = useCallback(
    (index: number) => {
      const track = trackRef.current
      const clamped = Math.max(0, Math.min(timeline.length - 1, index))
      const card = cardRefs.current[clamped]
      if (!track || !card) return

      const targetLeft =
        card.offsetLeft - (track.clientWidth - card.clientWidth) / 2
      track.scrollTo({
        left: targetLeft,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      })
    },
    [shouldReduceMotion],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const track = trackRef.current
      if (!track) return
      const rect = track.getBoundingClientRect()
      const inView =
        rect.top < window.innerHeight * 0.75 &&
        rect.bottom > window.innerHeight * 0.25
      if (!inView) return

      e.preventDefault()
      scrollToPhase(e.key === 'ArrowRight' ? activeIndex + 1 : activeIndex - 1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, scrollToPhase])

  return (
    <section id="trajectory" className="ed-section">
      <div className="ed-container">
        <div className="works-header" style={{ marginBottom: 'clamp(20px, 3vw, 36px)' }}>
          <div>
            <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
              03 / TRAJECTORY
            </span>
            <h2
              style={{
                fontSize: 'clamp(28px, 3.8vw, 48px)',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                marginTop: 10,
                textTransform: 'uppercase',
                lineHeight: 0.98,
              }}
            >
              The Learning Curve
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => scrollToPhase(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous milestone"
              className="journey-arrow-btn"
            >
              <ArrowLeft size={14} />
            </button>

            {timeline.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => scrollToPhase(idx)}
                className="ed-micro"
                style={{
                  padding: '6px 10px',
                  border: '1px solid',
                  borderColor:
                    idx === activeIndex ? 'var(--robo-accent)' : 'var(--hairline)',
                  color:
                    idx === activeIndex ? 'var(--robo-accent)' : 'var(--ink-muted)',
                  transition: 'all 0.2s ease',
                }}
              >
                {step.year}
              </button>
            ))}

            <button
              type="button"
              onClick={() => scrollToPhase(activeIndex + 1)}
              disabled={activeIndex === timeline.length - 1}
              aria-label="Next milestone"
              className="journey-arrow-btn"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Horizontal Curved Scroll-Snap Stage */}
      <div className="journey-3d-stage">
        <svg
          className="journey-arc-svg"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 0 150 Q 600 10 1200 150"
            fill="none"
            stroke="rgba(125, 211, 252, 0.22)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
        </svg>

        <div
          ref={trackRef}
          className="journey-h-track"
          role="region"
          aria-label="The Learning Curve Milestones"
        >
          {timeline.map((step, index) => {
            const isActive = index === activeIndex
            return (
              <article
                key={step.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                onClick={() => scrollToPhase(index)}
                className={`journey-h-card ${isActive ? 'is-active' : ''}`}
              >
                <div className="journey-card-top">
                  <span
                    className="ed-micro"
                    style={{
                      color: isActive ? 'var(--robo-accent)' : 'var(--ink-muted)',
                    }}
                  >
                    PHASE {String(index + 1).padStart(2, '0')} / {String(timeline.length).padStart(2, '0')}
                  </span>
                  <span className="journey-year">{step.year}</span>
                </div>

                <h3 className="journey-title">{step.title}</h3>

                <p className="journey-desc">{step.description}</p>

                <div className="tag-row" style={{ marginTop: 'auto', paddingTop: 18 }}>
                  {step.topics.map((topic) => (
                    <span key={topic} className="ed-tag">
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>

        <div
          className="ed-container"
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: 8,
          }}
        >
          <span
            className="ed-micro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--ink-muted)',
            }}
          >
            Swipe right or use arrows to explore <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </section>
  )
}
