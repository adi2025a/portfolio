import React, { useState } from 'react';
import { certifications } from '../data';
import { Award, ExternalLink, Eye, X } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

  if (!certifications || certifications.length === 0) return null;

  return (
    <section id="certifications" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-index">07</span>
            <span className="kicker-line" />
            <span className="kicker-label">ACADEMIC & PROFESSIONAL CREDENTIALS</span>
          </div>
          <h2 className="section-heading">Certifications</h2>
          <p className="section-subheading">
            Verified mastery across Generative AI architectures, machine learning theory, and data science.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="certifications-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="cert-card">
              {/* Thumbnail / Image Preview */}
              {cert.imageUrl && (
                <div
                  className="cert-image-preview"
                  onClick={() => setSelectedImage({ url: cert.imageUrl, title: cert.title })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedImage({ url: cert.imageUrl, title: cert.title });
                    }
                  }}
                  aria-label={`Preview certificate for ${cert.title}`}
                >
                  <img
                    src={cert.imageUrl}
                    alt={`${cert.title} Certificate`}
                    className="cert-img"
                    loading="lazy"
                  />
                  <div className="cert-img-overlay">
                    <span className="inspect-pill">
                      <Eye size={14} />
                      <span>Preview Credential</span>
                    </span>
                  </div>
                </div>
              )}

              {/* Body */}
              <div className="cert-body">
                <div className="cert-meta-top">
                  <span className="mono-subtext">// {cert.platform.toUpperCase()}</span>
                  <div className="cert-badge-tag">
                    <Award size={13} />
                    <span>VERIFIED</span>
                  </div>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-instructor">Instructor: {cert.instructor}</p>

                {/* Topics */}
                <div className="cert-topics-wrap">
                  {cert.topics.map((topic, idx) => (
                    <span key={idx} className="mono-pill">
                      {topic}
                    </span>
                  ))}
                </div>

                {/* Action Link */}
                {cert.certificateUrl && (
                  <div className="cert-action-row">
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-card-link"
                    >
                      <ExternalLink size={14} />
                      <span>Verify Certificate</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Image Lightbox Modal */}
        {selectedImage && (
          <div
            className="modal-backdrop"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-content cert-lightbox" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedImage(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
              <div className="lightbox-image-box">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="lightbox-full-img"
                />
              </div>
              <div className="lightbox-footer">
                <span className="mono-subtext">{selectedImage.title}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
