import { memo } from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface AboutSectionProps {
  onExploreServices: () => void;
}

export const AboutSection = memo(function AboutSection({
  onExploreServices,
}: AboutSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 lg:py-32 bg-[#F7F4EE] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Asymmetric Editorial Photography Composition featuring Real Studio Works & Showroom */}
          <div className="lg:col-span-6 relative min-w-0">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 overflow-hidden border border-[#1E201E]/10 bg-[#EFEAE0] aspect-[4/5] animate-float-slow">
                <OptimizedImage
                  src={STUDIO_CONFIG.studioPhotos.sunriseMuralBedroom}
                  alt="SHAN INTERIOR custom fluted champagne headboard and sunrise blossom mural bedroom"
                  sizes="(max-width: 1024px) 58vw, 30vw"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="col-span-5 space-y-4">
                <div className="overflow-hidden border border-[#1E201E]/10 bg-[#EFEAE0] aspect-[3/4] animate-float-alt">
                  <OptimizedImage
                    src={STUDIO_CONFIG.studioPhotos.showroomFront}
                    alt="SHAN INTERIOR showroom storefront at Suyash Solitaire, Kudasan, Gandhinagar"
                    sizes="(max-width: 1024px) 38vw, 20vw"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-[#162A22] text-[#F7F4EE] p-4 sm:p-5">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#D6BA8A] mb-1">
                    {t.about.showroomLabel}
                  </p>
                  <p className="font-serif text-lg leading-snug">
                    {t.about.showroomTitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Studio Core Specialties Strip */}
            <div className="mt-4 bg-[#FCF9F4] border border-[#1E201E]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#1E201E]">
                {t.about.experienceStrip}
              </p>
              <a
                href="#studio-gallery"
                className="text-xs font-semibold text-[#162A22] hover:underline sm:whitespace-nowrap shrink-0"
              >
                {t.about.viewWorksCta}
              </a>
            </div>
          </div>

          {/* Brand Story & Five Core Pillars */}
          <div className="lg:col-span-6 min-w-0">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
              {t.about.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance mb-6 leading-[1.14]">
              {t.about.heading}
            </h2>
            <p className="text-base text-[#4A4D48] leading-relaxed mb-8">
              {t.about.lead}
            </p>

            <div className="divide-y divide-[#1E201E]/12 border-t border-b border-[#1E201E]/12">
              {t.about.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="py-4 flex gap-4 sm:gap-6 items-start">
                  <span className="font-mono text-xs text-[#6E8272] pt-1 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-[#1E201E] mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#4A4D48] leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Studio Founder Showcase Card */}
            <div className="mt-8 bg-[#FCF9F4] border border-[#1E201E]/12 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-20 h-24 sm:w-24 sm:h-28 overflow-hidden border border-[#C4A46D]/60 bg-[#EFEAE0] shrink-0">
                <OptimizedImage
                  src={STUDIO_CONFIG.founder.photo}
                  alt={`${STUDIO_CONFIG.founder.name} — ${t.about.founderRole} at ${STUDIO_CONFIG.brandName}`}
                  sizes="96px"
                  className="w-full h-full object-cover object-[72%_15%]"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#5C7060] mb-1">
                  {t.about.founderEyebrow}
                </p>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mb-1.5">
                  <h3 className="font-serif text-2xl text-[#1E201E]">
                    {STUDIO_CONFIG.founder.name}
                  </h3>
                  <span className="text-xs text-[#6E503D] font-medium">
                    · {t.about.founderRole}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A4D48] leading-relaxed mb-3">
                  {t.about.founderNote}
                </p>
                <a
                  href={STUDIO_CONFIG.founder.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#162A22] hover:text-[#6E503D] border-b border-[#C4A46D] pb-0.5 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#6E503D]" />
                  <span>{STUDIO_CONFIG.founder.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#162A22] hover:text-[#4A3528] border-b border-[#162A22] pb-1 transition-colors cursor-pointer"
              >
                <span>{t.about.exploreDisciplines}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
