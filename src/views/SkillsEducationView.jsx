import {
  TOOL_STACK,
  ADDITIONAL_SKILLS,
  SKILL_FOCUS_BARS,
  EDUCATION_LIST,
  CERTIFICATIONS_LIST,
} from '../data/portfolio';
import { TechIcon } from '../components/TechIcon';
import { SkillBar } from '../components/SkillBar';

export function SkillsEducationView() {
  return (
    <section id="skills" className="portfolio-section" aria-labelledby="skills-heading">
      <div className="section-card-surface skills-view">
        <div data-reveal>
          <p className="section-eyebrow">Capabilities &amp; Background</p>
          <h2 id="skills-heading" className="section-heading">
            Skills &amp; Tools
          </h2>
        </div>

        <div className="tool-grid" data-stagger-group>
          {TOOL_STACK.map((tool) => (
            <div key={tool.id} className="tool-tile" data-stagger-item>
              <div className="tool-icon-box">
                <TechIcon id={tool.id} />
              </div>
              <span className="tool-label">{tool.name}</span>
            </div>
          ))}
        </div>

        <div className="tag-row" data-reveal style={{ maxWidth: '880px' }}>
          {ADDITIONAL_SKILLS.map((skill) => (
            <span key={skill} className="tech-tag">
              {skill}
            </span>
          ))}
        </div>

        <div className="skills-lower-grid">
          <div data-reveal>
            <h3 className="block-heading">Core Focus</h3>
            <div className="skill-bars-list">
              {SKILL_FOCUS_BARS.map((bar, idx) => (
                <SkillBar
                  key={bar.label}
                  label={bar.label}
                  percent={bar.percent}
                  detail={bar.detail}
                  delay={idx * 0.08}
                />
              ))}
            </div>
          </div>

          <div data-reveal>
            <h3 className="block-heading">Education</h3>
            <div className="timeline-list">
              {EDUCATION_LIST.map((entry) => (
                <article key={entry.id} className="timeline-item">
                  <h4 className="timeline-title">{entry.title}</h4>
                  <p className="timeline-sub">{entry.subtitle}</p>
                  <p className="timeline-meta">{entry.meta}</p>
                </article>
              ))}
            </div>

            <h3 className="block-heading" style={{ marginTop: '24px' }}>
              Training &amp; Certifications
            </h3>
            <div className="timeline-list">
              {CERTIFICATIONS_LIST.map((cert) => (
                <article key={cert.id} className="timeline-item">
                  <h4 className="timeline-title">{cert.title}</h4>
                  <p className="timeline-sub">{cert.subtitle}</p>
                  <p className="timeline-meta">{cert.meta}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
