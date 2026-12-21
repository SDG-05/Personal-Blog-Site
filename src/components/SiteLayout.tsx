import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteConfig } from '../lib/content';
import { GithubIcon, LinkedinIcon, MenuIcon } from './Icons';

interface ResumeNoticeContextValue {
  notifyResumeSoon: () => void;
}

const ResumeNoticeContext = createContext<ResumeNoticeContextValue>({
  notifyResumeSoon: () => {},
});

export function useResumeNotice(): ResumeNoticeContextValue {
  return useContext(ResumeNoticeContext);
}

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  const notifyResumeSoon = useCallback(() => {
    setResumeNoticeOpen(true);
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (menuOpen) {
          setMenuOpen(false);
          menuBtnRef.current?.focus();
        }
        if (resumeNoticeOpen) {
          setResumeNoticeOpen(false);
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, resumeNoticeOpen]);

  return (
    <ResumeNoticeContext.Provider value={{ notifyResumeSoon }}>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-nav">
        <div className="wrap site-nav-inner">
          <Link className="brand" to="/" aria-label={`${siteConfig.name}, home`}>
            {siteConfig.name}
          </Link>

          <nav className="nav-right" aria-label="Primary">
            <button
              ref={menuBtnRef}
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="primary-links"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MenuIcon open={menuOpen} />
            </button>

            <ul id="primary-links" className={`nav-list ${menuOpen ? 'open' : ''}`}>
              {siteConfig.nav.map((item) => {
                const isResumeComingSoon = Boolean(item.isResume && siteConfig.resume.soon);
                if (isResumeComingSoon) {
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        className="nav-link nav-link-disabled"
                        aria-disabled="true"
                        onClick={notifyResumeSoon}
                      >
                        {item.label}
                        <span className="soon">soon</span>
                      </button>
                    </li>
                  );
                }

                if (item.isResume) {
                  return (
                    <li key={item.label}>
                      <a
                        className="nav-link"
                        href={siteConfig.resume.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className="nav-link"
                      aria-current={
                        item.to === '/'
                          ? location.pathname === '/'
                            ? 'page'
                            : undefined
                          : location.pathname.startsWith(item.to)
                          ? 'page'
                          : undefined
                      }
                    >
                      {item.label}
                      {item.soon && <span className="soon">soon</span>}
                    </NavLink>
                  </li>
                );
              })}

              <li className="mobile-social">
                <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>

            <div className="social-icons">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  siteConfig.socialPlaceholder ? 'GitHub (placeholder link)' : 'GitHub'
                }
              >
                <GithubIcon />
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  siteConfig.socialPlaceholder ? 'LinkedIn (placeholder link)' : 'LinkedIn'
                }
              >
                <LinkedinIcon />
              </a>
            </div>
          </nav>
        </div>

        {resumeNoticeOpen && (
          <div className="notice-bar" role="status" aria-live="polite">
            <div className="wrap notice-bar-inner">
              <span className="mono">
                Resume is coming soon. Upload resume.pdf and turn off the soon flag in site.json when it’s ready.
              </span>
              <button
                type="button"
                className="notice-dismiss"
                onClick={() => setResumeNoticeOpen(false)}
                aria-label="Dismiss resume notice"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="wrap site-footer-inner">
          <span className="mono">
            © {siteConfig.year} {siteConfig.copyright}
          </span>
          <nav aria-label="Footer">
            <ul>
              {siteConfig.footerLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              <li>
                <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </ResumeNoticeContext.Provider>
  );
}
