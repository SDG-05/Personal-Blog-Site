import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { isSafeUrl } from '../lib/content';

interface MarkdownBodyProps {
  content: string;
  className?: string;
}

export function MarkdownBody({ content, className = '' }: MarkdownBodyProps) {
  return (
    <div className={`prose ${className}`.trim()}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(url) => (isSafeUrl(url) ? url : '')}
        components={{
          a: ({ href, children }) => {
            const safeHref = href && isSafeUrl(href) ? href : undefined;
            const isExternal = Boolean(safeHref && /^https?:\/\//i.test(safeHref));
            if (!safeHref) return <span>{children}</span>;
            return (
              <a
                href={safeHref}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
