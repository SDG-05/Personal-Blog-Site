import { Link } from 'react-router-dom';
import { isSafeUrl } from '../lib/content';
import type { ProjectItem } from '../lib/types';
import { ExternalIcon } from './Icons';
import { Thumbnail } from './Thumbnail';

interface ProjectRowProps {
  project: ProjectItem;
}

export function ProjectRow({ project }: ProjectRowProps) {
  const hasDetailPage = Boolean(project.body.trim());
  const safeRepo = isSafeUrl(project.repoUrl) ? project.repoUrl : '';
  const safeDemo = isSafeUrl(project.demoUrl) ? project.demoUrl : '';

  return (
    <li className="row">
      <span className="mono meta">{project.category}</span>
      <div className="row-body">
        <h3>
          {hasDetailPage ? (
            <Link to={`/projects/${project.slug}`}>
              {project.title}
              <ExternalIcon />
            </Link>
          ) : safeRepo ? (
            <a href={safeRepo} target="_blank" rel="noopener noreferrer">
              {project.title}
              <ExternalIcon />
            </a>
          ) : (
            <span>{project.title}</span>
          )}
          {project.placeholder && <span className="ph">placeholder</span>}
        </h3>
        <p>{project.description}</p>
        {project.stack.length > 0 && (
          <ul className="stack-line" aria-label="Technology stack">
            {project.stack.map((tech, idx) => (
              <li key={`${project.slug}-${tech}`}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[var(--muted)] mr-[0.65rem]">
                    ·
                  </span>
                )}
                {tech}
              </li>
            ))}
          </ul>
        )}
        <div className="row-links">
          {safeRepo && (
            <a href={safeRepo} target="_blank" rel="noopener noreferrer">
              GitHub repo <ExternalIcon />
            </a>
          )}
          {safeDemo ? (
            <a href={safeDemo} target="_blank" rel="noopener noreferrer">
              Live demo <ExternalIcon />
            </a>
          ) : (
            <span className="mono">No live demo</span>
          )}
        </div>
      </div>
      <Thumbnail src={project.thumbnail} alt={`${project.title} preview`} />
    </li>
  );
}
