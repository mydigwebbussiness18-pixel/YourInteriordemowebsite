import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X, Calendar } from 'lucide-react';
import {
  GalleryCategory,
  STUDIO_GALLERY_CATEGORIES,
  STUDIO_GALLERY_ITEMS,
  StudioGalleryItem,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface StudioGallerySectionProps {
  onBookConsultation: (contextNote: string) => void;
}

export const StudioGallerySection = memo(function StudioGallerySection({
  onBookConsultation,
}: StudioGallerySectionProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>('All Works');
  const [lightboxItem, setLightboxItem] = useState<StudioGalleryItem | null>(
    null
  );

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All Works'
        ? STUDIO_GALLERY_ITEMS
        : STUDIO_GALLERY_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const currentIdx = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const showPrev = useCallback(() => {
    setLightboxItem((curr) => {
      if (!curr || filteredItems.length === 0) return null;
      const idx = filteredItems.findIndex((x) => x.id === curr.id);
      return filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length];
    });
  }, [filteredItems]);

  const showNext = useCallback(() => {
    setLightboxItem((curr) => {
      if (!curr || filteredItems.length === 0) return null;
      const idx = filteredItems.findIndex((x) => x.id === curr.id);
      return filteredItems[(idx + 1) % filteredItems.length];
    });
  }, [filteredItems]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem, showPrev, showNext]);

  const lightboxCopy = lightboxItem ? t.data.gallery[lightboxItem.id] : undefined;
  const lightboxTitle = lightboxCopy?.title || lightboxItem?.title || '';
  const lightboxSubtitle =
    lightboxCopy?.subtitle || lightboxItem?.subtitle || '';
  const lightboxCategoryLabel = lightboxItem
    ? t.gallerySection.categories[lightboxItem.category] || lightboxItem.category
    : '';

  return (
    <section
      id="studio-gallery"
      className="py-20 lg:py-28 bg-[#FCF9F4] border-t border-[#1E201E]/10 cv-auto-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
              {t.gallerySection.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance leading-[1.14]">
              {t.gallerySection.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A4D48] max-w-md leading-relaxed">
            {t.gallerySection.description}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#1E201E]/10"
          role="tablist"
          aria-label={t.gallerySection.eyebrow}
        >
          {STUDIO_GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 sm:px-4 py-2 text-xs font-medium max-w-full sm:whitespace-nowrap text-center transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#162A22] text-[#F7F4EE] border-[#162A22]'
                    : 'bg-[#F7F4EE] text-[#4A4D48] border-[#1E201E]/15 hover:border-[#162A22] hover:text-[#1E201E]'
                }`}
              >
                {t.gallerySection.categories[category] || category}
              </button>
            );
          })}
        </div>

        {/* Editorial Curated Gallery Grid (Responsive Thumbnails Only) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredItems.map((item) => {
            const isWide = Boolean(item.featured && activeCategory === 'All Works');
            const sizes = isWide
              ? '(max-width: 640px) 92vw, (max-width: 1024px) 94vw, 62vw'
              : '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw';
            const loc = t.data.gallery[item.id];
            const itemTitle = loc?.title || item.title;
            const itemSubtitle = loc?.subtitle || item.subtitle;
            const categoryLabel =
              t.gallerySection.categories[item.category] || item.category;

            return (
              <article
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className={`group min-w-0 cursor-pointer bg-[#F7F4EE] border border-[#1E201E]/10 flex flex-col justify-between transition-all duration-300 hover:border-[#C4A46D] hover:shadow-md ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#EFEAE0] ${
                    isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <OptimizedImage
                    src={item.image}
                    alt={itemTitle}
                    sizes={sizes}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      item.cropClass || ''
                    }`}
                  />

                  <div className="absolute inset-0 bg-[#0F1D17]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                    <span className="inline-flex items-center gap-1.5 bg-[#0F1D17]/90 text-[#F7F4EE] border border-[#F7F4EE]/25 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase">
                      <Expand className="w-3 h-3 text-[#D6BA8A]" />
                      <span>{t.gallerySection.inspect}</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#5C7060] mb-1.5">
                    {categoryLabel}
                  </p>
                  <h3 className="font-serif text-2xl text-[#1E201E] mb-1.5">
                    {itemTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A4D48] leading-relaxed">
                    {itemSubtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Editorial Lightbox (Loads full-res image strictly when opened) */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1D17]/95 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxTitle}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between text-[#F7F4EE] pb-4 border-b border-[#F7F4EE]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#D6BA8A]">
                {lightboxCategoryLabel}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl">
                {lightboxTitle}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label={t.gallerySection.closeViewer}
              className="w-10 h-10 border border-[#F7F4EE]/25 flex items-center justify-center text-[#F7F4EE] hover:bg-[#1F3B30] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="max-w-6xl w-full mx-auto flex-1 flex items-center justify-center py-4 sm:py-6 relative min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label={t.gallerySection.prevPhoto}
              className="hidden sm:flex w-11 h-11 border border-[#F7F4EE]/25 bg-[#0F1D17]/80 items-center justify-center text-[#F7F4EE] hover:border-[#C4A46D] transition-colors cursor-pointer mr-4 shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="relative max-h-[68vh] w-full flex items-center justify-center overflow-hidden bg-[#13221C] border border-[#F7F4EE]/15">
              <OptimizedImage
                src={lightboxItem.image}
                alt={lightboxTitle}
                useFullRes
                sizes="90vw"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label={t.gallerySection.nextPhoto}
              className="hidden sm:flex w-11 h-11 border border-[#F7F4EE]/25 bg-[#0F1D17]/80 items-center justify-center text-[#F7F4EE] hover:border-[#C4A46D] transition-colors cursor-pointer ml-4 shrink-0"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="max-w-6xl w-full mx-auto pt-4 border-t border-[#F7F4EE]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#F7F4EE]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-sm text-[#D6D2C9]">{lightboxSubtitle}</p>
              <p className="text-xs font-mono text-[#B8C4B8] mt-1 tabular-nums">
                {currentIdx + 1} / {filteredItems.length}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex sm:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={t.gallerySection.prevPhoto}
                  className="p-2.5 border border-[#F7F4EE]/25 text-[#F7F4EE]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label={t.gallerySection.nextPhoto}
                  className="p-2.5 border border-[#F7F4EE]/25 text-[#F7F4EE]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const noteTitle = lightboxTitle;
                  setLightboxItem(null);
                  onBookConsultation(`${t.gallerySection.enquiryPrefix} ${noteTitle}`);
                }}
                className="px-4 sm:px-5 py-2.5 bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer max-w-full sm:whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.gallerySection.requestSimilar}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
