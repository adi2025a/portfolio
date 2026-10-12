import React, { useState } from 'react';
import { profile, socialLinks } from '../data';
import { DynamicIcon } from './DynamicIcon';
import { Mail, Copy, Check, ArrowUpRight, FileText, MapPin } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const emailObj = socialLinks.find(
    (s) => s.icon === 'mail' || s.label.toLowerCase() === 'email'
  );
  const email = emailObj ? emailObj.url.replace(/^mailto:/, '') : '';

  const handleCopyEmail = () => {
    if (!email) return;
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="contact" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-index">08</span>
            <span className="kicker-line" />
            <span className="kicker-label">DIRECT INQUIRIES</span>
          </div>
          <h2 className="section-heading">Get in Touch</h2>
          <p className="section-subheading">
            Whether you have an open AI/ML role, an engineering challenge, or a collaborative research project.
          </p>
        </div>

        {/* Contact Banner & Social Matrix */}
        <div className="contact-card">
          <div className="contact-main">
            <span className="mono-subtext">// SECURE COMM CHANNEL</span>
            <h3 className="contact-title">Let’s build something remarkable together.</h3>
            <p className="contact-desc">
              Currently open to full-time AI/ML engineering roles, contract implementations, and high-impact research.
            </p>

            {email && (
              <div className="contact-email-bar">
                <div className="email-display">
                  <Mail size={18} className="email-icon" />
                  <span className="email-text">{email}</span>
                </div>
                <div className="email-buttons">
                  <button
                    type="button"
                    className="btn btn-copy"
                    onClick={handleCopyEmail}
                    title="Copy email to clipboard"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check size={15} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${email}`}
                    className="btn btn-primary"
                    title="Send Email"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            )}

            {/* Location & Resume quick bar */}
            <div className="contact-location-bar">
              <div className="contact-loc-pill">
                <MapPin size={13} />
                <span>Based in {profile.location} • Available Globally (Remote / Relocation)</span>
              </div>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target={profile.resumeUrl.startsWith('http') ? '_blank' : undefined}
                  rel={profile.resumeUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="contact-resume-link"
                >
                  <FileText size={14} />
                  <span>Verified Resume</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>

          {/* Social Links Cards */}
          <div className="contact-social-grid">
            {socialLinks.map((item, idx) => {
              const isEmail = item.icon === 'mail' || item.label.toLowerCase() === 'email';
              const href = isEmail && !item.url.startsWith('mailto:') ? `mailto:${item.url}` : item.url;
              return (
                <a
                  key={idx}
                  href={href}
                  target={isEmail ? undefined : '_blank'}
                  rel={isEmail ? undefined : 'noopener noreferrer'}
                  className="social-card-item"
                >
                  <div className="social-card-icon">
                    <DynamicIcon name={item.icon} size={20} />
                  </div>
                  <div className="social-card-info">
                    <span className="social-card-label">{item.label}</span>
                    <span className="social-card-action">Connect</span>
                  </div>
                  <ArrowUpRight size={16} className="social-card-arrow" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
