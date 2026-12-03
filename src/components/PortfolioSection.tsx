import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  PortfolioFilter,
  PortfolioProject,
} from '../data/studioData';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('ALL');

  const filtered = PORTFOLIO_PROJECTS.filter((project) =>
    activeFilter === 'ALL' ? true : project.filterTags.includes(activeFilter)
  );

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
              Curated Portfolio · Demonstration Concepts
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance">
              Architectural Spaces Designed for Quiet Permanence
            </h2>
          </div>
          <p className="text-sm text-[#4A4D48] max-w-md leading-relaxed">
            Explore sample residential, villa, modular kitchen, and commercial interior concepts demonstrating SHAN INTERIOR’s design standard. All entries below are clearly presented as demo concepts.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#1E201E]/10"
          role="tablist"
          aria-label="Filter portfolio projects"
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
                className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#162A22] text-[#F7F4EE] border-[#162A22]'
                    : 'bg-transparent text-[#4A4D48] border-[#1E201E]/15 hover:border-[#162A22] hover:text-[#1E201E]'
                }`}
              >
                {filter}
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

            return (
              <article
                key={project.slug}
                onClick={() => onSelectProject(project)}
                className={`group cursor-pointer bg-[#FCF9F4] border border-[#1E201E]/10 flex flex-col justify-between transition-shadow duration-300 hover:shadow-lg ${colClass}`}
              >
                <div className={`relative ${aspectClass} overflow-hidden bg-[#EFEAE0]`}>
                  <img
                    src={project.coverImage}
                    alt={`${project.title} — ${project.location}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D17]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#5C7060] mb-1.5 flex flex-wrap items-center gap-2">
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.area}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#1E201E] mb-2">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-[#4A4D48]">
                      <MapPin className="w-3.5 h-3.5 text-[#6E8272]" />
                      <span>{project.location}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#162A22] group-hover:bg-[#1F3B30] text-[#F7F4EE] text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start sm:self-end"
                  >
                    <span>View Project</span>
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
}
