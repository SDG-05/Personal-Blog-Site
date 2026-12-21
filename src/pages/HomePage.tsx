import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { PostRow } from '../components/PostRow';
import { ProjectRow } from '../components/ProjectRow';
import { useResumeNotice } from '../components/SiteLayout';
import {
  getFeaturedProjects,
  getLatestPosts,
  homeConfig,
  siteConfig,
} from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';

function renderLedeWithBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export function HomePage() {
  usePageMeta();
  const { notifyResumeSoon } = useResumeNotice();
  const featuredProjects = getFeaturedProjects(3);
  const latestPosts = getLatestPosts(3);

  return (
    <>
      <section className="page-section hero" id="top" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="hero-label mono">{homeConfig.hero.label}</p>
          <h1 id="hero-title">{homeConfig.hero.headline}</h1>
          <p className="lede">{renderLedeWithBold(homeConfig.hero.lede)}</p>
          <div className="btns">
            {siteConfig.resume.soon ? (
              <button
                type="button"
                className="btn btn-primary"
                aria-disabled="true"
                onClick={notifyResumeSoon}
              >
                {siteConfig.resume.label} <span className="soon">soon</span>
              </button>
            ) : (
              <a
                className="btn btn-primary"
                href={siteConfig.resume.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {siteConfig.resume.label}
              </a>
            )}
            <a
              className="btn"
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="btn"
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <dl className="spec" aria-label="Areas of focus">
            {homeConfig.hero.focusAreas.map((area) => (
              <div key={area.key}>
                <dt>{area.key}</dt>
                <dd>{area.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="page-section" id="projects" aria-labelledby="projects-h">
        <div className="wrap">
          <div className="sec-head sh-bold">
            <span className="mono">{homeConfig.projectsSection.index}</span>
            <h2 id="projects-h">{homeConfig.projectsSection.heading}</h2>
          </div>
          <ul className="rows">
            {featuredProjects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </ul>
          <p className="more">
            <Link to="/projects">{homeConfig.projectsSection.moreLabel} →</Link>
          </p>
        </div>
      </section>

      <section className="page-section" id="writing" aria-labelledby="writing-h">
        <div className="wrap">
          <div className="sec-head sh-serif">
            <h2 id="writing-h">{homeConfig.writingSection.heading}</h2>
            <span className="mono">{homeConfig.writingSection.index}</span>
          </div>
          <ul className="rows">
            {latestPosts.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </ul>
          <p className="more">
            <Link to="/writing">{homeConfig.writingSection.moreLabel} →</Link>
          </p>
        </div>
      </section>

      <section className="page-section" id="about" aria-labelledby="about-h">
        <div className="wrap">
          <div className="sec-head sh-min">
            <span className="mono">{homeConfig.aboutSection.index}</span>
            <h2 id="about-h">{homeConfig.aboutSection.heading}</h2>
          </div>
          <div className="about-grid">
            <span className="mono meta">{homeConfig.aboutSection.meta}</span>
            <div>
              <p className="about-lead">{homeConfig.aboutSection.lead}</p>
              <p>{homeConfig.aboutSection.body}</p>
              <p className="more m-0">
                <Link to="/about">{homeConfig.aboutSection.moreLabel} →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
