import { Mail, MapPin, ArrowRight, ArrowDown } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/portfolio';

export function HomeView({ onNavigate, onNotify }) {
  const handleEmailClick = (e) => {
    if (!PROFILE.email) {
      e.preventDefault();
      onNavigate('links');
      onNotify('Add your email address inside src/data/portfolio.js to enable mailto.');
    }
  };

  return (
    <section id="home" className="portfolio-section portfolio-section--home" aria-labelledby="hero-name">
      <div className="home-frame">
        <div className="home-content">
          <p className="home-role" data-hero-anim>
            {PROFILE.role}
          </p>

          <h1 id="hero-name" className="home-name" data-hero-anim>
            <span>{PROFILE.firstName}</span>
            <span>{PROFILE.lastName}</span>
          </h1>

          <div className="home-contact-grid" data-hero-anim>
            <a
              id="hero-email-link"
              className="home-contact-item"
              href={PROFILE.email ? `mailto:${PROFILE.email}` : '#links'}
              onClick={handleEmailClick}
            >
              <span className="home-contact-icon" aria-hidden="true">
                <Mail size={15} />
              </span>
              <span className={PROFILE.email ? undefined : 'home-contact-text--muted'}>
                {PROFILE.email || PROFILE.emailPlaceholder}
              </span>
            </a>

            <a
              id="hero-linkedin-link"
              className="home-contact-item"
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="home-contact-icon" aria-hidden="true">
                <LinkedInIcon size={15} />
              </span>
              <span>{PROFILE.linkedinLabel}</span>
            </a>

            <a
              id="hero-github-link"
              className="home-contact-item"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="home-contact-icon" aria-hidden="true">
                <GitHubIcon size={15} />
              </span>
              <span>{PROFILE.githubLabel}</span>
            </a>

            <div className="home-contact-item">
              <span className="home-contact-icon" aria-hidden="true">
                <MapPin size={15} />
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="home-actions-row" data-hero-anim>
            <button
              id="hero-explore-projects-btn"
              type="button"
              className="home-quick-cta"
              onClick={() => onNavigate('projects')}
            >
              <span>Explore selected projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>

            <button
              id="hero-scroll-down-btn"
              type="button"
              className="scroll-cue"
              onClick={() => onNavigate('summary')}
            >
              <span>Scroll down</span>
              <span className="scroll-cue-icon" aria-hidden="true">
                <ArrowDown size={14} />
              </span>
            </button>
          </div>
        </div>

        <div className="home-visual" data-hero-visual data-parallax="portrait" aria-hidden="true">
          <div className="hero-portrait-wrap">
            <img
              src={PROFILE.heroPortrait}
              alt=""
              className="hero-portrait-img"
              loading="eager"
            />
            <div className="hero-portrait-fade" />
          </div>
        </div>
      </div>
    </section>
  );
}
