import { useState } from 'react';
import { Mail, Phone, MapPin, ExternalLink, Copy, Send, ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/portfolio';

export function LinksView({ onNotify, onScrollTop }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onNotify(`Copied ${PROFILE.email}`);
    } catch {
      onNotify(PROFILE.email);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      onNotify('Please enter your name and message first.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email || 'Not provided'}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email client with the drafted message.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="links" className="portfolio-section" aria-labelledby="links-heading">
      <div className="section-card-surface">
        <div className="links-view">
          <div data-reveal>
            <p className="section-eyebrow">Connect</p>
            <h2 id="links-heading" className="section-heading section-heading--amber">
              Links &amp; Contact
            </h2>
            <p className="section-subtitle">
              Reach out for internships, MERN / Java full-stack roles, or web development collaborations.
            </p>

            <div className="link-cards" data-stagger-group>
              <button
                id="links-email-card"
                type="button"
                className="link-card"
                data-stagger-item
                onClick={handleCopyEmail}
              >
                <div className="link-card-left">
                  <span className="link-card-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div style={{ textAlign: 'left' }}>
                    <p className="link-card-title">Email</p>
                    <p className="link-card-value">{PROFILE.email}</p>
                  </div>
                </div>
                <Copy size={16} color="var(--text-muted)" aria-hidden="true" />
              </button>

              <a
                id="links-phone-card"
                className="link-card"
                data-stagger-item
                href={PROFILE.phoneHref}
              >
                <div className="link-card-left">
                  <span className="link-card-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="link-card-title">Phone</p>
                    <p className="link-card-value">{PROFILE.phone}</p>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" aria-hidden="true" />
              </a>

              <a
                id="links-linkedin-card"
                className="link-card"
                data-stagger-item
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="link-card-left">
                  <span className="link-card-icon" aria-hidden="true">
                    <LinkedInIcon size={18} />
                  </span>
                  <div>
                    <p className="link-card-title">LinkedIn</p>
                    <p className="link-card-value">{PROFILE.linkedinLabel}</p>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" aria-hidden="true" />
              </a>

              <a
                id="links-github-card"
                className="link-card"
                data-stagger-item
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="link-card-left">
                  <span className="link-card-icon" aria-hidden="true">
                    <GitHubIcon size={18} />
                  </span>
                  <div>
                    <p className="link-card-title">GitHub</p>
                    <p className="link-card-value">{PROFILE.githubLabel}</p>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" aria-hidden="true" />
              </a>

              <div className="link-card" data-stagger-item>
                <div className="link-card-left">
                  <span className="link-card-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="link-card-title">Location</p>
                    <p className="link-card-value">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card" data-reveal>
            <h3 className="block-heading" style={{ marginBottom: '14px' }}>
              Send a Note
            </h3>
            <form id="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label className="form-label" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  className="form-input"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  className="form-input"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  placeholder="Share a role, project idea, or quick hello..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <button id="contact-submit-btn" type="submit" className="btn-primary">
                <Send size={14} aria-hidden="true" />
                <span>Draft Message</span>
              </button>

              <p className="form-note">
                Opens your email client addressed to {PROFILE.email}.
              </p>
            </form>
          </div>
        </div>

        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} · Built with React, Vite &amp; GSAP
          </span>
          <button
            id="back-to-top-btn"
            type="button"
            className="back-to-top-btn"
            onClick={onScrollTop}
          >
            <ArrowUp size={14} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
