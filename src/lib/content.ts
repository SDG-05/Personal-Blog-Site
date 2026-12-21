import rawSite from '../../content/site.json';
import rawHome from '../../content/home.json';
import type {
  AboutDocument,
  HomeConfig,
  PostItem,
  ProjectItem,
  SiteConfig,
} from './types';

export const siteConfig: SiteConfig = rawSite as SiteConfig;
export const homeConfig: HomeConfig = rawHome as HomeConfig;

const projectFiles = import.meta.glob('/content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const writingFiles = import.meta.glob('/content/writing/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const aboutFiles = import.meta.glob('/content/about.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

type FrontmatterValue = string | number | boolean | string[];

function unquote(raw: string): string {
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }
  return trimmed;
}

function parseScalar(raw: string): FrontmatterValue {
  const trimmed = raw.trim();
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return [];
    const items: string[] = [];
    let current = '';
    let inQuote: string | null = null;
    for (let i = 0; i < inner.length; i += 1) {
      const ch = inner[i];
      if ((ch === '"' || ch === "'") && inner[i - 1] !== '\\') {
        if (inQuote === ch) {
          inQuote = null;
        } else if (!inQuote) {
          inQuote = ch;
        }
        current += ch;
      } else if (ch === ',' && !inQuote) {
        items.push(unquote(current));
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim()) {
      items.push(unquote(current));
    }
    return items;
  }
  return unquote(trimmed);
}

function parseFrontmatter(source: string): {
  data: Record<string, FrontmatterValue>;
  body: string;
} {
  const normalized = source.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized.trim() };
  }

  const endIndex = normalized.indexOf('\n---\n', 4);
  const altEndIndex =
    endIndex === -1 && normalized.endsWith('\n---')
      ? normalized.length - 4
      : endIndex;

  if (altEndIndex === -1) {
    return { data: {}, body: normalized.trim() };
  }

  const frontmatterBlock = normalized.slice(4, altEndIndex);
  const body = normalized.slice(altEndIndex + 5).trim();
  const data: Record<string, FrontmatterValue> = {};
  const lines = frontmatterBlock.split('\n');

  let activeListKey: string | null = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    if (trimmed.startsWith('- ') && activeListKey) {
      const existing = data[activeListKey];
      const itemValue = unquote(trimmed.slice(2));
      if (Array.isArray(existing)) {
        existing.push(itemValue);
      } else {
        data[activeListKey] = [itemValue];
      }
      continue;
    }

    activeListKey = null;
    const colonIdx = rawLine.indexOf(':');
    if (colonIdx === -1) continue;

    const key = rawLine.slice(0, colonIdx).trim();
    const rawValue = rawLine.slice(colonIdx + 1).trim();

    if (!rawValue) {
      data[key] = [];
      activeListKey = key;
      continue;
    }

    data[key] = parseScalar(rawValue);
  }

  return { data, body };
}

function getSlugFromPath(filePath: string): string {
  const parts = filePath.split('/');
  const filename = parts[parts.length - 1] ?? filePath;
  return filename.replace(/\.md$/i, '');
}

function asString(value: FrontmatterValue | undefined, fallback = ''): string {
  return typeof value === 'string' ? value : value != null ? String(value) : fallback;
}

function asBoolean(value: FrontmatterValue | undefined, fallback = false): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return value.toLowerCase() === 'true';
  return fallback;
}

function asNumber(value: FrontmatterValue | undefined, fallback = 999): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function asStringArray(value: FrontmatterValue | undefined): string[] {
  if (Array.isArray(value)) return value.map((item) => item.trim()).filter(Boolean);
  if (typeof value === 'string' && value.trim()) return [value.trim()];
  return [];
}

export function calculateReadingMinutes(markdown: string): number {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~|-]+/g, ' ')
    .trim();

  if (!cleaned) return 1;
  const words = cleaned.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return true;
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

const parsedProjects: ProjectItem[] = Object.entries(projectFiles)
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    return {
      slug: getSlugFromPath(path),
      title: asString(data.title, getSlugFromPath(path)),
      description: asString(data.description, ''),
      category: asString(data.category, 'other'),
      stack: asStringArray(data.stack),
      repoUrl: asString(data.repoUrl, ''),
      demoUrl: asString(data.demoUrl, ''),
      thumbnail: asString(data.thumbnail, ''),
      featured: asBoolean(data.featured, false),
      order: asNumber(data.order, 999),
      placeholder: asBoolean(data.placeholder, false),
      body,
    };
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

const parsedPosts: PostItem[] = Object.entries(writingFiles)
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    return {
      slug: getSlugFromPath(path),
      title: asString(data.title, getSlugFromPath(path)),
      summary: asString(data.summary, ''),
      category: asString(data.category, 'Notes'),
      date: asString(data.date, ''),
      thumbnail: asString(data.thumbnail, ''),
      draft: asBoolean(data.draft, false),
      placeholder: asBoolean(data.placeholder, false),
      readingMinutes: calculateReadingMinutes(body),
      body,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

const rawAbout = Object.values(aboutFiles)[0] ?? '';
const parsedAbout = parseFrontmatter(rawAbout);

export const aboutContent: AboutDocument = {
  title: asString(parsedAbout.data.title, 'About me'),
  subtitle: asString(parsedAbout.data.subtitle, ''),
  meta: asString(parsedAbout.data.meta, 'profile'),
  body: parsedAbout.body,
};

export function getAllProjects(): ProjectItem[] {
  return parsedProjects;
}

export function getFeaturedProjects(limit = 3): ProjectItem[] {
  return parsedProjects.filter((project) => project.featured).slice(0, limit);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return parsedProjects.find((project) => project.slug === slug);
}

export function getProjectCategories(): string[] {
  const seen = new Set<string>();
  const categories: string[] = [];
  for (const project of parsedProjects) {
    const label = project.category.trim();
    if (label && !seen.has(label.toLowerCase())) {
      seen.add(label.toLowerCase());
      categories.push(label);
    }
  }
  return categories;
}

export function getPublishedPosts(): PostItem[] {
  return parsedPosts.filter((post) => !post.draft);
}

export function getLatestPosts(limit = 3): PostItem[] {
  return getPublishedPosts().slice(0, limit);
}

export function getPostBySlug(slug: string): PostItem | undefined {
  return getPublishedPosts().find((post) => post.slug === slug);
}

export function getAdjacentPosts(slug: string): {
  newer?: PostItem;
  older?: PostItem;
} {
  const posts = getPublishedPosts();
  const idx = posts.findIndex((post) => post.slug === slug);
  if (idx === -1) return {};
  return {
    newer: idx > 0 ? posts[idx - 1] : undefined,
    older: idx < posts.length - 1 ? posts[idx + 1] : undefined,
  };
}

export function getPostCategories(): string[] {
  const seen = new Set<string>();
  const categories: string[] = [];
  for (const post of getPublishedPosts()) {
    const label = post.category.trim();
    if (label && !seen.has(label.toLowerCase())) {
      seen.add(label.toLowerCase());
      categories.push(label);
    }
  }
  return categories;
}
