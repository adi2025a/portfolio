import React, { useEffect } from 'react';
import { ArrowLeft, Mail, ExternalLink, FileText, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './DynamicIcon';
import { profile } from '../data';

interface ResumePageProps {
  onBack: () => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = `Resume In Progress — ${profile.name}`;

    return () => {
      document.title = `${profile.name} — ${profile.title}`;
    };
  }, []);

  const emailSubject = encodeURIComponent(`Resume Request — ${profile.name}`);
  const emailBody = encodeURIComponent(
    `Hi Aditya,\n\nI reviewed your portfolio and would like to request your latest resume.\n\nBest regards,`
  );
  const mailtoUrl = `mailto:aadityasinghas13@gmail.com?subject=${emailSubject}&body=${emailBody}`;

  return (
    <div className="resume-page-container">
      {/* Ambient gradient spotlight glow */}
      <div className="resume-glow-ambient" aria-hidden="true" />

      {/* Top Header Navigation */}
      <header className="resume-header">
        <div className="resume-header-inner">
          <button
            type="button"
            onClick={onBack}
            className="resume-back-btn"
            aria-label="Back to portfolio"
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </button>

          <div className="resume-header-brand">
            <span className="brand-dot" />
            <span className="brand-name">{profile.name}</span>
            <span className="brand-badge">RESUME_UPDATE</span>
          </div>
        </div>
      </header>

      {/* Main Content Card */}
      <main className="resume-main-content">
        <div className="resume-card">
          {/* Status Badge */}
          <div className="resume-status-badge-wrap">
            <div className="resume-status-badge">
              <span className="status-pulse-dot" />
              <span className="status-badge-text">STATUS: IN PROGRESS // UPDATING</span>
            </div>
          </div>

          {/* Central Icon */}
          <div className="resume-icon-circle-wrap">
            <div className="resume-icon-circle">
              <FileText size={38} className="resume-file-icon" />
              <div className="resume-icon-spinner">
                <RefreshCw size={18} className="spinner-rotate" />
              </div>
            </div>
          </div>

          {/* Title & Description */}
          <h1 className="resume-heading">Resume Currently Being Updated</h1>
          <p className="resume-subheading">
            My resume is currently undergoing a comprehensive update with recent production deployments,
            GenAI &amp; RAG architectures, and AI security research benchmarks.
          </p>

          {/* Notice Box */}
          <div className="resume-notice-box">
            <div className="notice-box-header">
              <Sparkles size={16} className="notice-icon" />
              <span className="notice-title">What is being updated:</span>
            </div>
            <ul className="notice-list">
              <li>
                <CheckCircle2 size={15} className="notice-check" />
                <span><strong>Multi-Agent Orchestration &amp; RAG:</strong> Production implementations with LangGraph, hybrid search, and vector indexing.</span>
              </li>
              <li>
                <CheckCircle2 size={15} className="notice-check" />
                <span><strong>AI Security &amp; Threat Taxonomy:</strong> Unsupervised prompt injection detection research and FAISS clustering.</span>
              </li>
              <li>
                <CheckCircle2 size={15} className="notice-check" />
                <span><strong>Production Systems &amp; Deployments:</strong> Full-stack AI applications, high-throughput financial data pipelines, and scalable APIs.</span>
              </li>
              <li>
                <CheckCircle2 size={15} className="notice-check" />
                <span><strong>Certifications &amp; Metrics:</strong> Updated problem-solving track record and specialized ML coursework.</span>
              </li>
            </ul>
          </div>

          {/* Quick Request Callout */}
          <div className="resume-callout-box">
            <h2 className="callout-heading">Need a copy right away?</h2>
            <p className="callout-desc">
              If you are a recruiter, hiring manager, or collaborator seeking my latest CV immediately for an active opportunity, feel free to request it directly or connect via LinkedIn:
            </p>

            <div className="resume-actions-grid">
              <a
                href={mailtoUrl}
                className="btn btn-primary resume-action-btn"
              >
                <Mail size={16} />
                <span>Request CV via Email</span>
              </a>

              <a
                href="https://linkedin.com/in/adi2025a"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary resume-action-btn"
              >
                <Linkedin size={16} />
                <span>Connect on LinkedIn</span>
                <ExternalLink size={13} />
              </a>

              <a
                href="https://github.com/adi2025a"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline resume-action-btn"
              >
                <Github size={16} />
                <span>Explore GitHub</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Back Action */}
          <div className="resume-footer-actions">
            <button
              type="button"
              onClick={onBack}
              className="resume-return-link"
            >
              <ArrowLeft size={15} />
              <span>Return to Portfolio</span>
            </button>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="resume-footer">
        <p className="resume-footer-text">
          © {new Date().getFullYear()} {profile.name} • Built with React &amp; Vite
        </p>
      </footer>
    </div>
  );
};

export default ResumePage;
