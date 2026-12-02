import { useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useRevealRef } from '../hooks/useScrollExperience';
import { getCopy } from '../i18n/translations';
import type { Locale } from '../types/portfolio';
import { withBasePath } from '../utils/routing';

interface ContactSectionProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

export function ContactSection({ locale, onNavigate }: ContactSectionProps) {
  const copy = getCopy(locale);
  const [copied, setCopied] = useState(false);
  const { ref, visible } = useRevealRef<HTMLElement>();
  const base = import.meta.env.BASE_URL || '/';
  const cvPath = withBasePath(locale === 'en' ? '/cv/en/' : '/cv/fa/', base);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      data-visible={visible}
      aria-labelledby="contact-heading"
      className="reveal-section bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-12 grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
              {copy.contact.sectionIndex}
            </span>
            <h2
              id="contact-heading"
              className="mt-1 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance"
            >
              {copy.contact.title}
            </h2>
          </div>
          <p className="lg:col-span-7 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl">
            {copy.contact.subtitle}
          </p>
        </div>

        {/* Supported Services as a Numbered Architectural Ledger (Zero floating cards) */}
        <div className="mb-16">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
            {copy.contact.servicesHeading}
          </h3>
          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {siteConfig.services.map((service, index) => (
              <div
                key={service.id}
                className="grid grid-cols-1 gap-3 py-5 lg:grid-cols-12 lg:items-baseline"
              >
                <div className="lg:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-[var(--accent-text)] tabular-nums">
                    {`0${index + 1}`}
                  </span>
                  <h4 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {service.title[locale]}
                  </h4>
                </div>
                <p className="lg:col-span-5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {service.description[locale]}
                </p>
                <p className="lg:col-span-3 font-mono text-[11px] text-[var(--text-muted)] lg:text-end">
                  {service.supportedBy[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Contact & Lead Generation Asymmetric Band */}
        <div className="grid grid-cols-1 gap-8 border border-[var(--border-strong)] bg-[var(--bg-canvas)] lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-e border-[var(--border-hairline)]">
            <div className="space-y-4">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] text-balance">
                {copy.contact.ctaHeading}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                {copy.contact.ctaDescription}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                    locale === 'fa'
                      ? 'درخواست همکاری یا طراحی وب‌سایت — علیرضا بهرامی'
                      : 'Project / Collaboration Inquiry — Alireza Bahrami',
                  )}`}
                  className="inline-flex min-h-11 items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.contact.ctaButtons.startProject}</span>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                    locale === 'fa'
                      ? 'فرصت کارآموزی یا Junior Developer'
                      : 'Junior Developer / Internship Opportunity',
                  )}`}
                  className="inline-flex min-h-11 items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors whitespace-nowrap"
                >
                  <span>{copy.contact.ctaButtons.hireMe}</span>
                </a>

                <a
                  href={cvPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(cvPath);
                  }}
                  className="inline-flex min-h-11 items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors whitespace-nowrap"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.contact.ctaButtons.downloadCv}</span>
                </a>
              </div>

              <p className="text-xs text-[var(--text-muted)]">
                {copy.contact.staticHostingNote}
              </p>
            </div>
          </div>

          {/* Configurable Contact Channels */}
          <div className="lg:col-span-5 p-6 sm:p-8 divide-y divide-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="pb-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {copy.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-text)] break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copy.contact.copyEmail}
                className="inline-flex h-9 items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] shrink-0 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? copy.contact.copiedEmail : copy.contact.copyEmail}</span>
              </button>
            </div>

            <div className="py-4 flex items-start gap-3">
              <Github className="mt-0.5 h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {copy.contact.githubLabel}
                </p>
                {siteConfig.contact.githubUrl ? (
                  <a
                    href={siteConfig.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    {siteConfig.contact.githubUrl}
                  </a>
                ) : (
                  <p className="text-xs text-[var(--text-muted)]">
                    {siteConfig.contact.githubHandlePlaceholder[locale]}
                  </p>
                )}
              </div>
            </div>

            <div className="py-4 flex items-start gap-3">
              <Linkedin className="mt-0.5 h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {copy.contact.linkedinLabel}
                </p>
                {siteConfig.contact.linkedinUrl ? (
                  <a
                    href={siteConfig.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    {siteConfig.contact.linkedinUrl}
                  </a>
                ) : (
                  <p className="text-xs text-[var(--text-muted)]">
                    {siteConfig.contact.linkedinPlaceholder[locale]}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {copy.contact.phoneLabel}
                </p>
                {siteConfig.contact.phoneOrMessaging ? (
                  <p className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {siteConfig.contact.phoneOrMessaging}
                  </p>
                ) : (
                  <p className="text-xs text-[var(--text-muted)]">
                    {siteConfig.contact.phonePlaceholder[locale]}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
