import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { getCopy } from '../i18n/translations';
import type { Locale, ProjectItem } from '../types/portfolio';
import { withBasePath } from '../utils/routing';

interface ProjectDetailViewProps {
  locale: Locale;
  project: ProjectItem;
  onNavigate: (path: string) => void;
}

export function ProjectDetailView({ locale, project, onNavigate }: ProjectDetailViewProps) {
  const copy = getCopy(locale);
  const base = import.meta.env.BASE_URL || '/';
  const projectsAnchorPath = withBasePath(locale === 'en' ? '/en/#projects' : '/#projects', base);
  const BackIcon = locale === 'fa' ? ArrowRight : ArrowLeft;

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
      <a
        href={projectsAnchorPath}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(projectsAnchorPath);
        }}
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-text)] hover:underline mb-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <BackIcon className="h-4 w-4" aria-hidden="true" />
        <span>{copy.projects.backToProjects}</span>
      </a>

      <header className="border-b-2 border-[var(--border-strong)] pb-8 space-y-4">
        <p className="font-mono text-xs text-[var(--text-muted)]">
          <span className="font-semibold text-[var(--accent-text)]">
            {copy.projects.categories[project.category]}
          </span>
          {' · '}
          <span>{copy.projects.statuses[project.status]}</span>
          {' · '}
          <span>{project.yearOrTerm[locale]}</span>
          {' · '}
          <span>
            {project.collaborative ? copy.projects.collaborativeNote : copy.projects.soloNote}
          </span>
        </p>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] text-balance">
          {project.title[locale]}
        </h1>

        <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          {project.summary[locale]}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{copy.projects.githubLabel}</span>
            </a>
          ) : (
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {copy.projects.repoNotConfigured}
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 py-2 text-xs sm:text-sm font-semibold text-white"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{copy.projects.liveLabel}</span>
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-8 space-y-8">
          <section aria-labelledby="problem-heading" className="space-y-2">
            <h2
              id="problem-heading"
              className="font-display text-lg font-bold text-[var(--text-primary)]"
            >
              {copy.projects.problemTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.problemSolved[locale]}
            </p>
          </section>

          <section aria-labelledby="features-heading" className="space-y-3 border-t border-[var(--border-hairline)] pt-6">
            <h2
              id="features-heading"
              className="font-display text-lg font-bold text-[var(--text-primary)]"
            >
              {copy.projects.featuresTitle}
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[var(--text-secondary)]">
              {project.features[locale].map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 bg-[var(--accent)] shrink-0" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="contribution-heading" className="space-y-2 border-t border-[var(--border-hairline)] pt-6">
            <h2
              id="contribution-heading"
              className="font-display text-lg font-bold text-[var(--text-primary)]"
            >
              {copy.projects.contributionTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.contribution[locale]}
            </p>
          </section>
        </div>

        <aside className="md:col-span-4">
          <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {copy.projects.stackTitle}
            </h2>
            <ul className="divide-y divide-[var(--border-hairline)] font-mono text-xs text-[var(--text-primary)]">
              {project.stack.map((tech) => (
                <li key={tech} className="py-2 first:pt-0 last:pb-0">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}
