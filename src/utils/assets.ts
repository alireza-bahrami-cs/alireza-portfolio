import { withBasePath } from './routing';

/**
 * Resolves public/ asset paths so images load cleanly both on root domains
 * and GitHub Pages repository subpaths (via Vite's import.meta.env.BASE_URL).
 */
export function resolveAssetUrl(path: string): string {
  if (!path || path.startsWith('http://') || path.startsWith('https://') || path.startsWith('blob:') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  return withBasePath(path, base);
}
