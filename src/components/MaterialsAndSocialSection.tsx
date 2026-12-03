import { memo, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram, Star, ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studioConfig';
import { MATERIALS_SHOWCASE, SAMPLE_TESTIMONIALS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getMaterialSwatchDataUrl } from '../utils/materialTextureGenerator';
import { OptimizedImage } from './OptimizedImage';

export const MaterialsAndSocialSection = memo(function MaterialsAndSocialSection() {
  const { t } = useLanguage();
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [igNotice, setIgNotice] = useState(false);

  const materialTextures = useMemo(() => {
    const map: Record<string, string> = {};
    MATERIALS_SHOWCASE.forEach((m) => {
      map[m.id] = getMaterialSwatchDataUrl(m.swatchKey);
    });
    return map;
  }, []);

  const currentTestimonial = SAMPLE_TESTIMONIALS[testimonialIdx];
  const locTestimonial = t.data.testimonials[currentTestimonial.id];

  const handleInstagramClick = () => {
    if (STUDIO_CONFIG.socialLinks.instagramUrl) {
      window.open(
        STUDIO_CONFIG.socialLinks.instagramUrl,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      setIgNotice(true);
    }
  };

  const galleryFrames = useMemo(
    () => [
      {
        src: STUDIO_CONFIG.studioPhotos.acousticHomeTheater,
        galleryId: 'gal-home-theater',
        fallbackLabel: 'Acoustic Home Cinema Lounge',
      },
      {
        src: STUDIO_CONFIG.studioPhotos.sunriseMuralBedroom,
        galleryId: 'gal-sunrise-bedroom',
        fallbackLabel: 'Fluted Headboard & Sunrise Mural',
      },
      {
        src: STUDIO_CONFIG.studioPhotos.goldenDamaskLiving,
        galleryId: 'gal-damask-living',
        fallbackLabel: 'Backlit Wood & Damask Drawing Hall',
      },
      {
        src: STUDIO_CONFIG.studioPhotos.omLotusMandalaWall,
        galleryId: 'gal-om-lotus',
        fallbackLabel: '3D Sculpted Om & Lotus Console',
      },
      {
        src: STUDIO_CONFIG.studioPhotos.curvedSheerDrapery,
        galleryId: 'gal-sheer-wave-curtains',
        fallbackLabel: 'Curved Sheer Architectural Drapery',
      },
      {
        src: STUDIO_CONFIG.studioPhotos.terracottaIvoryBed,
        galleryId: 'gal-terracotta-bed',
        fallbackLabel: 'Sienna Winged Bed & Fluted Walnut',
      },
    ],
    []
  );

  return (
    <>
      {/* 11. MATERIALS & FINISHES SHOWCASE */}
      <section
        id="materials"
        className="py-20 lg:py-28 bg-[#EFEAE0] border-t border-[#1E201E]/10 cv-auto-section"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-6 min-w-0">
              <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
                {t.materialsSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance mb-4 leading-[1.14]">
                {t.materialsSection.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#4A4D48] leading-relaxed">
                {t.materialsSection.description}
              </p>
            </div>

            <div className="lg:col-span-6 min-w-0 overflow-hidden border border-[#1E201E]/12 bg-[#F7F4EE] aspect-[16/10] animate-float-delayed">
              <OptimizedImage
                src={STUDIO_CONFIG.images.materialsBoard}
                alt={t.materialsSection.heading}
                sizes="(max-width: 1024px) 94vw, 48vw"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {MATERIALS_SHOWCASE.map((mat) => {
              const loc = t.data.materials[mat.id];
              const name = loc?.name || mat.name;
              const originNote = loc?.originNote || mat.originNote;
              const description = loc?.description || mat.description;
              return (
                <article
                  key={mat.id}
                  className="min-w-0 bg-[#F7F4EE] border border-[#1E201E]/12 overflow-hidden group"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#1E201E]">
                    <img
                      src={materialTextures[mat.id]}
                      alt={name}
                      width={640}
                      height={480}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] tracking-[0.12em] uppercase text-[#5C7060] mb-1">
                      {originNote}
                    </p>
                    <h3 className="font-serif text-2xl text-[#1E201E] mb-2">
                      {name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A4D48] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. CLIENT TESTIMONIALS CAROUSEL (SAMPLE DEMONSTRATION) */}
      <section className="py-20 lg:py-28 bg-[#F7F4EE] border-t border-[#1E201E]/10 cv-auto-section">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-2">
                {t.materialsSection.testimonialsEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1E201E]">
                {t.materialsSection.testimonialsHeading}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (i) => (i - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
                  )
                }
                className="w-10 h-10 border border-[#1E201E]/20 flex items-center justify-center text-[#1E201E] hover:bg-[#162A22] hover:text-[#F7F4EE] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIdx((i) => (i + 1) % SAMPLE_TESTIMONIALS.length)
                }
                className="w-10 h-10 border border-[#1E201E]/20 flex items-center justify-center text-[#1E201E] hover:bg-[#162A22] hover:text-[#F7F4EE] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-[#FCF9F4] border border-[#1E201E]/12 p-8 sm:p-12">
            <div className="flex items-center gap-1 mb-6" aria-label={`Rated ${currentTestimonial.rating} out of 5`}>
              {Array.from({ length: currentTestimonial.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4 fill-[#C4A46D] text-[#C4A46D]"
                />
              ))}
              <span className="ml-3 text-xs text-[#5C7060]">
                {t.materialsSection.sampleReviewBadge}
              </span>
            </div>

            <blockquote className="font-serif text-2xl sm:text-3xl text-[#1E201E] leading-snug mb-8">
              “{locTestimonial?.feedback || currentTestimonial.feedback}”
            </blockquote>

            <div className="pt-6 border-t border-[#1E201E]/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#1E201E]">
                  {currentTestimonial.clientName}
                </p>
                <p className="text-xs text-[#4A4D48]">
                  {locTestimonial?.projectType || currentTestimonial.projectType} ·{' '}
                  {locTestimonial?.location || currentTestimonial.location}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {SAMPLE_TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`${idx + 1}`}
                    onClick={() => setTestimonialIdx(idx)}
                    className={`h-1.5 transition-all cursor-pointer ${
                      idx === testimonialIdx
                        ? 'w-7 bg-[#162A22]'
                        : 'w-3 bg-[#1E201E]/20 hover:bg-[#1E201E]/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. INSTAGRAM & SOCIAL GALLERY */}
      <section className="py-20 lg:py-24 bg-[#FCF9F4] border-t border-[#1E201E]/10 cv-auto-section">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-2">
                {t.materialsSection.igEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1E201E]">
                {t.materialsSection.igHeading}
              </h2>
            </div>

            <button
              type="button"
              onClick={handleInstagramClick}
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#162A22] hover:bg-[#1F3B30] text-[#F7F4EE] text-xs font-semibold tracking-[0.12em] uppercase max-w-full sm:whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Instagram className="w-4 h-4 text-[#D6BA8A]" />
              <span>{t.materialsSection.followInstagram}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D6BA8A]" />
            </button>
          </div>

          {igNotice && !STUDIO_CONFIG.socialLinks.instagramUrl && (
            <div className="mb-6 bg-[#EFEAE0] border border-[#1E201E]/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#1E201E]">
              <span>{t.materialsSection.igConfigNotice}</span>
              <a
                href={buildWhatsAppUrl('Hello SHAN INTERIOR, could you share your official Instagram profile link?')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#162A22] underline whitespace-nowrap"
              >
                {t.materialsSection.igRequestHandle}
              </a>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {galleryFrames.map((frame, i) => {
              const label =
                t.data.gallery[frame.galleryId]?.title || frame.fallbackLabel;
              return (
                <div
                  key={`${frame.galleryId}-${i}`}
                  className="group relative aspect-[3/4] overflow-hidden bg-[#EFEAE0] border border-[#1E201E]/10"
                >
                  <OptimizedImage
                    src={frame.src}
                    alt={label}
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 16vw"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D17]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <p className="text-[11px] text-[#F7F4EE] leading-snug">
                      {label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
});
