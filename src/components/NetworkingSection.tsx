import { useState } from 'react';
import { Network, ShieldAlert } from 'lucide-react';
import { networkingTopics } from '../data/skills';
import { useRevealRef } from '../hooks/useScrollExperience';
import { getCopy } from '../i18n/translations';
import type { Locale } from '../types/portfolio';
import { SkillLevelIndicator } from './SkillLevelIndicator';

interface NetworkingSectionProps {
  locale: Locale;
}

export function NetworkingSection({ locale }: NetworkingSectionProps) {
  const copy = getCopy(locale);
  const publishedTopics = networkingTopics.filter((topic) => topic.published);
  const [selectedId, setSelectedId] = useState<string>(publishedTopics[0]?.id ?? '');
  const { ref, visible } = useRevealRef<HTMLElement>();

  const activeTopic =
    publishedTopics.find((topic) => topic.id === selectedId) ?? publishedTopics[0];

  return (
    <section
      ref={ref}
      id="networking"
      data-visible={visible}
      aria-labelledby="networking-heading"
      className="reveal-section border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-10 grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
              {copy.networking.sectionIndex}
            </span>
            <h2
              id="networking-heading"
              className="mt-1 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance"
            >
              {copy.networking.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)]">
              {copy.networking.subtitle}
            </p>
          </div>

          {/* Certification Clarity Note */}
          <div
            role="note"
            className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 flex items-start gap-3"
          >
            <ShieldAlert
              className="mt-0.5 h-5 w-5 text-[var(--accent-text)] shrink-0"
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              <strong className="font-semibold text-[var(--text-primary)]">
                {copy.networking.disclaimerTitle}
              </strong>{' '}
              {copy.networking.disclaimerBody}
            </div>
          </div>
        </div>

        <p className="mb-5 font-mono text-xs text-[var(--text-muted)]">
          {copy.networking.selectTopicHint}
        </p>

        {/* Architectural Matrix + Inverted Specification Sheet */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Topic Index */}
          <div className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {publishedTopics.map((topic, idx) => {
              const isSelected = activeTopic?.id === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-3 py-3.5 text-start transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isSelected
                      ? 'bg-[var(--bg-surface)]'
                      : 'hover:bg-[var(--bg-surface)]/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected
                          ? 'font-bold text-[var(--accent-text)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {topic.name[locale]}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] hidden sm:inline whitespace-nowrap">
                      {topic.track}
                    </span>
                  </div>

                  <SkillLevelIndicator level={topic.level} locale={locale} />
                </button>
              );
            })}
          </div>

          {/* High-Contrast Specification Sheet */}
          {activeTopic && (
            <div className="lg:col-span-5">
              <div className="sticky top-24 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-7 space-y-6">
                <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                      {activeTopic.track}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {activeTopic.name[locale]}
                    </h3>
                  </div>
                  <Network className="h-5 w-5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                </div>

                <SkillLevelIndicator level={activeTopic.level} locale={locale} />

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {activeTopic.summary[locale]}
                </p>

                <div className="space-y-3 border-t border-[var(--border-hairline)] pt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {copy.networking.keyConcepts}
                  </h4>
                  <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                    {activeTopic.concepts[locale].map((concept) => (
                      <li key={concept} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 bg-[var(--accent)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
