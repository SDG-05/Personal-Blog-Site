import { Link, useParams } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { ExternalIcon } from '../components/Icons';
import { MarkdownBody } from '../components/MarkdownBody';
import { Thumbnail } from '../components/Thumbnail';
import { getProjectBySlug, isSafeUrl } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);

  usePageMeta(project?.title, project?.description);

  if (!project) {
    return <NotFoundPage />;
  }

  const safeRepo = isSafeUrl(project.repoUrl) ? project.repoUrl : '';
  const safeDemo = isSafeUrl(project.demoUrl) ? project.demoUrl : '';

  return (
    <>
      <section className="page-section" aria-labelledby="project-title">
        <div className="wrap">
          <Link className="back-link" to="/projects">
            ← Back to projects
          </Link>

          <header className="detail-header">
            <span className="mono">{project.category}</span>
            <h1 className="detail-title" id="project-title">
              {project.title}
              {project.placeholder && (
                <>
                  {' '}
                  <span className="ph align-middle">
                    placeholder
                  </span>
                </>
              )}
            </h1>
            <p className="lede mb-5">
              {project.description}
            </p>
            {project.stack.length > 0 && (
              <ul className="stack-line" aria-label="Technology stack">
                {project.stack.map((tech, idx) => (
                  <li key={`${project.slug}-${tech}`}>
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-[var(--muted)] mr-[0.65rem]"
                      >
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
            <Thumbnail
              src={project.thumbnail}
              alt={`${project.title} preview`}
              className="detail-thumb-project"
            />
          </header>

          {project.body.trim() ? (
            <MarkdownBody content={project.body} />
          ) : (
            <p className="mono">No extended write-up added for this project yet.</p>
          )}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
