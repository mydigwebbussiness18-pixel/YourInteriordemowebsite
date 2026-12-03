import { memo } from 'react';
import {
  MessageSquare,
  Compass,
  Box,
  Layers,
  Hammer,
  KeyRound,
  Sparkles,
  Maximize,
  ShieldCheck,
  Eye,
  Compass as GuidanceIcon,
  UserCheck,
} from 'lucide-react';
import { PROCESS_STEPS, WHY_CHOOSE_FEATURES } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

const PROCESS_ICONS = [
  MessageSquare,
  Compass,
  Box,
  Layers,
  Hammer,
  KeyRound,
];

const WHY_ICONS = [
  UserCheck,
  Sparkles,
  Maximize,
  ShieldCheck,
  Eye,
  GuidanceIcon,
];

export const ProcessAndWhySection = memo(function ProcessAndWhySection() {
  const { t } = useLanguage();

  return (
    <>
      {/* 09. DESIGN PROCESS */}
      <section
        id="process"
        className="cv-auto-section py-20 lg:py-28 bg-[#162A22] text-[#F7F4EE] border-t border-[#F7F4EE]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#D6BA8A] mb-3">
                {t.processSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-balance leading-[1.14]">
                {t.processSection.heading}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#D6D2C9] max-w-md leading-relaxed">
              {t.processSection.description}
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
              const loc = t.data.process[idx];
              return (
                <div
                  key={step.number}
                  className="relative min-w-0 bg-[#0F1D17]/70 border border-[#F7F4EE]/12 p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#C4A46D]/60"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#F7F4EE]/10">
                      <span className="font-mono text-sm text-[#D6BA8A] tabular-nums">
                        {step.number}
                      </span>
                      <div className="w-9 h-9 border border-[#F7F4EE]/15 flex items-center justify-center text-[#D6BA8A]">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-serif text-2xl text-[#F7F4EE] mb-2.5">
                      {loc?.title || step.title}
                    </h3>
                    <p className="text-sm text-[#D6D2C9] leading-relaxed mb-6">
                      {loc?.description || step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F7F4EE]/10 text-xs text-[#B8C4B8]">
                    {loc?.deliverable || step.deliverable}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. WHY CHOOSE SHAN INTERIOR */}
      <section className="cv-auto-section py-20 lg:py-28 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
              {t.processSection.whyEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance leading-[1.14]">
              {t.processSection.whyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#1E201E]/12">
            {WHY_CHOOSE_FEATURES.map((feat, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              const loc = t.data.whyChoose[idx];
              return (
                <div
                  key={feat.number}
                  className="min-w-0 p-7 sm:p-9 border-r border-b border-[#1E201E]/12 bg-[#FCF9F4] hover:bg-[#EFEAE0]/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-[#6E8272] tabular-nums">
                      {feat.number}
                    </span>
                    <Icon className="w-5 h-5 text-[#162A22]" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-serif text-2xl text-[#1E201E] mb-3">
                    {loc?.title || feat.title}
                  </h3>
                  <p className="text-sm text-[#4A4D48] leading-relaxed">
                    {loc?.description || feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
});
