import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { timelineEntries } from '../data/timeline';
import { useRevealRef } from '../hooks/useScrollExperience';
import { getCopy } from '../i18n/translations';
import type { Locale } from '../types/portfolio';

interface TimelineSectionProps {
  locale: Locale;
}

export function TimelineSection({ locale }: TimelineSectionProps) {
  const copy = getCopy(locale);
  const [activeId, setActiveId] = useState<string>(timelineEntries[1].id);
  const { ref, visible } = useRevealRef<HTMLElement>();

  return (
    <section
      ref={ref}
      id="timeline"
      data-visible={visible}
      aria-labelledby="timeline-heading"
      className="reveal-section border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-12 grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
              {copy.timeline.sectionIndex}
            </span>
            <h2
              id="timeline-heading"
              className="mt-1 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance"
            >
              {copy.timeline.title}
            </h2>
          </div>
          <p className="lg:col-span-8 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl">
            {copy.timeline.subtitle}
          </p>
        </div>

        {/* Chronological Architectural Ledger (Full-width rows, zero card grid) */}
        <ol className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
          {timelineEntries.map((entry) => {
            const isExpanded = activeId === entry.id;
            return (
              <li
                key={entry.id}
                className={`transition-colors ${
                  isExpanded ? 'bg-[var(--bg-surface)]/80' : 'hover:bg-[var(--bg-surface)]/45'
                }`}
              >
                <div className="grid grid-cols-1 gap-6 py-7 px-2 sm:px-4 lg:grid-cols-12 lg:items-start">
                  {/* Column 1: Index & Status */}
                  <div className="lg:col-span-3 flex items-center justify-between lg:block space-y-1">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-2 w-2 transition-colors ${
                          isExpanded ? 'bg-[var(--accent)]' : 'bg-[var(--border-hairline)]'
                        }`}
                      />
                      <span className="font-mono text-xl font-bold text-[var(--text-primary)] tabular-nums">
                        {entry.order}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-[var(--accent-text)]">
                      {entry.statusLabel[locale]}
                    </p>
                  </div>

                  {/* Column 2: Title, Institution & Field */}
                  <div className="lg:col-span-4 space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {entry.title[locale]}
                    </h3>

                    <div className="text-sm font-semibold text-[var(--text-secondary)]">
                      {entry.externalUrl ? (
                        <a
                          href={entry.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[var(--accent-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                          <span>{entry.institution[locale]}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span>{entry.institution[locale]}</span>
                      )}
                    </div>

                    <p className="text-xs text-[var(--text-muted)]">
                      {entry.unitOrField[locale]}
                    </p>
                  </div>

                  {/* Column 3: Narrative, Expandable Highlights & Toggle */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {entry.description[locale]}
                      </p>

                      <button
                        type="button"
                        onClick={() => setActiveId(isExpanded ? '' : entry.id)}
                        aria-expanded={isExpanded}
                        aria-label={`${entry.title[locale]} — ${isExpanded ? copy.skills.collapse : copy.skills.expandAll}`}
                        className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[var(--border-hairline)] pt-4 space-y-3">
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                          {entry.highlights[locale].map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 bg-[var(--accent)] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        {entry.externalUrl && entry.externalUrlLabel && (
                          <div className="pt-1">
                            <a
                              href={entry.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-text)] hover:underline"
                            >
                              <span>{entry.externalUrlLabel[locale]}</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
