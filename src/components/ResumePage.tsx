import React from 'react'
import { ArrowLeft, Printer } from 'lucide-react'
import { certifications, experience, hackathons, profile, projects, skills, socialLinks } from '../data'

interface ResumePageProps {
  onBack: () => void
}

export const ResumePage: React.FC<ResumePageProps> = ({ onBack }) => {
  const email = socialLinks.find((s) => s.icon === 'mail')?.url ?? 'aadityasinghas13@gmail.com'
  const github = socialLinks.find((s) => s.icon === 'github')?.url
  const linkedin = socialLinks.find((s) => s.icon === 'linkedin')?.url

  return (
    <div
      className="resume-page"
      style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--ink)', paddingBlock: 'clamp(32px, 5vw, 64px)' }}
    >
      <div className="ed-container" style={{ maxWidth: 960 }}>
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40, paddingBottom: 20, borderBottom: '1px solid var(--hairline)' }}>
          <button type="button" onClick={onBack} className="ed-btn">
            <ArrowLeft size={14} /> Back to Portfolio
          </button>
          <button type="button" onClick={() => window.print()} className="ed-btn ed-btn-primary">
            <Printer size={14} /> Print / Save PDF
          </button>
        </div>

        <header style={{ borderBottom: '1px solid var(--hairline-strong)', paddingBottom: 28, marginBottom: 32 }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, letterSpacing: '-0.03em', textTransform: 'uppercase', lineHeight: 0.95 }}>
            {profile.name}
          </h1>
          <p className="ed-micro" style={{ color: 'var(--ink-secondary)', marginTop: 10 }}>
            {profile.title} · {profile.location}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 14, fontSize: 13, color: 'var(--ink-secondary)' }}>
            <a href={`mailto:${email}`}>{email}</a>
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer">
                github.com/adi2025a
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/adi2025a
              </a>
            )}
          </div>
          <p style={{ marginTop: 18, fontSize: 14, lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
            {profile.about}
          </p>
        </header>

        <section style={{ marginBottom: 36 }}>
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            01 / EXPERIENCE
          </span>
          <div style={{ marginTop: 14 }}>
            {experience.map((exp) => (
              <div key={exp.id} className="exp-item" style={{ paddingBlock: 20 }}>
                <div className="exp-header" style={{ marginBottom: 6 }}>
                  <div>
                    <strong style={{ fontSize: 17 }}>{exp.role}</strong> — {exp.company} ({exp.location})
                  </div>
                  <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                    {exp.startDate} — {exp.endDate ?? 'Present'}
                  </span>
                </div>
                <ul className="exp-bullets" style={{ marginTop: 8 }}>
                  {exp.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 36 }}>
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            02 / SELECTED PROJECTS
          </span>
          <div style={{ marginTop: 14 }}>
            {projects.map((p) => (
              <div key={p.id} className="exp-item" style={{ paddingBlock: 16 }}>
                <div className="exp-header" style={{ marginBottom: 4 }}>
                  <strong style={{ fontSize: 16 }}>{p.title}</strong>
                  <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
                    {p.tech.slice(0, 4).join(' · ')}
                  </span>
                </div>
                <p style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 36 }}>
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            03 / TECHNICAL SKILLS
          </span>
          <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
            {skills.map((s) => (
              <div key={s.category} style={{ fontSize: 14 }}>
                <strong>{s.category}:</strong>{' '}
                <span style={{ color: 'var(--ink-secondary)' }}>{s.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 24 }}>
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            04 / HACKATHONS &amp; CERTIFICATIONS
          </span>
          <ul className="exp-bullets" style={{ marginTop: 12 }}>
            {hackathons.map((h) => (
              <li key={h.id}>
                <strong>{h.title}</strong> ({h.date}) — {h.achievements[0]}
              </li>
            ))}
            {certifications.map((c) => (
              <li key={c.id}>
                <strong>{c.title}</strong> — {c.platform} ({c.instructor})
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
