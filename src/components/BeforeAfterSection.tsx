import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BEFORE_AFTER_ITEMS } from '../data/studioData';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface BeforeAfterSectionProps {
  onBookConsultation: (spacePreset?: string) => void;
}

export function BeforeAfterSection({ onBookConsultation }: BeforeAfterSectionProps) {
  const [activeId, setActiveId] = useState(BEFORE_AFTER_ITEMS[0].id);
  const activeItem =
    BEFORE_AFTER_ITEMS.find((item) => item.id === activeId) || BEFORE_AFTER_ITEMS[0];

  return (
    <section
      id="before-after"
      className="py-20 lg:py-28 bg-[#EFEAE0] border-t border-[#1E201E]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
              Architectural Transformations · Demo Projects
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance">
              From Bare Structural Shell to Lived-In Sanctuary
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A4D48] max-w-md leading-relaxed">
            Drag the divider across each space to inspect how thoughtful space planning, custom joinery, and layered lighting elevate raw structure. Sample transformations shown as demonstration concepts.
          </p>
        </div>

        {/* Transformation Category Selector */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#1E201E]/10"
          role="tablist"
          aria-label="Before and after transformation categories"
        >
          {BEFORE_AFTER_ITEMS.map((item) => {
            const active = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#162A22] text-[#F7F4EE] border-[#162A22]'
                    : 'bg-[#F7F4EE] text-[#1E201E] border-[#1E201E]/15 hover:border-[#162A22]'
                }`}
              >
                {item.title.replace(' Transformation', '')}
              </button>
            );
          })}
        </div>

        {/* Interactive Slider + Editorial Caption */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-8">
            <BeforeAfterSlider item={activeItem} aspectClass="aspect-[16/10]" />
          </div>

          <div className="lg:col-span-4 bg-[#F7F4EE] border border-[#1E201E]/12 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs text-[#5C7060] tracking-[0.12em] uppercase mb-2">
                {activeItem.category}
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1E201E] mb-3">
                {activeItem.title}
              </h3>
              <p className="text-xs text-[#4A4D48] mb-5">{activeItem.location}</p>
              <p className="text-sm text-[#4A4D48] leading-relaxed mb-6">
                {activeItem.summary}
              </p>

              <div className="border-t border-[#1E201E]/10 pt-5">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1E201E] mb-3">
                  Key Transformation Elements
                </p>
                <ul className="space-y-2.5">
                  {activeItem.scopeNotes.map((note) => (
                    <li
                      key={note}
                      className="text-sm text-[#4A4D48] flex items-center justify-between border-b border-[#1E201E]/6 pb-2"
                    >
                      <span>{note}</span>
                      <span className="text-xs font-mono text-[#6E8272]">INCLUDED</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#1E201E]/10">
              <button
                type="button"
                onClick={() => onBookConsultation(activeItem.title)}
                className="w-full py-3 px-5 bg-[#162A22] hover:bg-[#1F3B30] text-[#F7F4EE] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Plan a Similar Transformation</span>
                <ArrowRight className="w-4 h-4 text-[#D6BA8A]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
