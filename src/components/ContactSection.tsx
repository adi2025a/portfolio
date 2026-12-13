import React, { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile, socialLinks } from '../data'

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const emailItem = socialLinks.find((s) => s.icon === 'mail')
  const email = emailItem?.url ?? 'aadityasinghas13@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section id="contact" className="ed-section" style={{ paddingBottom: 'clamp(48px, 6vw, 80px)' }}>
      <div className="ed-container">
        <span className="ed-micro" style={{ color: 'var(--ink-muted)', display: 'block', marginBottom: 20 }}>
          04 / INQUIRE
        </span>

        <h2 className="contact-cta">
          Let&apos;s Build
          <br />
          Intelligent Systems
        </h2>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', marginBottom: 64 }}>
          <a href={`mailto:${email}`} className="ed-btn ed-btn-primary">
            {email} <ArrowUpRight size={14} />
          </a>
          <button type="button" onClick={copyEmail} className="ed-btn">
            {copied ? (
              <>
                <Check size={14} /> Copied
              </>
            ) : (
              <>
                <Copy size={14} /> Copy Email
              </>
            )}
          </button>
          <a href="#/resume" className="ed-btn">
            View Resume <ArrowUpRight size={14} />
          </a>
        </div>

        <footer className="ed-footer">
          <span className="ed-micro" style={{ color: 'var(--ink-muted)' }}>
            © {new Date().getFullYear()} {profile.name.toUpperCase()} — {profile.location.toUpperCase()}
          </span>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            {socialLinks
              .filter((s) => s.icon !== 'mail')
              .map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-micro"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--ink-secondary)' }}
                >
                  {link.label} <ArrowUpRight size={12} />
                </a>
              ))}
          </div>
        </footer>
      </div>
    </section>
  )
}
