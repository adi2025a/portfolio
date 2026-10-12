import React, { useState, useEffect } from 'react';
import { profile } from './data';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HackathonsSection } from './components/HackathonsSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    // Dynamically set page title from data.ts
    document.title = `${profile.name} — ${profile.title}`;

    const sectionIds = [
      'hero',
      'about',
      'experience',
      'projects',
      'hackathons',
      'skills',
      'timeline',
      'certifications',
      'contact',
    ];

    const handleScroll = () => {
      const windowHeight = window.innerHeight;

      // Find the section currently in view
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= windowHeight * 0.4 && rect.bottom >= windowHeight * 0.15) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio-app">
      <div id="top" />
      <Navbar activeSection={activeSection} />
      <main id="main-content">
        <Hero />
        <StatsBar />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <HackathonsSection />
        <SkillsSection />
        <TimelineSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
