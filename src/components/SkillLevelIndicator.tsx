import type { Locale, SkillLevel } from '../types/portfolio';
import { getCopy } from '../i18n/translations';

const LEVEL_STEPS: Record<SkillLevel, number> = {
  familiar: 1,
  learning: 2,
  practical: 3,
  demonstrated: 4,
};

interface SkillLevelIndicatorProps {
  level: SkillLevel;
  locale: Locale;
}

export function SkillLevelIndicator({ level, locale }: SkillLevelIndicatorProps) {
  const copy = getCopy(locale);
  const steps = LEVEL_STEPS[level];
  const label = copy.skills.levels[level];

  return (
    <span className="inline-flex items-center gap-2.5 text-xs text-[var(--text-muted)] whitespace-nowrap shrink-0">
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-2 w-2 border transition-colors ${
              step <= steps
                ? 'border-[var(--accent-text)] bg-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-transparent'
            }`}
          />
        ))}
      </span>
      <span className="font-mono text-[11px] font-medium text-[var(--text-secondary)]">
        {label}
      </span>
    </span>
  );
}
