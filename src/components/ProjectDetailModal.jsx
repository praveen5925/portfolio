import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ExternalLink, ArrowRight, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROFILE, PROJECTS } from '../data/portfolio';

export function ProjectDetailModal({ project, onClose, onOpenProject }) {
  const backdropRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion && backdropRef.current && panelRef.current) {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.24, ease: 'power2.out' });
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: 'power3.out' }
      );
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project.id, onClose]);

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      ref={backdropRef}
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-title"
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
    >
      <div ref={panelRef} className="modal-panel">
        <div className="modal-topbar">
          <button id="back-to-projects-btn" type="button" className="back-link" onClick={onClose}>
            <ChevronLeft size={17} aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <button
            id="close-project-modal-btn"
            type="button"
            className="modal-close-btn"
            aria-label="Close project details"
            onClick={onClose}
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="detail-grid">
          <div className="detail-media-card">
            <img src={project.image} alt={`${project.title} showcase mockup`} />
          </div>

          <div>
            <p className="section-eyebrow">Project {project.index}</p>
            <h2 id="detail-title" className="detail-title">
              {project.title}
            </h2>
            <p className="detail-category">{project.subtitle}</p>

            <div className="detail-section">
              <h3 className="detail-section-title">About The Project</h3>
              <p className="detail-prose">{project.about}</p>
            </div>

            <div className="detail-section">
              <h3 className="detail-section-title">Highlights</h3>
              <ul className="detail-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="detail-section">
              <h3 className="detail-section-title">Tech Stack</h3>
              <div className="tag-row">
                {project.tech.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h3 className="detail-section-title">Status</h3>
              <p className="detail-prose">{project.status}</p>
            </div>

            <div className="detail-actions">
              <a
                id="detail-github-btn"
                className="btn-primary"
                href={project.githubUrl || PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon size={15} />
                <span>{project.githubUrl ? 'View Repository' : 'GitHub Profile'}</span>
              </a>

              {project.liveUrl && (
                <a
                  id="detail-live-btn"
                  className="btn-secondary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}

              <button
                id="detail-next-project-btn"
                type="button"
                className="btn-secondary"
                onClick={() => onOpenProject(nextProject.id)}
              >
                <span>Next: {nextProject.title}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
