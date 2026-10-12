import React, { useState } from 'react';
import { projects } from '../data';
import { ProjectModal, type ProjectModalData } from './ProjectModal';
import { ExternalLink, ArrowUpRight, Check, Eye } from 'lucide-react';
import { Github } from './DynamicIcon';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectModalData | null>(null);
  const [filterTech, setFilterTech] = useState<string>('ALL');

  // Extract top distinct technologies dynamically from all projects
  const allTechs = Array.from(
    new Set(projects.flatMap((p) => p.tech))
  );

  const filteredProjects =
    filterTech === 'ALL'
      ? projects
      : projects.filter((p) =>
          p.tech.some((t) => t.toLowerCase() === filterTech.toLowerCase())
        );

  return (
    <section id="projects" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-index">02</span>
            <span className="kicker-line" />
            <span className="kicker-label">SYSTEM ARCHITECTURES</span>
          </div>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subheading">
            Production-grade generative AI pipelines, multi-agent orchestration, and AI security research.
          </p>
        </div>

        {/* Dynamic Tech Filter Bar */}
        <div className="projects-filter-bar">
          <span className="filter-label">FILTER BY TECH //</span>
          <div className="filter-chips">
            <button
              type="button"
              className={`filter-btn ${filterTech === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilterTech('ALL')}
            >
              All ({projects.length})
            </button>
            {allTechs.slice(0, 6).map((tech) => (
              <button
                type="button"
                key={tech}
                className={`filter-btn ${filterTech === tech ? 'active' : ''}`}
                onClick={() => setFilterTech(tech)}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const hasGithub = project.github && project.github !== '#';
            const hasDemo = project.demo && project.demo !== '#';

            return (
              <article key={project.id} className="project-card">
                {/* Project Image Preview with subtle hover zoom */}
                <div
                  className="project-image-box"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setSelectedProject(project);
                  }}
                  aria-label={`Open details for ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                  />
                  <div className="project-image-overlay">
                    <span className="inspect-pill">
                      <Eye size={14} />
                      <span>Inspect Specifications</span>
                    </span>
                  </div>
                  <div className="project-index-badge">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* Project Details Content */}
                <div className="project-body">
                  <div className="project-meta-top">
                    <span className="mono-subtext">// {project.id.toUpperCase()}</span>
                    <span className="project-tagline-text">{project.tagline}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  {/* Highlights / Features Checklist */}
                  <div className="project-features-list">
                    {project.features.slice(0, 4).map((feature, fIdx) => (
                      <div key={fIdx} className="project-feature-bullet">
                        <Check size={13} className="feature-check" />
                        <span>{feature}</span>
                      </div>
                    ))}
                    {project.features.length > 4 && (
                      <button
                        type="button"
                        className="more-features-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        +{project.features.length - 4} more capabilities...
                      </button>
                    )}
                  </div>

                  {/* Tech stack pills */}
                  <div className="project-tech-pills">
                    {project.tech.map((t, tIdx) => (
                      <span key={tIdx} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Card Action Buttons */}
                  <div className="project-footer-actions">
                    <button
                      type="button"
                      className="btn-card-inspect"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Eye size={14} />
                      <span>Specs</span>
                    </button>

                    {hasGithub && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-card-link"
                        title="GitHub Repository"
                        aria-label={`GitHub Repository for ${project.title}`}
                      >
                        <Github size={15} />
                        <span>Source</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}

                    {hasDemo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-card-link demo"
                        title="Live Demonstration / Document"
                        aria-label={`Launch ${project.title}`}
                      >
                        <ExternalLink size={15} />
                        <span>Launch</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Modal for detailed specification inspection */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
