import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { useRevealRef } from '../hooks/useScrollExperience';
import { getCopy } from '../i18n/translations';
import type { Locale } from '../types/portfolio';
import { SkillLevelIndicator } from './SkillLevelIndicator';

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const copy = getCopy(locale);
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [expandedSkillIds, setExpandedSkillIds] = useState<Record<string, boolean>>({
    react: true,
    expressjs: true,
  });
  const { ref, visible } = useRevealRef<HTMLElement>();

  const toggleSkill = (id: string) => {
    setExpandedSkillIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const visibleCategories =
    activeCategoryId === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategoryId);

  return (
    <section
      ref={ref}
      id="skills"
      data-visible={visible}
      aria-labelledby="skills-heading"
      className="reveal-section border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Margin Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div>
                <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
                  {copy.skills.sectionIndex}
                </span>
                <h2
                  id="skills-heading"
                  className="mt-1 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance"
                >
                  {copy.skills.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {copy.skills.subtitle}
                </p>
              </div>

              {/* Interactive Category Switcher */}
              <div
                role="group"
                aria-label={locale === 'fa' ? 'فیلتر دسته مهارت‌ها' : 'Skill category filter'}
                className="flex flex-wrap lg:flex-col gap-1.5 border-t border-[var(--border-hairline)] pt-5"
              >
                <button
                  type="button"
                  aria-pressed={activeCategoryId === 'all'}
                  onClick={() => setActiveCategoryId('all')}
                  className={`flex items-center justify-between px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeCategoryId === 'all'
                      ? 'bg-[var(--bg-inverted)] text-[var(--text-inverted)]'
                      : 'border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span>{locale === 'fa' ? 'همه دسته‌ها' : 'All Categories'}</span>
                  <span className="font-mono text-[11px] opacity-75">04</span>
                </button>

                {skillCategories.map((cat, idx) => {
                  const active = activeCategoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveCategoryId(cat.id)}
                      className={`flex items-center justify-between px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[var(--bg-inverted)] text-[var(--text-inverted)]'
                          : 'border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span>{cat.title[locale]}</span>
                      <span className="font-mono text-[11px] opacity-75 tabular-nums">
                        {`0${idx + 1}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Descriptive Level Legend */}
              <div className="border-t border-[var(--border-hairline)] pt-5 space-y-2">
                <p className="font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                  {locale === 'fa' ? 'مقیاس ارزیابی توصیفی' : 'PROFICIENCY SCALE'}
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                  {(['demonstrated', 'practical', 'learning', 'familiar'] as const).map((lvl) => (
                    <div key={lvl} className="flex items-center justify-between">
                      <SkillLevelIndicator level={lvl} locale={locale} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Unboxed Tabular Skill Matrix */}
          <div className="lg:col-span-8 space-y-12">
            {visibleCategories.map((category) => {
              const visibleItems = category.items.filter((item) => item.published);
              return (
                <div key={category.id} className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b-2 border-[var(--border-strong)] pb-3">
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {category.title[locale]}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      {category.subtitle[locale]}
                    </p>
                  </div>

                  <ul className="divide-y divide-[var(--border-hairline)]">
                    {visibleItems.map((skill) => {
                      const isOpen = Boolean(expandedSkillIds[skill.id]);
                      return (
                        <li key={skill.id} className="py-3.5">
                          <button
                            type="button"
                            onClick={() => toggleSkill(skill.id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 text-start py-1 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                          >
                            <span className="text-sm sm:text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                              {skill.name[locale]}
                            </span>
                            <span className="flex items-center gap-3 shrink-0">
                              <SkillLevelIndicator level={skill.level} locale={locale} />
                              <ChevronDown
                                className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-150 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </span>
                          </button>

                          {isOpen && (
                            <div className="mt-2.5 ps-3 border-s border-[var(--border-hairline)] space-y-1.5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                              <p>{skill.summary[locale]}</p>
                              {skill.evidence && (
                                <p className="font-mono text-xs text-[var(--text-secondary)]">
                                  <span className="text-[var(--accent-text)] font-semibold">
                                    {copy.skills.evidencePrefix}
                                  </span>{' '}
                                  {skill.evidence[locale]}
                                </p>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
