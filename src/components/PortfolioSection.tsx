import { memo, useMemo, useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  PortfolioFilter,
  PortfolioProject,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export const PortfolioSection = memo(function PortfolioSection({
  onSelectProject,
}: PortfolioSectionProps) {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('ALL');

  const filtered = useMemo(
    () =>
      PORTFOLIO_PROJECTS.filter((project) =>
        activeFilter === 'ALL' ? true : project.filterTags.includes(activeFilter)
      ),
    [activeFilter]
  );

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#F7F4EE] cv-auto-section">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
              {t.portfolioSection.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance leading-[1.14]">
              {t.portfolioSection.heading}
            </h2>
          </div>
          <p className="text-sm text-[#4A4D48] max-w-md leading-relaxed">
            {t.portfolioSection.description}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#1E201E]/10"
          role="tablist"
          aria-label={t.portfolioSection.eyebrow}
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 sm:px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase max-w-full sm:whitespace-nowrap transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#162A22] text-[#F7F4EE] border-[#162A22]'
                    : 'bg-transparent text-[#4A4D48] border-[#1E201E]/15 hover:border-[#162A22] hover:text-[#1E201E]'
                }`}
              >
                {t.portfolioSection.filters[filter] || filter}
              </button>
            );
          })}
        </div>

        {/* Masonry-Inspired Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {filtered.map((project, idx) => {
            const isHeroSpan = idx === 0 || (filtered.length >= 4 && idx === 3);
            const colClass = isHeroSpan ? 'lg:col-span-7' : 'lg:col-span-5';
            const aspectClass = isHeroSpan ? 'aspect-[16/10]' : 'aspect-[4/3]';
            const sizes = isHeroSpan
              ? '(max-width: 768px) 94vw, (max-width: 1024px) 48vw, 56vw'
              : '(max-width: 768px) 94vw, (max-width: 1024px) 48vw, 40vw';

            const loc = t.data.projects[project.slug];
            const title = loc?.title || project.title;
            const categoryLabel = loc?.categoryLabel || project.categoryLabel;
            const area = loc?.area || project.area;
            const location = loc?.location || project.location;

            return (
              <article
                key={project.slug}
                onClick={() => onSelectProject(project)}
                className={`group min-w-0 cursor-pointer bg-[#FCF9F4] border border-[#1E201E]/10 flex flex-col justify-between transition-shadow duration-300 hover:shadow-lg ${colClass}`}
              >
                <div className={`relative ${aspectClass} overflow-hidden bg-[#EFEAE0]`}>
                  <OptimizedImage
                    src={project.coverImage}
                    alt={`${title} — ${location}`}
                    sizes={sizes}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D17]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs text-[#5C7060] mb-1.5 flex flex-wrap items-center gap-2">
                      <span>{categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{area}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#1E201E] mb-2">
                      {title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-[#4A4D48]">
                      <MapPin className="w-3.5 h-3.5 text-[#6E8272] shrink-0" />
                      <span>{location}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#162A22] group-hover:bg-[#1F3B30] text-[#F7F4EE] text-xs font-medium tracking-[0.12em] uppercase max-w-full sm:whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start sm:self-end"
                  >
                    <span>{t.portfolioSection.viewCaseStudy}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D6BA8A]" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});
