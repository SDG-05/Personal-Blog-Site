import { useEffect } from 'react';
import { siteConfig } from './content';

export function usePageMeta(title?: string, description?: string): void {
  useEffect(() => {
    const resolvedTitle = title ? `${title} — ${siteConfig.name}` : siteConfig.title;
    const resolvedDesc = description || siteConfig.description;
    document.title = resolvedTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', resolvedDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', resolvedTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', resolvedDesc);
  }, [title, description]);
}
