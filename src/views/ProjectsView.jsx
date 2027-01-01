import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolio';
import { ProjectCard } from '../components/ProjectCard';

export function ProjectsView({ onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const gridRef = useRef(null);
  const firstRenderRef = useRef(true);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !gridRef.current) return;

    const cards = gridRef.current.children;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 18, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.42, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }, [activeCategory]);

  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-heading">
      <div className="section-card-surface projects-view">
        <div className="projects-header" data-reveal>
          <div>
            <p className="section-eyebrow">Selected Work</p>
            <h2 id="projects-heading" className="section-heading section-heading--amber">
              Projects
            </h2>
            <p className="section-subtitle">
              Select any card to inspect the project overview, architecture focus, and stack.
            </p>
          </div>

          <div className="filter-group" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                id={`project-filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                type="button"
                className="filter-pill"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="projects-grid" data-stagger-group>
          {filtered.map((project) => (
            <div key={project.id} data-stagger-item style={{ display: 'flex' }}>
              <ProjectCard project={project} onOpen={onOpenProject} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
