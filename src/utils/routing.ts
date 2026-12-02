import type { Locale, ProjectCategory, ProjectItem } from '../types/portfolio';

export type AppRoute =
  | { kind: 'home'; locale: Locale }
  | { kind: 'cv'; locale: Locale }
  | { kind: 'project'; locale: Locale; slug: string };

/**
 * Normalizes a base path (e.g. "/", "/portfolio/", "") to always start and end with "/".
 */
export function normalizeBasePath(basePath: string = '/'): string {
  const trimmed = basePath.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Strips the deployment base path from a window pathname so routing works identically
 * on root user sites (`username.github.io/`) and project sites (`username.github.io/repo/`).
 */
export function stripBasePath(pathname: string, basePath: string = '/'): string {
  const base = normalizeBasePath(basePath);
  const cleanPath = pathname.split('?')[0].split('#')[0] || '/';
  if (base === '/') {
    return cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  }
  const baseNoTrailing = base.slice(0, -1);
  if (cleanPath === baseNoTrailing || cleanPath === base) {
    return '/';
  }
  if (cleanPath.startsWith(base)) {
    return `/${cleanPath.slice(base.length)}`;
  }
  return cleanPath;
}

/**
 * Resolves an internal logical route to a full URL path respecting the deployment base path.
 */
export function withBasePath(logicalPath: string, basePath: string = '/'): string {
  const base = normalizeBasePath(basePath);
  const clean = logicalPath.startsWith('/') ? logicalPath.slice(1) : logicalPath;
  if (base === '/') {
    return `/${clean}`;
  }
  return `${base}${clean}`;
}

/**
 * Parses a logical path into a strongly typed bilingual route.
 */
export function parseRoute(pathname: string, basePath: string = '/'): AppRoute {
  const logical = stripBasePath(pathname, basePath);
  const normalized = logical.endsWith('/') ? logical : `${logical}/`;

  if (normalized === '/cv/fa/') {
    return { kind: 'cv', locale: 'fa' };
  }
  if (normalized === '/cv/en/') {
    return { kind: 'cv', locale: 'en' };
  }
  if (normalized === '/en/') {
    return { kind: 'home', locale: 'en' };
  }
  if (normalized.startsWith('/en/projects/')) {
    const slug = normalized.replace('/en/projects/', '').replace(/\/$/, '');
    if (slug) {
      return { kind: 'project', locale: 'en', slug };
    }
    return { kind: 'home', locale: 'en' };
  }
  if (normalized.startsWith('/projects/')) {
    const slug = normalized.replace('/projects/', '').replace(/\/$/, '');
    if (slug) {
      return { kind: 'project', locale: 'fa', slug };
    }
    return { kind: 'home', locale: 'fa' };
  }

  return { kind: 'home', locale: 'fa' };
}

/**
 * Converts a parsed route into its canonical logical path.
 */
export function routeToLogicalPath(route: AppRoute): string {
  switch (route.kind) {
    case 'home':
      return route.locale === 'en' ? '/en/' : '/';
    case 'cv':
      return route.locale === 'en' ? '/cv/en/' : '/cv/fa/';
    case 'project':
      return route.locale === 'en'
        ? `/en/projects/${route.slug}/`
        : `/projects/${route.slug}/`;
  }
}

/**
 * Preserves the equivalent page and hash section when toggling between Persian and English.
 */
export function getAlternateLanguagePath(
  route: AppRoute,
  targetLocale: Locale,
  basePath: string = '/',
  hash: string = '',
): string {
  const nextRoute: AppRoute =
    route.kind === 'project'
      ? { kind: 'project', locale: targetLocale, slug: route.slug }
      : { kind: route.kind, locale: targetLocale };
  const path = withBasePath(routeToLogicalPath(nextRoute), basePath);
  return hash ? `${path}${hash.startsWith('#') ? hash : `#${hash}`}` : path;
}

/**
 * Pure project filtering logic used by the Projects section and unit tests.
 */
export function filterProjects(
  items: ProjectItem[],
  category: ProjectCategory | 'All',
  query: string = '',
  locale: Locale = 'en',
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((project) => {
    const matchesCategory =
      category === 'All' ||
      project.category === category ||
      project.categories.includes(category);
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      project.title[locale],
      project.summary[locale],
      project.category,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}
