export interface NavItem {
  label: string;
  to: string;
  soon?: boolean;
  isResume?: boolean;
}

export interface FooterLink {
  label: string;
  to: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  email: string;
  emailPlaceholder?: boolean;
  githubUrl: string;
  linkedinUrl: string;
  socialPlaceholder?: boolean;
  resume: {
    label: string;
    href: string;
    soon: boolean;
  };
  nav: NavItem[];
  footerLinks: FooterLink[];
  copyright: string;
  year: number;
}

export interface FocusArea {
  key: string;
  value: string;
}

export interface HomeConfig {
  hero: {
    label: string;
    headline: string;
    lede: string;
    focusAreas: FocusArea[];
  };
  projectsSection: {
    index: string;
    heading: string;
    moreLabel: string;
  };
  writingSection: {
    index: string;
    heading: string;
    moreLabel: string;
  };
  aboutSection: {
    index: string;
    heading: string;
    meta: string;
    lead: string;
    body: string;
    moreLabel: string;
  };
  contactSection: {
    index: string;
    heading: string;
    body: string;
  };
}

export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  stack: string[];
  repoUrl: string;
  demoUrl: string;
  thumbnail: string;
  featured: boolean;
  order: number;
  placeholder: boolean;
  body: string;
}

export interface PostItem {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  thumbnail: string;
  draft: boolean;
  placeholder: boolean;
  readingMinutes: number;
  body: string;
}

export interface AboutDocument {
  title: string;
  subtitle: string;
  meta: string;
  body: string;
}
