import { useMemo, useState } from 'react';
import { ContactSection } from '../components/ContactSection';
import { PostRow } from '../components/PostRow';
import { getPostCategories, getPublishedPosts } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';

export function WritingPage() {
  usePageMeta('Writing', 'Articles and notes on backend engineering, application security, and AI systems.');
  const posts = useMemo(() => getPublishedPosts(), []);
  const categories = useMemo(() => getPostCategories(), []);
  const [selected, setSelected] = useState<string>('All');

  const filtered = useMemo(() => {
    if (selected === 'All') return posts;
    return posts.filter((post) => post.category.toLowerCase() === selected.toLowerCase());
  }, [posts, selected]);

  return (
    <>
      <section className="page-section" aria-labelledby="writing-page-h">
        <div className="wrap">
          <div className="sec-head sh-serif">
            <h1 id="writing-page-h">Writing &amp; notes</h1>
            <span className="mono">02 / ideas, research and learnings</span>
          </div>

          {categories.length > 0 && (
            <div className="filter-bar" role="group" aria-label="Filter articles by category">
              <button
                type="button"
                className={`filter-btn ${selected === 'All' ? 'active' : ''}`}
                onClick={() => setSelected('All')}
              >
                All ({posts.length})
              </button>
              {categories.map((category) => {
                const count = posts.filter(
                  (post) => post.category.toLowerCase() === category.toLowerCase()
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
              {filtered.map((post) => (
                <PostRow key={post.slug} post={post} />
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <p>No published posts in this category yet.</p>
              <button type="button" className="btn" onClick={() => setSelected('All')}>
                Show all articles
              </button>
            </div>
          )}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
