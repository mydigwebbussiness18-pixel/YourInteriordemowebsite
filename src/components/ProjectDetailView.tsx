import { memo, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calendar, MapPin } from 'lucide-react';
import {
  BEFORE_AFTER_ITEMS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { OptimizedImage } from './OptimizedImage';

interface ProjectDetailViewProps {
  project: PortfolioProject;
  onBack: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onBookConsultation: (projectTitle: string) => void;
}

export const ProjectDetailView = memo(function ProjectDetailView({
  project,
  onBack,
  onSelectProject,
  onBookConsultation,
}: ProjectDetailViewProps) {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.slug]);

  const loc = t.data.projects[project.slug];
  const title = loc?.title || project.title;
  const categoryLabel = loc?.categoryLabel || project.categoryLabel;
  const location = loc?.location || project.location;
  const area = loc?.area || project.area;
  const style = loc?.style || project.style;
  const introduction = loc?.introduction || project.introduction;
  const designConcept = loc?.designConcept || project.designConcept;

  const beforeAfterItem =
    BEFORE_AFTER_ITEMS.find((b) => b.id === project.beforeAfterId) ||
    BEFORE_AFTER_ITEMS[0];
  const baTitle =
    t.data.beforeAfter[beforeAfterItem.id]?.title || beforeAfterItem.title;

  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.slug !== project.slug
  ).slice(0, 3);

  return (
    <main className="bg-[#F7F4EE] pt-24 pb-20">
      {/* Top Breadcrumb Bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 border-b border-[#1E201E]/10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#162A22] hover:text-[#6E503D] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.projectDetail.backToPortfolio}</span>
        </button>

        <span className="text-xs text-[#5C7060] tracking-[0.12em] uppercase">
          {categoryLabel}
        </span>
      </div>

      {/* Full-Width Project Cover */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-14">
        <div className="max-w-4xl mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C7060] mb-3">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {location}
            </span>
            <span aria-hidden="true">·</span>
            <span>{area}</span>
            <span aria-hidden="true">·</span>
            <span>{style}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1E201E] tracking-tight text-balance leading-[1.1]">
            {title}
          </h1>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#1E201E]/10 bg-[#EFEAE0]">
          <OptimizedImage
            src={project.coverImage}
            alt={title}
            priority
            useFullRes
            sizes="(max-width: 1280px) 95vw, 1200px"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Introduction, Design Concept & Moodboard */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 border-t border-[#1E201E]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7 min-w-0 space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
                {t.projectDetail.introHeading}
              </p>
              <p className="text-base sm:text-lg text-[#1E201E] leading-relaxed">
                {introduction}
              </p>
            </div>

            <div className="pt-6 border-t border-[#1E201E]/10">
              <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
                {t.projectDetail.conceptHeading}
              </p>
              <p className="text-base text-[#4A4D48] leading-relaxed">
                {designConcept}
              </p>
            </div>
          </div>

          {/* Moodboard Palette */}
          <div className="lg:col-span-5 min-w-0 bg-[#EFEAE0] border border-[#1E201E]/10 p-6 sm:p-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
              {t.projectDetail.moodboardEyebrow}
            </p>
            <h2 className="font-serif text-2xl text-[#1E201E] mb-6">
              {t.projectDetail.moodboardHeading}
            </h2>

            <div className="space-y-4">
              {project.moodboard.map((swatch, idx) => {
                const localizedSwatch = loc?.moodboard[idx];
                return (
                  <div
                    key={swatch.hex + idx}
                    className="flex items-center justify-between gap-4 bg-[#F7F4EE] border border-[#1E201E]/10 p-3.5"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className="w-10 h-10 border border-[#1E201E]/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#1E201E]">
                          {localizedSwatch?.name || swatch.name}
                        </p>
                        <p className="text-xs text-[#4A4D48]">
                          {localizedSwatch?.finish || swatch.finish}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#6E8272]">
                      {swatch.hex}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interior Photographs Gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 border-t border-[#1E201E]/10">
        <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
          {t.projectDetail.galleryEyebrow}
        </p>
        <h2 className="font-serif text-3xl text-[#1E201E] mb-8">
          {t.projectDetail.galleryHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.galleryImages.map((img, i) => {
            const caption = loc?.galleryCaptions[i] || img.caption;
            return (
              <figure
                key={`${img.src}-${i}`}
                className="bg-[#FCF9F4] border border-[#1E201E]/10 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE0]">
                  <OptimizedImage
                    src={img.src}
                    alt={caption}
                    useFullRes
                    sizes="(max-width: 768px) 92vw, 31vw"
                    style={{ objectPosition: img.position || 'center center' }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 text-xs sm:text-sm text-[#4A4D48]">
                  {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* Embedded Before & After Transformation */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 border-t border-[#1E201E]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
              {t.projectDetail.beforeAfterEyebrow}
            </p>
            <h2 className="font-serif text-3xl text-[#1E201E]">
              {baTitle}
            </h2>
          </div>
          <p className="text-xs text-[#4A4D48]">
            {t.projectDetail.dragHint}
          </p>
        </div>

        <BeforeAfterSlider item={beforeAfterItem} aspectClass="aspect-[16/9]" />
      </section>

      {/* Consultation CTA Banner */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="bg-[#162A22] text-[#F7F4EE] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D6BA8A] mb-2">
              {t.projectDetail.ctaEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal mb-3 leading-[1.15]">
              {t.projectDetail.ctaHeadingPrefix} {title}
            </h2>
            <p className="text-sm text-[#D6D2C9] leading-relaxed">
              {t.projectDetail.ctaDescription}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookConsultation(title)}
            className="px-6 sm:px-7 py-4 bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17] text-sm font-semibold flex items-center justify-center gap-2.5 max-w-full sm:whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start lg:self-auto"
          >
            <Calendar className="w-4 h-4" />
            <span>{t.projectDetail.bookConsultation}</span>
          </button>
        </div>
      </section>

      {/* Related Projects */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 border-t border-[#1E201E]/10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-3xl text-[#1E201E]">
            {t.projectDetail.relatedProjects}
          </h2>
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold tracking-[0.14em] uppercase text-[#162A22] hover:text-[#6E503D] transition-colors cursor-pointer"
          >
            {t.projectDetail.viewAllProjects}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProjects.map((rel) => {
            const relLoc = t.data.projects[rel.slug];
            const relTitle = relLoc?.title || rel.title;
            const relLocation = relLoc?.location || rel.location;
            return (
              <article
                key={rel.slug}
                onClick={() => onSelectProject(rel)}
                className="group cursor-pointer bg-[#FCF9F4] border border-[#1E201E]/10"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE0]">
                  <OptimizedImage
                    src={rel.coverImage}
                    alt={relTitle}
                    sizes="(max-width: 768px) 92vw, 31vw"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#5C7060] mb-1">{relLocation}</p>
                    <h3 className="font-serif text-xl text-[#1E201E]">{relTitle}</h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#162A22] shrink-0" />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
});
