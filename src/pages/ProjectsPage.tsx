import { useMemo, useState } from 'react';
import { ContactSection } from '../components/ContactSection';
import { ProjectRow } from '../components/ProjectRow';
import { getAllProjects, getProjectCategories } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';

export function ProjectsPage() {
  usePageMeta('Projects', 'Selected and archived backend, security, and AI engineering projects.');
  const allProjects = useMemo(() => getAllProjects(), []);
  const categories = useMemo(() => getProjectCategories(), []);
  const [selected, setSelected] = useState<string>('All');

  const filtered = useMemo(() => {
    if (selected === 'All') return allProjects;
    return allProjects.filter(
      (project) => project.category.toLowerCase() === selected.toLowerCase()
    );
  }, [allProjects, selected]);

  return (
    <>
      <section className="page-section" aria-labelledby="projects-page-h">
        <div className="wrap">
          <div className="sec-head sh-bold">
            <span className="mono">01 / archive</span>
            <h1 id="projects-page-h">Projects</h1>
          </div>

          {categories.length > 1 && (
            <div className="filter-bar" role="group" aria-label="Filter projects by category">
              <button
                type="button"
                className={`filter-btn ${selected === 'All' ? 'active' : ''}`}
                onClick={() => setSelected('All')}
              >
                All ({allProjects.length})
              </button>
              {categories.map((category) => {
                const count = allProjects.filter(
                  (p) => p.category.toLowerCase() === category.toLowerCase()
                ).length;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`filter-btn ${
                      selected.toLowerCase() === category.toLowerCase() ? 'active' : ''
                    }`}
                    onClick={() => setSelected(category)}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>
          )}

          {filtered.length > 0 ? (
            <ul className="rows">
              {filtered.map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <p>No projects match this category yet.</p>
              <button type="button" className="btn" onClick={() => setSelected('All')}>
                Show all projects
              </button>
            </div>
          )}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
