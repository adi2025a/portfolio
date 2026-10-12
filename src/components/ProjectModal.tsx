import React, { useEffect } from 'react';
import { X, ExternalLink, Check } from 'lucide-react';
import { Github } from './DynamicIcon';

export interface ProjectModalData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
}

interface ProjectModalProps {
  project: ProjectModalData | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="modal-image-wrap">
          <img
            src={project.image}
            alt={project.title}
            className="modal-image"
          />
          <div className="modal-image-overlay" />
        </div>

        <div className="modal-body">
          <div className="modal-header-meta">
            <span className="mono-badge">PROJECT SPECIFICATION</span>
            <span className="mono-subtext">{project.id}</span>
          </div>

          <h3 className="modal-title">{project.title}</h3>
          <p className="modal-tagline">{project.tagline}</p>
          <p className="modal-desc">{project.description}</p>

          <div className="modal-section">
            <h4 className="modal-section-title">Core Capabilities & Architecture</h4>
            <ul className="modal-features-list">
              {project.features.map((feature, idx) => (
                <li key={idx} className="modal-feature-item">
                  <Check size={14} className="feature-check-icon" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">Technologies & Frameworks</h4>
            <div className="modal-tech-pills">
              {project.tech.map((item, idx) => (
                <span key={idx} className="mono-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            {project.github && project.github !== '#' && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} />
                <span>Source Code</span>
              </a>
            )}
            {project.demo && project.demo !== '#' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={16} />
                <span>Launch Project</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
