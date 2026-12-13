import React from 'react'
import { ArrowUp } from 'lucide-react'

export const FinaleSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section
      id="finale"
      aria-label="Toothless Finale"
      className="ed-finale"
    >
      <button
        type="button"
        onClick={scrollToTop}
        className="ed-micro ed-finale-top"
      >
        Back to Top <ArrowUp size={12} />
      </button>
    </section>
  )
}
