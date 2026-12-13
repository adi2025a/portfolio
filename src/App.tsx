import React, { useEffect, useState } from 'react'
import { profile } from './data'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ScrollWipeGallery, type PortfolioProject } from './components/ScrollWipeGallery'
import { ProjectDrawer } from './components/ProjectDrawer'
import { ExperienceSection } from './components/ExperienceSection'
import { TrajectorySection } from './components/TrajectorySection'
import { CertificationsSection } from './components/CertificationsSection'
import { StackSection } from './components/StackSection'
import { ContactSection } from './components/ContactSection'
import { FinaleSection, type FinaleGameStatus } from './components/FinaleSection'
import { ResumePage } from './components/ResumePage'
import { RoboCompanion } from './components/RoboCompanion'

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero')
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0)
  const [currentView, setCurrentView] = useState<'home' | 'resume'>('home')
  const [boringMode, setBoringMode] = useState<boolean>(false)
  const [shutUpHovered, setShutUpHovered] = useState<boolean>(false)
  const [finaleGameStatus, setFinaleGameStatus] = useState<FinaleGameStatus>('idle')
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)

  useEffect(() => {
    const handleRoute = () => {
      const hash = window.location.hash.toLowerCase()
      const path = window.location.pathname.toLowerCase()
      if (
        hash === '#/resume' ||
        hash === '#resume' ||
        path.endsWith('/resume') ||
        path.endsWith('/resume.html')
      ) {
        setCurrentView('resume')
      } else {
        setCurrentView('home')
        setBoringMode(false)
      }
    }

    handleRoute()
    window.addEventListener('hashchange', handleRoute)
    window.addEventListener('popstate', handleRoute)

    return () => {
      window.removeEventListener('hashchange', handleRoute)
      window.removeEventListener('popstate', handleRoute)
    }
  }, [])

  useEffect(() => {
    if (currentView === 'resume') return

    document.title = `${profile.name} — ${profile.title}`

    const sectionIds = [
      'hero',
      'experience',
      'works',
      'hackathons',
      'trajectory',
      'certifications',
      'stack',
      'contact',
      'finale',
    ]

    const handleScroll = () => {
      const windowHeight = window.innerHeight
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= windowHeight * 0.4 && rect.bottom >= windowHeight * 0.15) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentView])

  const handleShutUpRobot = () => {
    setShutUpHovered(false)
    setBoringMode(true)
    window.location.hash = '#/resume'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackToHome = () => {
    setBoringMode(false)
    window.location.hash = ''
    setCurrentView('home')
    setActiveSection('hero')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="portfolio-app">
      {currentView === 'resume' ? (
        <ResumePage onBack={handleBackToHome} />
      ) : (
        <>
          <div id="top" />
          <Navbar activeSection={activeSection} />
          <main id="main-content">
            <Hero
              onShutUpRobot={handleShutUpRobot}
              onShutUpHover={setShutUpHovered}
            />
            <ExperienceSection />
            <ScrollWipeGallery
              onSelectProject={setSelectedProject}
              onActiveProjectChange={setActiveProjectIndex}
            />
            <TrajectorySection />
            <CertificationsSection />
            <StackSection />
            <ContactSection />
            <FinaleSection onGameStatusChange={setFinaleGameStatus} />
          </main>
          <ProjectDrawer
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </>
      )}

      {(currentView === 'home' || boringMode) && (
        <RoboCompanion
          activeSection={activeSection}
          activeProjectIndex={activeProjectIndex}
          boringMode={boringMode}
          shocked={shutUpHovered}
          peekingProject={selectedProject?.title ?? null}
          finaleGameStatus={finaleGameStatus}
          onReturnToInteresting={handleBackToHome}
        />
      )}
    </div>
  )
}

export default App
