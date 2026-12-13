import React, { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { profile } from '../data'

interface NavbarProps {
  activeSection: string
}

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience' },
  { id: 'works', label: 'Works' },
  { id: 'trajectory', label: 'Trajectory' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className="ed-nav no-print">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="ed-nav-brand"
        >
          <span className="ed-label">{profile.name}</span>
          <span className="ed-micro" style={{ opacity: 0.65 }}>
            GenAI &amp; ML Engineer
          </span>
        </a>

        <nav aria-label="Primary navigation" className="ed-nav-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`ed-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
          <a href="#/resume" className="ed-nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            Resume <ArrowUpRight size={12} />
          </a>
        </nav>

        <button
          type="button"
          className="ed-nav-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </header>

      {menuOpen && (
        <div className="ed-mobile-drawer no-print" role="dialog" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="ed-mobile-link"
              style={{ textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}
            >
              <span>{item.label}</span>
              <span className="ed-micro" style={{ opacity: 0.45 }}>
                0{idx + 1}
              </span>
            </button>
          ))}
          <a
            href="#/resume"
            onClick={() => setMenuOpen(false)}
            className="ed-mobile-link"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}
          >
            <span>Resume</span>
            <ArrowUpRight size={24} />
          </a>
        </div>
      )}
    </>
  )
}
