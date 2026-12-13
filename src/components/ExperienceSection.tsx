import React, { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { experience, hackathons } from '../data'

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const

export const ExperienceSection: React.FC = () => {
  const expTrackRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion() ?? false

  const { scrollYProgress } = useScroll({
    target: expTrackRef,
    offset: ['start 80%', 'end 60%'],
  })

  const beamScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <>
      {/* 02 / Experience (Bottom-to-Top Journey: oldest at bottom -> latest at top) */}
      <section id="experience" className="ed-section">
        <div className="ed-container">
          <div className="ed-grid">
            <div className="ed-sticky-col">
              <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                02 / EXPERIENCE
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
                Engineering Roles
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: 'var(--ink-secondary)',
                  marginTop: 14,
                  lineHeight: 1.6,
                }}
              >
                Designing production-ready RAG pipelines, conversational AI, and agentic workflows.
              </p>
            </div>

            <div ref={expTrackRef} className="journey-timeline">
              <div className="journey-rail" aria-hidden="true">
                <motion.div
                  className="journey-beam journey-beam-up"
                  style={{
                    scaleY: shouldReduceMotion ? 1 : beamScale,
                  }}
                />
              </div>

              <div className="journey-list">
                {experience.map((exp, index) => (
                  <motion.article
                    key={exp.id}
                    className="journey-card"
                    initial={
                      shouldReduceMotion ? undefined : { opacity: 0, x: 24 }
                    }
                    whileInView={
                      shouldReduceMotion ? undefined : { opacity: 1, x: 0 }
                    }
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <span className="journey-node" aria-hidden="true">
                      <span className="journey-node-core" />
                    </span>

                    <div className="exp-header">
                      <div>
                        <h3 className="exp-role">{exp.role}</h3>
                        <div className="exp-company">
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              textDecoration: 'underline',
                              textUnderlineOffset: 4,
                            }}
                          >
                            {exp.company} <ArrowUpRight size={13} />
                          </a>
                          {' · '}
                          {exp.location}
                        </div>
                      </div>
                      <span
                        className="ed-micro"
                        style={{
                          color: exp.current
                            ? 'var(--robo-accent)'
                            : 'var(--ink-muted)',
                        }}
                      >
                        {exp.startDate} — {exp.endDate ?? 'PRESENT'}
                      </span>
                    </div>

                    <p
                      style={{
                        fontSize: 15,
                        color: 'var(--ink-secondary)',
                        lineHeight: 1.6,
                      }}
                    >
                      {exp.description}
                    </p>

                    <ul className="exp-bullets">
                      {exp.achievements.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="tag-row">
                      {exp.tech.map((t) => (
                        <span key={t} className="ed-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02.B / Hackathons & Recognition */}
      <section id="hackathons" className="ed-section">
        <div className="ed-container">
          <div className="ed-grid">
            <div className="ed-sticky-col">
              <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                02.B / HACKATHONS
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
                Field Notes
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: 'var(--ink-secondary)',
                  marginTop: 14,
                  lineHeight: 1.6,
                }}
              >
                Rapid prototyping under pressure — Top 20 at HackRx 6.0 and Best Use of AI at QubitX 2025.
              </p>
            </div>

            <div className="hack-grid">
              {hackathons.map((hack) => (
                <article key={hack.id} className="hack-card">
                  <div className="hack-img-wrap">
                    <img src={hack.image} alt={hack.title} className="hack-img" />
                  </div>
                  <div className="hack-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                        {hack.date}
                      </span>
                      <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                        {hack.role}
                      </span>
                    </div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>
                      {hack.title}
                    </h3>
                    <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{hack.host}</p>
                    <p style={{ fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                      {hack.description}
                    </p>
                    <ul className="exp-bullets" style={{ marginTop: 4 }}>
                      {hack.achievements.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
