import { useRef, useState } from 'react';
import { ArrowUpRight, FileText, FolderKanban, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getCopy } from '../i18n/translations';
import type { Locale } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assets';
import { withBasePath } from '../utils/routing';

interface HeroSectionProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

export function HeroSection({ locale, onNavigate }: HeroSectionProps) {
  const copy = getCopy(locale);
  const [imgError, setImgError] = useState(false);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const base = import.meta.env.BASE_URL || '/';
  const cvPath = withBasePath(locale === 'en' ? '/cv/en/' : '/cv/fa/', base);
  const homePath = withBasePath(locale === 'en' ? '/en/' : '/', base);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !sectionRef.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setCursorCoords({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCursorCoords(null)}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] editorial-grid-bg"
    >
      {/* Subtle cursor-responsive ambient coordinate field (desktop mouse only) */}
      {cursorCoords && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${cursorCoords.x}px ${cursorCoords.y}px, var(--accent-soft), transparent 70%)`,
          }}
        />
      )}

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-10 lg:pt-20 lg:pb-20">
        {/* Top Architectural Metadata Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <p className="font-mono text-xs font-medium text-[var(--accent-text)] tracking-wide">
            {copy.hero.kicker}
          </p>

          <p className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
            <span>{siteConfig.identity.location[locale]}</span>
            {cursorCoords && (
              <span className="hidden lg:inline">
                {' · '}
                {`X:${String(cursorCoords.x).padStart(4, '0')} Y:${String(cursorCoords.y).padStart(4, '0')}`}
              </span>
            )}
          </p>
        </div>

        {/* Asymmetric 12-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Oversized Typographic Anchor */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-8">
            <div className="space-y-6">
              <h1
                id="hero-heading"
                className={`font-display text-balance font-extrabold tracking-tight text-[var(--text-primary)] ${
                  locale === 'fa'
                    ? 'text-4xl sm:text-6xl lg:text-7xl leading-[1.15]'
                    : 'text-[clamp(2.75rem,6.4vw,5.4rem)] leading-[1.02] tracking-[-0.035em]'
                }`}
              >
                {copy.hero.greeting}
              </h1>

              <p className="max-w-3xl text-lg sm:text-xl lg:text-2xl font-semibold text-[var(--text-secondary)] leading-snug">
                {siteConfig.identity.headline[locale]}
              </p>

              <div className="border-t border-[var(--border-hairline)] pt-5 max-w-2xl">
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {copy.hero.lead}
                </p>
              </div>
            </div>

            {/* Decisive Action Controls */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={cvPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(cvPath);
                  }}
                  className="inline-flex min-h-11 items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-6 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.hero.ctaPrimary}</span>
                </a>

                <a
                  href={`${homePath}#projects`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`${homePath}#projects`);
                  }}
                  className="inline-flex min-h-11 items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <FolderKanban className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.hero.ctaExplore}</span>
                </a>

                <a
                  href={`${homePath}#contact`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`${homePath}#contact`);
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.hero.ctaSecondary}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                {siteConfig.identity.availability[locale]}
              </p>
            </div>
          </div>

          {/* Layered Architectural Portrait Frame */}
          <div className="lg:col-span-4">
            <div className="relative h-full">
              {/* Offset geometric hairline layer behind portrait */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -end-3 inset-0 border border-[var(--border-strong)]/30 pointer-events-none"
              />

              <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[400px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                {!imgError ? (
                  <img
                    src={resolveAssetUrl(siteConfig.identity.portraitUrl)}
                    alt={siteConfig.identity.portraitAlt[locale]}
                    width={900}
                    height={900}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-8 text-center">
                    <span className="font-display text-3xl font-bold text-[var(--text-primary)]">
                      {siteConfig.identity.name[locale]}
                    </span>
                    <span className="mt-2 text-sm text-[var(--text-muted)]">
                      {siteConfig.identity.headline[locale]}
                    </span>
                  </div>
                )}

                {/* Layered Technical Plate Anchor */}
                <div className="absolute bottom-0 inset-x-0 border-t border-white/15 bg-[#0b0c0e]/80 px-4 py-3 backdrop-blur-xs">
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-100">
                    <span className="font-semibold">{siteConfig.identity.name[locale]}</span>
                    <span className="font-mono text-[11px] text-zinc-300 tabular-nums">
                      FIG. 00
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Architectural Ledger Strip (Hairline Rules, Zero Card Boxes) */}
        <div className="mt-14 grid grid-cols-1 border-t border-b border-[var(--border-hairline)] divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-4">
          {copy.hero.metrics.map((item, idx) => (
            <div
              key={item.label}
              className="py-4 sm:px-5 first:sm:ps-0 last:sm:pe-0 flex flex-col gap-1.5"
            >
              <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                {`0${idx + 1} / ${item.label}`}
              </span>
              <span className="text-sm font-bold text-[var(--text-primary)] tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
