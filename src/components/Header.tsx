import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Locale } from '../types/portfolio';
import { getCopy } from '../i18n/translations';
import { getAlternateLanguagePath, withBasePath, type AppRoute } from '../utils/routing';

interface HeaderProps {
  locale: Locale;
  route: AppRoute;
  theme: 'light' | 'dark';
  scrollProgress: number;
  activeSection: string;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}

export function Header({
  locale,
  route,
  theme,
  scrollProgress,
  activeSection,
  onToggleTheme,
  onNavigate,
}: HeaderProps) {
  const copy = getCopy(locale);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const base = import.meta.env.BASE_URL || '/';

  const homePath = withBasePath(locale === 'en' ? '/en/' : '/', base);
  const cvPath = withBasePath(locale === 'en' ? '/cv/en/' : '/cv/fa/', base);
  const targetLocale: Locale = locale === 'fa' ? 'en' : 'fa';
  const currentHash = typeof window !== 'undefined' ? window.location.hash : '';
  const alternateLangPath = getAlternateLanguagePath(route, targetLocale, base, currentHash);

  const navItems = [
    { id: 'about', href: `${homePath}#about`, label: copy.nav.about },
    { id: 'skills', href: `${homePath}#skills`, label: copy.nav.skills },
    { id: 'projects', href: `${homePath}#projects`, label: copy.nav.projects },
    { id: 'certificates', href: `${homePath}#certificates`, label: copy.nav.certificates },
    { id: 'contact', href: `${homePath}#contact`, label: copy.nav.contact },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-4 focus:z-50 focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {copy.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href={homePath}
          onClick={(e) => handleLinkClick(e, homePath)}
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {copy.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links with active scroll indicator */}
        <nav
          aria-label={locale === 'fa' ? 'ناوبری اصلی' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-muted)]"
        >
          {navItems.map((item) => {
            const isActive = route.kind === 'home' && activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                  isActive ? 'text-[var(--text-primary)] font-semibold' : ''
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[var(--accent)] transition-transform duration-200 origin-start ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language, Theme & Primary CV CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={alternateLangPath}
            onClick={(e) => handleLinkClick(e, alternateLangPath)}
            aria-label={copy.nav.switchLangAria}
            lang={targetLocale}
            className={`inline-flex h-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              targetLocale === 'fa' ? 'tracking-normal' : 'font-mono'
            }`}
          >
            {copy.nav.switchToEn}
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? copy.nav.toggleLight : copy.nav.toggleDark}
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={cvPath}
            onClick={(e) => handleLinkClick(e, cvPath)}
            className="hidden sm:inline-flex h-9 items-center justify-center bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {copy.nav.cv}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Animated Scroll Progress Indicator */}
      {route.kind === 'home' && (
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full w-full bg-[var(--accent)] origin-left rtl:origin-right transition-transform duration-75"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={locale === 'fa' ? 'منوی موبایل' : 'Mobile Navigation'}
          className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-4"
        >
          <div className="flex flex-col divide-y divide-[var(--border-hairline)]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex min-h-11 items-center justify-between px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <span>{item.label}</span>
                {activeSection === item.id && (
                  <span className="h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
          <a
            href={cvPath}
            onClick={(e) => handleLinkClick(e, cvPath)}
            className="mt-4 flex min-h-11 items-center justify-center bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 text-sm font-semibold text-white"
          >
            {copy.hero.ctaPrimary}
          </a>
        </nav>
      )}
    </header>
  );
}
