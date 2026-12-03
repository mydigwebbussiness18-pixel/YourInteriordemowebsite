import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calendar, MapPin } from 'lucide-react';
import {
  BEFORE_AFTER_ITEMS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
} from '../data/studioData';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ProjectDetailViewProps {
  project: PortfolioProject;
  onBack: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onBookConsultation: (projectTitle: string) => void;
}

export function ProjectDetailView({
  project,
  onBack,
  onSelectProject,
  onBookConsultation,
}: ProjectDetailViewProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.slug]);

  const beforeAfterItem =
    BEFORE_AFTER_ITEMS.find((b) => b.id === project.beforeAfterId) ||
    BEFORE_AFTER_ITEMS[0];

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
          <span>Back to Portfolio</span>
        </button>

        <span className="text-xs text-[#5C7060] tracking-[0.12em] uppercase">
          {project.categoryLabel}
        </span>
      </div>

      {/* Full-Width Project Cover */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-14">
        <div className="max-w-4xl mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C7060] mb-3">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {project.location}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.area}</span>
            <span aria-hidden="true">·</span>
            <span>{project.style}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1E201E] tracking-tight text-balance">
            {project.title}
          </h1>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#1E201E]/10 bg-[#EFEAE0]">
          <img
            src={project.coverImage}
            alt={`${project.title} full cover`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Introduction, Design Concept & Moodboard */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 border-t border-[#1E201E]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
                01 · Project Introduction
              </p>
              <p className="text-base sm:text-lg text-[#1E201E] leading-relaxed">
                {project.introduction}
              </p>
            </div>

            <div className="pt-6 border-t border-[#1E201E]/10">
              <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
                02 · Design Concept & Spatial Approach
              </p>
              <p className="text-base text-[#4A4D48] leading-relaxed">
                {project.designConcept}
              </p>
            </div>
          </div>

          {/* Moodboard Palette */}
          <div className="lg:col-span-5 bg-[#EFEAE0] border border-[#1E201E]/10 p-6 sm:p-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
              03 · Material Moodboard
            </p>
            <h2 className="font-serif text-2xl text-[#1E201E] mb-6">
              Curated Finishes & Palette
            </h2>

            <div className="space-y-4">
              {project.moodboard.map((swatch) => (
                <div
                  key={swatch.name}
                  className="flex items-center justify-between gap-4 bg-[#F7F4EE] border border-[#1E201E]/10 p-3.5"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="w-10 h-10 border border-[#1E201E]/15 shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#1E201E]">
                        {swatch.name}
                      </p>
                      <p className="text-xs text-[#4A4D48]">{swatch.finish}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#6E8272]">
                    {swatch.hex}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interior Photographs Gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 border-t border-[#1E201E]/10">
        <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
          04 · Interior Photographs & Views
        </p>
        <h2 className="font-serif text-3xl text-[#1E201E] mb-8">
          Spatial Perspectives
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.galleryImages.map((img, i) => (
            <figure
              key={`${img.caption}-${i}`}
              className="bg-[#FCF9F4] border border-[#1E201E]/10 overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE0]">
                <img
                  src={img.src}
                  alt={img.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  style={{ objectPosition: img.position || 'center center' }}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs sm:text-sm text-[#4A4D48]">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Embedded Before & After Transformation */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 border-t border-[#1E201E]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C7060] mb-2">
              05 · Before & After Transformation (Demo)
            </p>
            <h2 className="font-serif text-3xl text-[#1E201E]">
              {beforeAfterItem.title}
            </h2>
          </div>
          <p className="text-xs text-[#4A4D48]">
            Drag divider to compare raw shell vs. completed concept
          </p>
        </div>

        <BeforeAfterSlider item={beforeAfterItem} aspectClass="aspect-[16/9]" />
      </section>

      {/* Consultation CTA Banner */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="bg-[#162A22] text-[#F7F4EE] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D6BA8A] mb-2">
              Commission a Space Like This
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal mb-3">
              Interested in a bespoke interior inspired by {project.title}?
            </h2>
            <p className="text-sm text-[#D6D2C9] leading-relaxed">
              Schedule a studio consultation in Kudasan, Gandhinagar or discuss your floor plan with SHAN INTERIOR.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookConsultation(project.title)}
            className="px-7 py-4 bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17] text-sm font-semibold flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start lg:self-auto"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Consultation</span>
          </button>
        </div>
      </section>

      {/* Related Projects */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 border-t border-[#1E201E]/10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-3xl text-[#1E201E]">
            Related Demonstration Concepts
          </h2>
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold tracking-[0.14em] uppercase text-[#162A22] hover:text-[#6E503D] transition-colors cursor-pointer"
          >
            View All Projects
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProjects.map((rel) => (
            <article
              key={rel.slug}
              onClick={() => onSelectProject(rel)}
              className="group cursor-pointer bg-[#FCF9F4] border border-[#1E201E]/10"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE0]">
                <img
                  src={rel.coverImage}
                  alt={rel.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#5C7060] mb-1">{rel.location}</p>
                  <h3 className="font-serif text-xl text-[#1E201E]">{rel.title}</h3>
                </div>
                <ArrowRight className="w-4 h-4 text-[#162A22] shrink-0" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
