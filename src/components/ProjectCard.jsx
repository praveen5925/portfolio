import { ArrowUpRight } from 'lucide-react';

export function ProjectCard({ project, onOpen }) {
  return (
    <button
      id={`project-card-${project.id}`}
      type="button"
      className="project-card"
      onClick={() => onOpen(project.id)}
      aria-label={`Open case study for ${project.title}`}
    >
      <div className="project-card-media">
        <img src={project.image} alt={`${project.title} project preview`} loading="lazy" />
        <span className="project-card-index">{project.index}</span>
      </div>

      <div className="project-card-body">
        <span className="project-card-category">{project.category}</span>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-summary">{project.shortSummary}</p>

        <div className="project-card-footer">
          <div className="tag-row">
            {project.tech.slice(0, 3).map((tag) => (
              <span key={tag} className="tech-tag">
                {tag}
              </span>
            ))}
          </div>
          <span className="card-arrow">
            View
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  );
}
