import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Page not found', 'The requested page could not be found.');

  return (
    <section className="page-section hero" aria-labelledby="not-found-h">
      <div className="wrap">
        <p className="hero-label mono">404 / not found</p>
        <h1 id="not-found-h">Page not found.</h1>
        <p className="lede">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <div className="btns">
          <Link className="btn btn-primary" to="/">
            Back home
          </Link>
          <Link className="btn" to="/writing">
            Browse writing
          </Link>
        </div>
      </div>
    </section>
  );
}
