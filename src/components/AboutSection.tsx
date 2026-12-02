import { useState } from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useRevealRef } from '../hooks/useScrollExperience';
import { getCopy } from '../i18n/translations';
import type { Locale } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assets';

interface AboutSectionProps {
  locale: Locale;
  onInspectCertificate: (certificateId: string) => void;
}

export function AboutSection({ locale, onInspectCertificate }: AboutSectionProps) {
  const copy = getCopy(locale);
  const [imgError, setImgError] = useState(false);
  const { ref, visible } = useRevealRef<HTMLElement>();

  return (
    <section
      ref={ref}
      id="about"
      data-visible={visible}
      aria-labelledby="about-heading"
      className="reveal-section border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        {/* Asymmetric Editorial Header */}
        <div className="mb-12 grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
              {copy.about.sectionIndex}
            </span>
            <h2
              id="about-heading"
              className="mt-1 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance"
            >
              {copy.about.title}
            </h2>
          </div>
          <p className="lg:col-span-8 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl">
            {copy.about.subtitle}
          </p>
        </div>

        {/* Unboxed Monograph Spread */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Candid Workspace Photography with Technical Caption */}
          <figure className="lg:col-span-5 space-y-3">
            <div className="overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
              {!imgError ? (
                <img
                  src={resolveAssetUrl(siteConfig.identity.workspacePhotoUrl)}
                  alt={siteConfig.identity.workspacePhotoAlt[locale]}
                  width={960}
                  height={640}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center p-6 text-center text-sm text-[var(--text-muted)]">
                  {siteConfig.identity.workspacePhotoAlt[locale]}
                </div>
              )}
            </div>
            <figcaption className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span>FIG. 01</span>
              <span className="truncate">{siteConfig.identity.location[locale]}</span>
            </figcaption>
          </figure>

          {/* Editorial Bio + Oversized Rank Specimen Band (No card box) */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {siteConfig.identity.detailedBio[locale].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Oversized Typographic Academic Achievement Specimen */}
            <div className="border-t-2 border-b border-[var(--border-strong)] py-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2 max-w-xl">
                  <p className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                    {copy.about.achievementBadge}
                    {' · '}
                    <span className="text-[var(--text-muted)]">
                      {siteConfig.academicAchievement.yearLabel[locale]}
                    </span>
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {siteConfig.academicAchievement.statement[locale]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    {siteConfig.academicAchievement.statusNote[locale]}
                  </p>
                </div>

                <div className="shrink-0 sm:text-end">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {locale === 'fa' ? 'رتبه گزارش‌شده' : 'Reported Rank'}
                  </span>
                  <span className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums">
                    {siteConfig.academicAchievement.rankDisplay[locale]}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <Award className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>{siteConfig.academicAchievement.examName[locale]}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onInspectCertificate(siteConfig.academicAchievement.certificateId)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--accent-text)] hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>{copy.about.achievementAction}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
