import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { certifications } from '../data'

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const

export const CertificationsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion() ?? false

  return (
    <section id="certifications" className="ed-section">
      <div className="ed-container">
        <div className="ed-grid">
          <div className="ed-sticky-col">
            <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
              03.B / CREDENTIALS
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
              Certifications
            </h2>
            <p
              style={{
                fontSize: 14,
                color: 'var(--ink-secondary)',
                marginTop: 14,
                lineHeight: 1.6,
              }}
            >
              Verified coursework across Generative AI, LLM architectures, data science, and machine learning.
            </p>
          </div>

          <div className="cert-grid">
            {certifications.map((cert, idx) => (
              <motion.a
                key={cert.id}
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-card"
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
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
                <h3 style={{ fontSize: 20, fontWeight: 700, marginTop: 12 }}>
                  {cert.title}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 6 }}>
                  Instructor: {cert.instructor}
                </p>
                <div className="tag-row" style={{ marginTop: 16 }}>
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
    </section>
  )
}
