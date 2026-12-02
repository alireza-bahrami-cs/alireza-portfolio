import { ArrowLeft, ArrowRight, ExternalLink, Printer } from 'lucide-react';
import { projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { networkingTopics, skillCategories } from '../data/skills';
import { timelineEntries } from '../data/timeline';
import { getCopy } from '../i18n/translations';
import type { Locale } from '../types/portfolio';
import { withBasePath } from '../utils/routing';

interface CVPageProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

export function CVPage({ locale, onNavigate }: CVPageProps) {
  const copy = getCopy(locale);
  const base = import.meta.env.BASE_URL || '/';
  const homePath = withBasePath(locale === 'en' ? '/en/' : '/', base);
  const otherCvPath = withBasePath(locale === 'en' ? '/cv/fa/' : '/cv/en/', base);
  const BackIcon = locale === 'fa' ? ArrowRight : ArrowLeft;

  const techCategories = skillCategories.filter((c) => c.id !== 'tools');
  const toolsCategory = skillCategories.find((c) => c.id === 'tools');
  const publishedNetworking = networkingTopics.filter((t) => t.published);
  const educationEntries = timelineEntries.filter((e) => e.kind === 'education');

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] py-8 px-4 sm:px-6">
      {/* Screen-only Action Toolbar (hidden automatically on print via .no-print) */}
      <div className="no-print mx-auto mb-6 max-w-[210mm] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex items-center gap-3">
            <a
              href={homePath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(homePath);
              }}
              className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
            >
              <BackIcon className="h-4 w-4" aria-hidden="true" />
              <span>{copy.cv.backToPortfolio}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={otherCvPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(otherCvPath);
              }}
              className="inline-flex min-h-9 items-center border border-[var(--border-hairline)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] whitespace-nowrap"
            >
              {locale === 'fa' ? 'English CV' : 'نسخه فارسی رزومه'}
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-9 items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 py-2 text-xs sm:text-sm font-semibold text-white cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{copy.cv.printButton}</span>
            </button>
          </div>
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-muted)] leading-relaxed">
          <strong className="font-semibold text-[var(--text-primary)]">
            {copy.cv.downloadHintTitle}
          </strong>{' '}
          {copy.cv.downloadHintBody}
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <article
        dir={locale === 'fa' ? 'rtl' : 'ltr'}
        lang={locale}
        className="cv-sheet mx-auto max-w-[210mm] border border-[var(--border-hairline)] bg-white text-zinc-950 p-6 sm:p-10 shadow-sm"
      >
        {/* CV Header */}
        <header className="border-b-2 border-zinc-900 pb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
              {siteConfig.identity.name[locale]}
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#b82c15]">
              {siteConfig.identity.headline[locale]}
            </p>
          </div>

          <div className="text-xs text-zinc-700 space-y-0.5 sm:text-end">
            <p>{siteConfig.identity.location[locale]}</p>
            <p className="font-mono">{siteConfig.contact.email}</p>
            {siteConfig.contact.githubUrl && (
              <p className="font-mono">{siteConfig.contact.githubUrl}</p>
            )}
            {siteConfig.contact.linkedinUrl && (
              <p className="font-mono">{siteConfig.contact.linkedinUrl}</p>
            )}
          </div>
        </header>

        <div className="mt-6 space-y-6 text-sm">
          {/* 1. Personal Summary */}
          <section className="cv-avoid-break space-y-1.5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              {copy.cv.summaryHeading}
            </h2>
            <p className="text-zinc-700 leading-relaxed">
              {siteConfig.identity.shortBio[locale]}
            </p>
          </section>

          {/* 2. Education */}
          <section className="cv-avoid-break space-y-2.5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              {copy.cv.educationHeading}
            </h2>
            <div className="space-y-3">
              {educationEntries.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <h3 className="font-bold text-zinc-950">
                      {edu.institution[locale]}
                      {edu.externalUrl && (
                        <a
                          href={edu.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ms-2 inline-flex items-center gap-1 text-xs font-normal text-blue-800 underline"
                        >
                          <span>ehonarestan.ir</span>
                          <ExternalLink className="no-print h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </h3>
                    <p className="text-xs text-zinc-700">{edu.unitOrField[locale]}</p>
                  </div>
                  <span className="text-xs font-semibold text-zinc-700 shrink-0">
                    {edu.statusLabel[locale]}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Academic Achievement */}
          <section className="cv-avoid-break space-y-1.5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              {copy.cv.achievementHeading}
            </h2>
            <p className="font-semibold text-zinc-900">
              {siteConfig.academicAchievement.statement[locale]}
            </p>
            <p className="text-xs text-zinc-600">
              {siteConfig.academicAchievement.statusNote[locale]}
            </p>
          </section>

          {/* 4. Technical Skills */}
          <section className="cv-avoid-break space-y-2.5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              {copy.cv.skillsHeading}
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {techCategories.slice(0, 1).map((cat) => (
                <div key={cat.id} className="space-y-1.5">
                  <h3 className="text-xs font-bold text-zinc-900">{cat.title[locale]}</h3>
                  <ul className="space-y-1 text-xs text-zinc-700">
                    {cat.items
                      .filter((i) => i.published)
                      .map((skill) => (
                        <li key={skill.id} className="flex items-baseline justify-between gap-3">
                          <span className="font-medium text-zinc-900">{skill.name[locale]}</span>
                          <span className="text-[11px] text-zinc-500 whitespace-nowrap shrink-0">
                            {copy.skills.levels[skill.level]}
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
              <div className="space-y-4">
                {techCategories.slice(1).map((cat) => (
                  <div key={cat.id} className="space-y-1.5">
                    <h3 className="text-xs font-bold text-zinc-900">{cat.title[locale]}</h3>
                    <ul className="space-y-1 text-xs text-zinc-700">
                      {cat.items
                        .filter((i) => i.published)
                        .map((skill) => (
                          <li key={skill.id} className="flex items-baseline justify-between gap-3">
                            <span className="font-medium text-zinc-900">{skill.name[locale]}</span>
                            <span className="text-[11px] text-zinc-500 whitespace-nowrap shrink-0">
                              {copy.skills.levels[skill.level]}
                            </span>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Networking Knowledge */}
          <section className="cv-avoid-break space-y-1.5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              {copy.cv.networkingHeading}
            </h2>
            <p className="text-xs text-zinc-600">
              {copy.networking.disclaimerBody}
            </p>
            <p className="text-xs text-zinc-800 leading-relaxed">
              {publishedNetworking
                .map((topic) => `${topic.name[locale]} (${copy.skills.levels[topic.level]})`)
                .join(' · ')}
            </p>
          </section>

          {/* 6. Selected Projects */}
          <section className="cv-avoid-break space-y-2.5">
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
              {copy.cv.projectsHeading}
            </h2>
            <div className="space-y-2.5">
              {projects.map((project) => (
                <div key={project.slug} className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-zinc-950">
                      {project.title[locale]}
                    </h3>
                    <span className="text-[11px] text-zinc-600">
                      {copy.projects.categories[project.category]} · {copy.projects.statuses[project.status]}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    {project.summary[locale]}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-600">
                    {project.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Development Tools & 8. Contact */}
          <div className="cv-avoid-break grid grid-cols-1 gap-4 sm:grid-cols-2 pt-1">
            {toolsCategory && (
              <section className="space-y-1.5">
                <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
                  {copy.cv.toolsHeading}
                </h2>
                <p className="text-xs text-zinc-700 leading-relaxed">
                  {toolsCategory.items
                    .filter((i) => i.published)
                    .map((i) => `${i.name[locale]} (${copy.skills.levels[i.level]})`)
                    .join(' · ')}
                </p>
              </section>
            )}

            <section className="space-y-1.5">
              <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
                {copy.cv.contactHeading}
              </h2>
              <ul className="space-y-0.5 text-xs text-zinc-700">
                <li>
                  {copy.contact.emailLabel}: <span className="font-mono">{siteConfig.contact.email}</span>
                </li>
                <li>
                  {copy.contact.githubLabel}:{' '}
                  {siteConfig.contact.githubUrl ?? siteConfig.contact.githubHandlePlaceholder[locale]}
                </li>
                <li>
                  {copy.contact.linkedinLabel}:{' '}
                  {siteConfig.contact.linkedinUrl ?? siteConfig.contact.linkedinPlaceholder[locale]}
                </li>
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
