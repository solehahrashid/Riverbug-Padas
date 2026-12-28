import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Info, Play, X } from 'lucide-react';
import { PADAS_CONFIG, isConfiguredValue } from '../config/padasConfig';
import { GALLERY_ITEMS, REVIEW_PLACEHOLDERS, type GalleryItem } from '../data/padasData';
import { PlaceholderMedia } from './PlaceholderMedia';

type GalleryFilter = 'all' | 'photo' | 'video';

export function GalleryReviewsSection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [reviewNotice, setReviewNotice] = useState(false);

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.kind === filter);

  const activeItem: GalleryItem | null =
    lightboxIdx !== null && visibleItems[lightboxIdx] ? visibleItems[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, visibleItems.length]);

  const handleFilterChange = (next: GalleryFilter) => {
    setFilter(next);
    setLightboxIdx(null);
  };

  const hasGoogleReviewsUrl = isConfiguredValue(PADAS_CONFIG.googleReviewsUrlPlaceholder);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-t border-[#183B32]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#397B63]">Gallery and Reviews</p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-[#183B32]"
            >
              Media placeholders and verified guest reviews
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#202824]/75 sm:text-base">
              All frames below are labelled placeholders awaiting real Riverbug Padas photography
              and footage. Select any frame to open the lightbox view.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery media"
            className="inline-flex rounded-sm border border-[#183B32]/18 bg-[#F5F1E8] p-1"
          >
            {(['all', 'photo', 'video'] as GalleryFilter[]).map((key) => {
              const label = key === 'all' ? 'All Media' : key === 'photo' ? 'Photos' : 'Videos';
              const active = filter === key;
              return (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleFilterChange(key)}
                  className={`min-h-[40px] rounded-sm px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#183B32] text-[#F5F1E8]'
                      : 'text-[#183B32] hover:bg-white/70'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#183B32]/14 bg-[#F5F1E8] text-left transition-colors hover:border-[#397B63]"
              aria-label={`Open ${item.kind} placeholder: ${item.title}`}
            >
              <div className="relative w-full overflow-hidden">
                <PlaceholderMedia
                  label={`${item.kind === 'video' ? 'Video' : 'Photo'} Placeholder · ${item.title}`}
                  alt={item.alt}
                  kind={item.kind}
                  aspect="aspect-[4/3]"
                  tone={item.kind === 'video' ? 'river' : idx % 2 === 0 ? 'forest' : 'sand'}
                  compact
                />
                {item.kind === 'video' && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#183B32]/85 text-[#D9C7A3]"
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-[#397B63]">
                  {item.kind === 'video' ? 'Video slot' : 'Photo slot'} · Click to expand
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#183B32] group-hover:text-[#397B63]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Reviews Placeholder Subsection */}
        <div className="mt-16 border-t border-[#183B32]/12 pt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#397B63]">Guest Reviews</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#183B32] sm:text-3xl">
                Verified reviews placeholder
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[#202824]/75">
                No fabricated reviews, names, or ratings are shown here. Populate these slots with
                verified Riverbug Padas guest feedback before publishing.
              </p>
            </div>

            {hasGoogleReviewsUrl ? (
              <a
                href={PADAS_CONFIG.googleReviewsUrlPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#183B32] px-5 py-2.5 text-sm font-semibold text-[#183B32] whitespace-nowrap transition-colors hover:bg-[#183B32] hover:text-[#F5F1E8]"
              >
                Read Google Reviews
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setReviewNotice(true)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-dashed border-[#183B32]/45 px-5 py-2.5 text-sm font-semibold text-[#183B32] whitespace-nowrap transition-colors hover:border-[#397B63] hover:text-[#397B63]"
              >
                Google Reviews link placeholder
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {reviewNotice && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 flex items-start justify-between gap-4 rounded-sm border border-[#397B63]/30 bg-[#F5F1E8] px-4 py-3 text-sm text-[#183B32]"
            >
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#397B63]" aria-hidden="true" />
                <p>
                  Add the verified Google Reviews listing URL in{' '}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs">
                    src/config/padasConfig.ts
                  </code>{' '}
                  to activate this link.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewNotice(false)}
                className="shrink-0 text-xs font-semibold text-[#397B63] underline-offset-2 hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_PLACEHOLDERS.map((slot) => (
              <article
                key={slot.id}
                className="flex flex-col justify-between rounded-sm border border-dashed border-[#183B32]/25 bg-[#F5F1E8] p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#397B63]">{slot.slotLabel}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#202824]/78">{slot.prompt}</p>
                </div>
                <p className="mt-6 border-t border-[#183B32]/12 pt-3 text-xs text-[#202824]/55">
                  Reviewer name · Date · Verified rating (placeholder)
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F241E]/92 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-sm bg-[#F5F1E8] p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#397B63]">
                  {activeItem.kind === 'video' ? 'Video placeholder' : 'Photo placeholder'} ·{' '}
                  {lightboxIdx + 1} of {visibleItems.length}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-lg font-bold text-[#183B32] sm:text-xl"
                >
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#183B32]/18 text-[#183B32] transition-colors hover:bg-[#183B32] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden rounded-sm">
              <PlaceholderMedia
                label={`${activeItem.kind === 'video' ? 'Video' : 'Photo'} Placeholder · ${activeItem.title}`}
                alt={activeItem.alt}
                kind={activeItem.kind}
                aspect="aspect-[16/10]"
                tone={activeItem.kind === 'video' ? 'river' : 'forest'}
                sublabel={activeItem.caption}
              />
            </div>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#202824]/80">{activeItem.caption}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-1 rounded-sm border border-[#183B32]/25 px-3.5 py-2 text-sm font-semibold text-[#183B32] hover:bg-[#183B32] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % visibleItems.length)}
                  className="inline-flex min-h-[42px] items-center gap-1 rounded-sm border border-[#183B32]/25 px-3.5 py-2 text-sm font-semibold text-[#183B32] hover:bg-[#183B32] hover:text-white"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
