import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';

const STUDIO_PILLARS = [
  {
    index: '01',
    title: 'Thoughtful Space Planning',
    text: 'Circulation, daylight orientation, and ergonomic zoning tailored around how your household or team truly moves.',
  },
  {
    index: '02',
    title: 'Modern Interior Concepts',
    text: 'Quiet architectural proportions paired with warm Indian hospitality—timeless rather than fleeting.',
  },
  {
    index: '03',
    title: 'Elegant Material Selection',
    text: 'Honed natural stone, fluted walnut timber, breathable linens, and brushed brass curated to age with grace.',
  },
  {
    index: '04',
    title: 'Attention to Every Detail',
    text: 'Shadow gaps, aligned joinery grains, recessed lighting temperatures, and concealed hardware considered from day one.',
  },
  {
    index: '05',
    title: 'Functional and Beautiful Spaces',
    text: 'Generous hidden storage and effortless daily maintenance integrated seamlessly within calm visual compositions.',
  },
];

interface AboutSectionProps {
  onExploreServices: () => void;
}

export function AboutSection({ onExploreServices }: AboutSectionProps) {
  const [img1Failed, setImg1Failed] = useState(false);
  const [img2Failed, setImg2Failed] = useState(false);

  return (
    <section id="about" className="py-20 lg:py-32 bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Editorial Photography Composition */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 overflow-hidden border border-[#1E201E]/10 bg-[#EFEAE0]">
                {!img1Failed ? (
                  <img
                    src={STUDIO_CONFIG.images.villaDining}
                    alt="Double-height contemporary dining pavilion in warm travertine and walnut"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImg1Failed(true)}
                    className="w-full aspect-[4/5] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[4/5] bg-[#EFEAE0] flex items-center justify-center p-6 text-center text-sm text-[#4A4D48]">
                    SHAN INTERIOR Architectural Dining Study
                  </div>
                )}
              </div>

              <div className="col-span-4 space-y-4">
                <div className="overflow-hidden border border-[#1E201E]/10 bg-[#EFEAE0]">
                  {!img2Failed ? (
                    <img
                      src={STUDIO_CONFIG.images.materialsBoard}
                      alt="Curated stone, timber, linen, and brass architectural materials"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setImg2Failed(true)}
                      className="w-full aspect-[3/4] object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[3/4] bg-[#EFEAE0]" />
                  )}
                </div>
                <div className="bg-[#162A22] text-[#F7F4EE] p-4 sm:p-5">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#D6BA8A] mb-1">
                    Studio Location
                  </p>
                  <p className="font-serif text-lg leading-snug">
                    Kudasan, Gandhinagar
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Story & Five Core Pillars */}
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
              About {STUDIO_CONFIG.brandName}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance mb-6">
              Where Design Meets Your Lifestyle
            </h2>
            <p className="text-base text-[#4A4D48] leading-relaxed mb-8">
              Based in Kudasan, Gandhinagar, {STUDIO_CONFIG.brandName} is a dedicated interior design studio focused on shaping thoughtful, functional, and deeply personal environments. Whether designing an urban apartment, a contemporary family villa, or a refined commercial workspace, we unite architectural discipline with tactile warmth.
            </p>

            <div className="divide-y divide-[#1E201E]/12 border-t border-b border-[#1E201E]/12">
              {STUDIO_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-4 flex gap-4 sm:gap-6 items-start">
                  <span className="font-mono text-xs text-[#6E8272] pt-1 tabular-nums">
                    {pillar.index}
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

            <div className="mt-8">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#162A22] hover:text-[#4A3528] border-b border-[#162A22] pb-1 transition-colors cursor-pointer"
              >
                <span>Explore Design Disciplines</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
