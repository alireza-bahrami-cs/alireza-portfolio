import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Info,
  Upload,
  X,
  ZoomIn,
} from 'lucide-react';
import { certificates } from '../data/certificates';
import { useRevealRef } from '../hooks/useScrollExperience';
import { getCopy } from '../i18n/translations';
import type { CertificateCategory, CertificateItem, Locale } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assets';

interface CertificatesSectionProps {
  locale: Locale;
  highlightedId?: string | null;
  onClearHighlight?: () => void;
}

const FILTER_OPTIONS: Array<CertificateCategory | 'all'> = [
  'all',
  'academic',
  'entrance-exam',
  'training',
  'achievement',
];

export function CertificatesSection({
  locale,
  highlightedId,
  onClearHighlight,
}: CertificatesSectionProps) {
  const copy = getCopy(locale);
  const [filter, setFilter] = useState<CertificateCategory | 'all'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [localPreview, setLocalPreview] = useState<{
    url: string;
    name: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { ref, visible } = useRevealRef<HTMLElement>();

  const filteredItems = useMemo(() => {
    if (filter === 'all') {
      return certificates;
    }
    return certificates.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!highlightedId) {
      return;
    }
    setFilter('all');
    const idx = certificates.findIndex((item) => item.id === highlightedId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
    onClearHighlight?.();
  }, [highlightedId, onClearHighlight]);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    return () => {
      if (localPreview?.url) {
        URL.revokeObjectURL(localPreview.url);
      }
    };
  }, [localPreview]);

  const handleLocalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }
    if (localPreview?.url) {
      URL.revokeObjectURL(localPreview.url);
    }
    const objectUrl = URL.createObjectURL(file);
    setLocalPreview({ url: objectUrl, name: file.name });
  };

  const activeDoc: CertificateItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      ref={ref}
      id="certificates"
      data-visible={visible}
      aria-labelledby="certificates-heading"
      className="reveal-section border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-10 grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
              {copy.certificates.sectionIndex}
            </span>
            <h2
              id="certificates-heading"
              className="mt-1 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance"
            >
              {copy.certificates.title}
            </h2>
          </div>
          <p className="lg:col-span-7 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl">
            {copy.certificates.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label={locale === 'fa' ? 'فیلتر مدارک' : 'Document category filters'}
          className="mb-8 flex flex-wrap items-center gap-1.5"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(option);
                  setLightboxIndex(null);
                }}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? 'bg-[var(--bg-inverted)] text-[var(--text-inverted)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {copy.certificates.filters[option]}
              </button>
            );
          })}
        </div>

        {/* Exhibition Archive Grid */}
        {filteredItems.length === 0 ? (
          <div className="border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center text-sm text-[var(--text-muted)]">
            {locale === 'fa'
              ? 'هنوز مدرکی در این دسته‌بندی ثبت نشده است.'
              : 'No documents added in this category yet.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredItems.map((doc, idx) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${copy.certificates.zoomAction}: ${doc.title[locale]}`}
                    className="group relative block w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <img
                      src={resolveAssetUrl(doc.imageUrl)}
                      alt={doc.alt[locale]}
                      width={800}
                      height={560}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="aspect-[10/7] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 bg-[#0b0c0e]/85 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-xs">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.certificates.zoomAction}</span>
                    </span>
                  </button>

                  <div className="p-6 space-y-2.5">
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      <span
                        className={
                          doc.verificationState === 'verified'
                            ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                            : 'font-semibold text-[var(--accent-text)]'
                        }
                      >
                        {copy.certificates.states[doc.verificationState]}
                      </span>
                      {' · '}
                      <span>{copy.certificates.filters[doc.category]}</span>
                    </p>

                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {doc.title[locale]}
                    </h3>

                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      {doc.issuer[locale]}
                      {' · '}
                      <span className="font-normal text-[var(--text-muted)]">
                        {doc.issueInfo[locale]}
                      </span>
                    </p>

                    <p className="text-sm text-[var(--text-muted)] leading-relaxed pt-1">
                      {doc.description[locale]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[var(--border-hairline)] px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-canvas)]/60">
                  <span className="text-[11px] text-[var(--text-muted)]">
                    <strong className="font-semibold text-[var(--text-secondary)]">
                      {copy.certificates.redactionNotice}
                    </strong>{' '}
                    {doc.redactionNote[locale]}
                  </span>

                  {doc.downloadUrl && (
                    <a
                      href={resolveAssetUrl(doc.downloadUrl)}
                      download
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-text)] hover:underline whitespace-nowrap shrink-0"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.certificates.downloadAction}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Honest Local Browser Preview Strip */}
        <div className="mt-10 border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="font-display text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Info className="h-4 w-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                <span>{copy.certificates.previewTitle}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {copy.certificates.previewDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLocalFileChange}
                className="sr-only"
                id="local-cert-preview-input"
              />
              <label
                htmlFor="local-cert-preview-input"
                className="inline-flex min-h-10 items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer whitespace-nowrap"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.certificates.previewButton}</span>
              </label>

              {localPreview && (
                <button
                  type="button"
                  onClick={() => {
                    if (localPreview.url) {
                      URL.revokeObjectURL(localPreview.url);
                    }
                    setLocalPreview(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = '';
                    }
                  }}
                  className="inline-flex min-h-10 items-center px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {copy.certificates.clearPreview}
                </button>
              )}
            </div>
          </div>

          {localPreview && (
            <div className="mt-5 border-t border-[var(--border-hairline)] pt-5 space-y-3">
              <p className="font-mono text-xs font-medium text-[var(--accent-text)]">
                {copy.certificates.previewActiveBadge}
                {' · '}
                <span className="text-[var(--text-secondary)]">
                  {localPreview.name}
                </span>
              </p>
              <img
                src={localPreview.url}
                alt={localPreview.name}
                className="max-h-96 border border-[var(--border-hairline)] object-contain bg-[var(--bg-canvas)]"
              />
            </div>
          )}
        </div>
      </div>

      {/* Accessible Click-to-Zoom Lightbox */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0c0e]/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4">
              <div>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {copy.certificates.states[activeDoc.verificationState]}
                  {' · '}
                  {activeDoc.issuer[locale]}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]"
                >
                  {activeDoc.title[locale]}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={copy.certificates.lightboxClose}
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-[var(--bg-canvas)] p-4 flex items-center justify-center">
              <img
                src={resolveAssetUrl(activeDoc.imageUrl)}
                alt={activeDoc.alt[locale]}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] px-5 py-4">
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl">
                {activeDoc.description[locale]}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + filteredItems.length) % filteredItems.length,
                    )
                  }
                  aria-label={copy.certificates.lightboxPrev}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % filteredItems.length,
                    )
                  }
                  aria-label={copy.certificates.lightboxNext}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
