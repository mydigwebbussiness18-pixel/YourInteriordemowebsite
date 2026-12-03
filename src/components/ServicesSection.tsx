import { memo, useEffect, useState } from 'react';
import { ArrowUpRight, X, Check } from 'lucide-react';
import { DEMO_SERVICES, InteriorService } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface ServicesSectionProps {
  onConsultService: (serviceTitle: string) => void;
}

export const ServicesSection = memo(function ServicesSection({
  onConsultService,
}: ServicesSectionProps) {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<InteriorService | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedService]);

  const activeCopy = selectedService
    ? t.data.services[selectedService.id]
    : undefined;
  const activeTitle = activeCopy?.title || selectedService?.title || '';
  const activeTag = activeCopy?.shortTag || selectedService?.shortTag || '';
  const activeDesc = activeCopy?.description || selectedService?.description || '';
  const activeDeliverables =
    activeCopy?.deliverables || selectedService?.deliverables || [];

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#FCF9F4] border-t border-[#1E201E]/10 cv-auto-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
              {t.servicesSection.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance leading-[1.14]">
              {t.servicesSection.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A4D48] max-w-md leading-relaxed">
            {t.servicesSection.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {DEMO_SERVICES.map((service) => {
            const loc = t.data.services[service.id];
            const title = loc?.title || service.title;
            const shortTag = loc?.shortTag || service.shortTag;
            const description = loc?.description || service.description;
            const deliverables = loc?.deliverables || service.deliverables;

            return (
              <article
                key={service.id}
                className="group min-w-0 bg-[#F7F4EE] border border-[#1E201E]/10 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE0]">
                    <OptimizedImage
                      src={service.image}
                      alt={title}
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      style={{ objectPosition: service.imagePosition || 'center center' }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-[#5C7060] mb-2">
                      <span className="font-mono tabular-nums">{service.number}</span>
                      <span>{shortTag}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#1E201E] mb-2.5 group-hover:text-[#162A22] transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-[#4A4D48] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#1E201E]/8 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#162A22] hover:text-[#6E503D] transition-colors cursor-pointer"
                  >
                    <span>{t.servicesSection.exploreService}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <span className="text-xs text-[#6E8272]">
                    {deliverables.length} {t.servicesSection.deliverablesUnit}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1D17]/80 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeTitle}
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-[#F7F4EE] max-w-2xl w-full max-h-[90dvh] overflow-y-auto border border-[#1E201E]/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#EFEAE0]">
              <OptimizedImage
                src={selectedService.image}
                alt={activeTitle}
                useFullRes
                sizes="(max-width: 768px) 95vw, 672px"
                style={{ objectPosition: selectedService.imagePosition || 'center center' }}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label={t.servicesSection.close}
                className="absolute top-4 right-4 p-2 bg-[#0F1D17]/85 text-[#F7F4EE] hover:bg-[#162A22] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs tracking-[0.18em] uppercase text-[#5C7060] mb-2">
                {t.servicesSection.modalServicePrefix} {selectedService.number} · {activeTag}
              </p>
              <h3 className="font-serif text-3xl text-[#1E201E] mb-3">
                {activeTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#4A4D48] leading-relaxed mb-6">
                {activeDesc}
              </p>

              <div className="border-t border-[#1E201E]/10 pt-5 mb-6">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1E201E] mb-3">
                  {t.servicesSection.modalScopeTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeDeliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-[#4A4D48]">
                      <Check className="w-4 h-4 text-[#162A22] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 text-sm border border-[#1E201E]/20 text-[#1E201E] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  {t.servicesSection.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeTitle;
                    setSelectedService(null);
                    onConsultService(title);
                  }}
                  className="px-6 py-2.5 text-sm font-medium bg-[#162A22] hover:bg-[#1F3B30] text-[#F7F4EE] transition-colors cursor-pointer"
                >
                  {t.servicesSection.enquireService}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
