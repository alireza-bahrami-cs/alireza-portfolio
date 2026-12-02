import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { projects } from '../data/projects';
import { useRevealRef } from '../hooks/useScrollExperience';
import { getCopy } from '../i18n/translations';
import type { Locale, ProjectCategory, ProjectItem } from '../types/portfolio';
import { filterProjects, withBasePath } from '../utils/routing';

interface ProjectsSectionProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

const CATEGORIES: Array<ProjectCategory | 'All'> = [
  'All',
  'Frontend',
  'Backend',
  'Full-Stack',
  'Networking',
  'Database',
  'Other',
];

function ProjectSchematic({ project }: { project: ProjectItem }) {
  if (project.category === 'Networking') {
    return (
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 font-mono text-[11px] text-[var(--text-secondary)] space-y-2">
        <div className="flex items-center justify-between text-[var(--text-muted)]">
          <span>CIDR /26 SUBNET MAP</span>
          <span className="text-[var(--accent-text)]">62 HOSTS</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {['.0 NET', '.1 GW', '.2–.62', '.63 BC'].map((slot, i) => (
            <div
              key={slot}
              className={`border px-2 py-1.5 text-center ${
                i === 0 || i === 3
                  ? 'border-[var(--border-hairline)] text-[var(--text-muted)]'
                  : 'border-[var(--border-strong)] text-[var(--text-primary)]'
              }`}
            >
              {slot}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.category === 'Backend') {
    return (
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 font-mono text-[11px] text-[var(--text-secondary)] space-y-1.5">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-1.5">
          <span className="text-[var(--accent-text)] font-semibold">GET /api/tasks</span>
          <span>200 OK</span>
        </div>
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-1.5">
          <span className="text-[var(--accent-text)] font-semibold">POST /api/tasks</span>
          <span>201 CREATED</span>
        </div>
        <div className="flex items-center justify-between text-[var(--text-muted)]">
          <span>SQLite CRUD Layer</span>
          <span>JSON</span>
        </div>
      </div>
    );
  }

  if (project.category === 'Database') {
    return (
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 font-mono text-[11px] text-[var(--text-secondary)]">
        <div className="grid grid-cols-3 gap-2 items-center text-center">
          <div className="border border-[var(--border-strong)] p-2">BOOKS</div>
          <div className="text-[var(--accent-text)]">1 ── N</div>
          <div className="border border-[var(--border-strong)] p-2">LOANS</div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 font-mono text-[11px] text-[var(--text-secondary)] space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[var(--text-primary)]">RTL / LTR STATIC ENGINE</span>
        <span className="text-[var(--accent-text)]">A4 PRINT</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        <div className="border border-[var(--border-hairline)] px-2 py-1 text-center">fa-IR</div>
        <div className="border border-[var(--border-hairline)] px-2 py-1 text-center">en</div>
        <div className="border border-[var(--border-strong)] px-2 py-1 text-center">JSON-LD</div>
      </div>
    </div>
  );
}

export function ProjectsSection({ locale, onNavigate }: ProjectsSectionProps) {
  const copy = getCopy(locale);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewSlug, setPreviewSlug] = useState<string>(projects[0]?.slug ?? '');
  const { ref, visible } = useRevealRef<HTMLElement>();
  const base = import.meta.env.BASE_URL || '/';

  const filtered = useMemo(
    () => filterProjects(projects, selectedCategory, searchQuery, locale),
    [selectedCategory, searchQuery, locale],
  );

  const activePreview =
    filtered.find((p) => p.slug === previewSlug) ?? filtered[0] ?? null;

  const getProjectPath = (slug: string) =>
    withBasePath(locale === 'en' ? `/en/projects/${slug}/` : `/projects/${slug}/`, base);

  return (
    <section
      ref={ref}
      id="projects"
      data-visible={visible}
      aria-labelledby="projects-heading"
      className="reveal-section border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-10 flex flex-col gap-6 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
              {copy.projects.sectionIndex}
            </span>
            <h2
              id="projects-heading"
              className="mt-1 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance"
            >
              {copy.projects.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)]">
              {copy.projects.subtitle}
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              {locale === 'fa' ? 'جستجو در پروژه‌ها' : 'Search projects'}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={locale === 'fa' ? 'جستجو بر اساس نام یا فناوری...' : 'Search by title or stack...'}
                className="h-10 w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] ps-9 pe-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label={locale === 'fa' ? 'فیلتر دسته‌بندی پروژه‌ها' : 'Project category filters'}
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const label =
                category === 'All'
                  ? copy.projects.allFilter
                  : copy.projects.categories[category];
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    active
                      ? 'bg-[var(--bg-inverted)] text-[var(--text-inverted)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-[var(--text-muted)] tabular-nums" aria-live="polite">
            {copy.projects.countLabel(filtered.length, projects.length)}
          </p>
        </div>

        {/* Interactive Project Index + Live Preview Stage */}
        {filtered.length === 0 ? (
          <div className="border border-dashed border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-12 text-center">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {copy.projects.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md mx-auto text-sm text-[var(--text-muted)]">
              {copy.projects.emptyDescription}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Editorial Project Index Rows */}
            <div className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {filtered.map((project, idx) => {
                const projectPath = getProjectPath(project.slug);
                const isActive = activePreview?.slug === project.slug;
                return (
                  <article
                    key={project.slug}
                    onMouseEnter={() => setPreviewSlug(project.slug)}
                    onFocus={() => setPreviewSlug(project.slug)}
                    className={`group py-6 px-2 sm:px-4 transition-colors ${
                      isActive ? 'bg-[var(--bg-canvas)]' : 'hover:bg-[var(--bg-canvas)]/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2.5 min-w-0">
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          <span className={isActive ? 'text-[var(--accent-text)] font-bold' : ''}>
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          {' · '}
                          <span className="text-[var(--accent-text)] font-semibold">
                            {copy.projects.categories[project.category]}
                          </span>
                          {' · '}
                          <span>{copy.projects.statuses[project.status]}</span>
                          {' · '}
                          <span>{project.yearOrTerm[locale]}</span>
                        </p>

                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                          <a
                            href={projectPath}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(projectPath);
                            }}
                            className="hover:text-[var(--accent-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                          >
                            {project.title[locale]}
                          </a>
                        </h3>

                        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                          {project.summary[locale]}
                        </p>

                        <p className="font-mono text-xs text-[var(--text-secondary)]">
                          {project.stack.join(' · ')}
                        </p>
                      </div>

                      <a
                        href={projectPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(projectPath);
                        }}
                        aria-label={`${copy.projects.viewDetails}: ${project.title[locale]}`}
                        className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors shrink-0"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive Sticky Preview Stage (Desktop) */}
            {activePreview && (
              <aside
                aria-label={locale === 'fa' ? 'پیش‌نمایش تعاملی پروژه' : 'Interactive project preview'}
                className="hidden lg:block lg:col-span-5"
              >
                <div className="sticky top-24 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                      {copy.projects.categories[activePreview.category]}
                      {' · '}
                      {copy.projects.statuses[activePreview.status]}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {activePreview.collaborative
                        ? copy.projects.collaborativeNote
                        : copy.projects.soloNote}
                    </span>
                  </div>

                  <ProjectSchematic project={activePreview} />

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {activePreview.title[locale]}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {copy.projects.problemTitle}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {activePreview.problemSolved[locale]}
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-[var(--border-hairline)] pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {copy.projects.featuresTitle}
                    </p>
                    <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                      {activePreview.features[locale].map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 bg-[var(--accent)] shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <a
                      href={getProjectPath(activePreview.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(getProjectPath(activePreview.slug));
                      }}
                      className="inline-flex w-full min-h-11 items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                    >
                      <span>{copy.projects.viewDetails}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
