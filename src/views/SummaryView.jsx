import { Layout, Server, Cpu, ArrowRight } from 'lucide-react';
import { PROFILE, SUMMARY_STATS, KEY_STRENGTHS } from '../data/portfolio';

const STRENGTH_ICONS = {
  delivery: Layout,
  foundation: Server,
  'problem-solving': Cpu,
};

export function SummaryView({ onNavigate }) {
  return (
    <section id="summary" className="portfolio-section" aria-labelledby="summary-heading">
      <div className="section-card-surface summary-view">
        <div data-reveal>
          <p className="section-eyebrow">About</p>
          <h2 id="summary-heading" className="section-heading section-heading--amber">
            Summary
          </h2>
        </div>

        <p className="summary-lead" data-reveal>
          {PROFILE.summaryBio}
        </p>

        <div className="summary-stats" data-stagger-group>
          {SUMMARY_STATS.map((stat) => (
            <div key={stat.label} className="stat-card" data-stagger-item>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="pillars-grid" data-stagger-group>
          {KEY_STRENGTHS.map((strength) => {
            const Icon = STRENGTH_ICONS[strength.id];
            return (
              <article key={strength.id} className="pillar-card" data-stagger-item>
                <div className="pillar-icon" aria-hidden="true">
                  <Icon size={18} />
                </div>
                <h3 className="pillar-title">{strength.title}</h3>
                <p className="pillar-desc">{strength.description}</p>
              </article>
            );
          })}
        </div>

        <div className="summary-edu-strip" data-reveal>
          <p className="summary-edu-text">
            <strong>Bansal College of Engineering, Mandideep</strong> — B.Tech CSE ({PROFILE.graduationNote}) ·{' '}
            <strong>Apna College</strong> Java &amp; DSA (2025) · <strong>Naviotech</strong> Web Dev (2026)
          </p>
          <button
            id="summary-to-skills-btn"
            type="button"
            className="inline-amber-link"
            onClick={() => onNavigate('skills')}
          >
            <span>Jump to Skills</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
