import { Link, useParams } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { MarkdownBody } from '../components/MarkdownBody';
import { Thumbnail } from '../components/Thumbnail';
import { getAdjacentPosts, getPostBySlug } from '../lib/content';
import { usePageMeta } from '../lib/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function PostDetailPage() {
  const { slug = '' } = useParams();
  const post = getPostBySlug(slug);
  const { newer, older } = getAdjacentPosts(slug);

  usePageMeta(post?.title, post?.summary);

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <>
      <article className="page-section" aria-labelledby="post-title">
        <div className="wrap">
          <Link className="back-link" to="/writing">
            ← Back to writing
          </Link>

          <header className="detail-header">
            <Thumbnail
              src={post.thumbnail}
              alt={`${post.title} cover`}
              className="detail-thumb-wide"
            />
            <span className="mono post-info">
              <time dateTime={post.date}>{post.date}</time>
              <span aria-hidden="true">·</span>
              <span className="post-cat">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
              {post.placeholder && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>placeholder</span>
                </>
              )}
            </span>
            <h1 className="detail-title serif" id="post-title">
              {post.title}
            </h1>
            <p className="lede mb-0">
              {post.summary}
            </p>
          </header>

          <MarkdownBody content={post.body} />

          {(newer || older) && (
            <nav className="adjacent-nav" aria-label="More articles">
              {older ? (
                <Link className="adjacent-link" to={`/writing/${older.slug}`}>
                  <span className="mono">← Previous</span>
                  <span className="adjacent-title">{older.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {newer && (
                <Link className="adjacent-link next" to={`/writing/${newer.slug}`}>
                  <span className="mono">Next →</span>
                  <span className="adjacent-title">{newer.title}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </article>

      <ContactSection />
    </>
  );
}
