import { siteConfig } from '../data/siteConfig';
import { getCopy } from '../i18n/translations';
import type { Locale } from '../types/portfolio';
import { withBasePath } from '../utils/routing';

interface FooterProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

export function Footer({ locale, onNavigate }: FooterProps) {
  const copy = getCopy(locale);
  const base = import.meta.env.BASE_URL || '/';
  const faHome = withBasePath('/', base);
  const enHome = withBasePath('/en/', base);
  const cvFa = withBasePath('/cv/fa/', base);
  const cvEn = withBasePath('/cv/en/', base);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="no-print border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-10">
        <div className="space-y-1">
          <p className="font-semibold text-[var(--text-primary)]">{copy.footer.copyright}</p>
          <p className="font-mono text-[11px]">{siteConfig.identity.location[locale]}</p>
        </div>

        <nav
          aria-label={locale === 'fa' ? 'پیوندهای پاورقی' : 'Footer Navigation'}
          className="flex flex-wrap items-center gap-5 font-mono text-[11px]"
        >
          <a
            href={faHome}
            onClick={(e) => handleLink(e, faHome)}
            className="hover:text-[var(--accent-text)] hover:underline whitespace-nowrap"
          >
            {copy.footer.faSite}
          </a>
          <a
            href={enHome}
            onClick={(e) => handleLink(e, enHome)}
            className="hover:text-[var(--accent-text)] hover:underline whitespace-nowrap"
          >
            {copy.footer.enSite}
          </a>
          <a
            href={cvFa}
            onClick={(e) => handleLink(e, cvFa)}
            className="hover:text-[var(--accent-text)] hover:underline whitespace-nowrap"
          >
            {copy.footer.cvFa}
          </a>
          <a
            href={cvEn}
            onClick={(e) => handleLink(e, cvEn)}
            className="hover:text-[var(--accent-text)] hover:underline whitespace-nowrap"
          >
            {copy.footer.cvEn}
          </a>
        </nav>
      </div>
    </footer>
  );
}
