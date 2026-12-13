import React, { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { certifications, timeline } from '../data'

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const

export const TrajectorySection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion() ?? false

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 65%'],
  })

  const beamScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="trajectory" className="ed-section">
      <div className="ed-container">
        <div className="ed-grid">
          <div className="ed-sticky-col">
            <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
              02.C / TRAJECTORY
            </span>
            <h2
              style={{
                fontSize: 'clamp(28px, 3.5vw, 44px)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                marginTop: 12,
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
            >
              2023 — Present
            </h2>
            <p
              style={{
                fontSize: 14,
                color: 'var(--ink-secondary)',
                marginTop: 14,
                lineHeight: 1.6,
              }}
            >
              From Python fundamentals and 150+ algorithmic problems to deep learning, RAG security, and production AI systems.
            </p>
          </div>

          <div>
            {/* Scroll-linked Journey Spine */}
            <div ref={trackRef} className="journey-timeline">
              <div className="journey-rail" aria-hidden="true">
                <motion.div
                  className="journey-beam"
                  style={{
                    scaleY: shouldReduceMotion ? 1 : beamScale,
                  }}
                />
              </div>

              <div className="journey-list">
                {timeline.map((step, index) => (
                  <motion.article
                    key={step.id}
                    className="journey-card"
                    initial={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, x: 24 }
                    }
                    whileInView={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 1, x: 0 }
                    }
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <span className="journey-node" aria-hidden="true">
                      <span className="journey-node-core" />
                    </span>

                    <div className="journey-card-top">
                      <span className="ed-micro" style={{ color: 'var(--robo-accent)' }}>
                        PHASE {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="journey-year">{step.year}</span>
                    </div>

                    <h3 className="journey-title">{step.title}</h3>

                    <p className="journey-desc">{step.description}</p>

                    <div className="tag-row" style={{ marginTop: 14 }}>
                      {step.topics.map((topic) => (
                        <span key={topic} className="ed-tag">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div style={{ marginTop: 56 }}>
              <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                CREDENTIALS &amp; CERTIFICATIONS
              </span>
              <div className="cert-grid" style={{ marginTop: 16 }}>
                {certifications.map((cert, idx) => (
                  <motion.a
                    key={cert.id}
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-card"
                    initial={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, y: 16 }
                    }
                    whileInView={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                        {cert.platform.toUpperCase()}
                      </span>
                      <ArrowUpRight size={16} style={{ opacity: 0.7 }} />
                    </div>
                    <h4 style={{ fontSize: 19, fontWeight: 700, marginTop: 10 }}>
                      {cert.title}
                    </h4>
                    <p style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 4 }}>
                      Instructor: {cert.instructor}
                    </p>
                    <div className="tag-row" style={{ marginTop: 14 }}>
                      {cert.topics.map((topic) => (
                        <span key={topic} className="ed-tag">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
