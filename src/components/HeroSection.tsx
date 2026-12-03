import { memo, useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, Calendar } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onBookConsultation: () => void;
}

export const HeroSection = memo(function HeroSection({
  onExploreProjects,
  onBookConsultation,
}: HeroSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const parallaxEl = parallaxRef.current;
    if (!section || !parallaxEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPowerMobile =
      typeof window !== 'undefined' && window.innerWidth < 768;

    if (prefersReduced || isLowPowerMobile) return;

    let rafId = 0;
    let isVisible = true;
    let listening = false;

    const updateTransform = () => {
      rafId = 0;
      if (!isVisible || !parallaxEl) return;
      const y = Math.min(window.scrollY, 720);
      parallaxEl.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateTransform);
      }
    };

    const attachScroll = () => {
      if (!listening) {
        window.addEventListener('scroll', onScroll, { passive: true });
        listening = true;
      }
    };

    const detachScroll = () => {
      if (listening) {
        window.removeEventListener('scroll', onScroll);
        listening = false;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) attachScroll();
        else detachScroll();
      },
      { threshold: 0 }
    );

    observer.observe(section);
    attachScroll();

    return () => {
      observer.disconnect();
      detachScroll();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] w-full flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#162A22]"
    >
      {/* Full-Screen Architectural Hero Photography (Priority-1 LCP Image) */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <div className="w-full h-full animate-float-hero">
          <OptimizedImage
            src={STUDIO_CONFIG.studioPhotos.acousticHomeTheater}
            alt={t.hero.heroAlt}
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-center animate-hero-zoom"
          />
        </div>
      </div>

      {/* Measured Editorial Scrim for Crisp Typography Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0F1D17]/90 via-[#0F1D17]/42 to-[#0F1D17]/50"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#D6BA8A] mb-4 sm:mb-5">
            {STUDIO_CONFIG.brandName} · {t.hero.locationShort}
          </p>

          <h1 className="font-serif text-3xl min-[380px]:text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-[#F7F4EE] text-balance mb-6">
            {t.hero.headlineLine1}
            <br />
            {t.hero.headlineLine2}
          </h1>

          <p className="text-base sm:text-lg text-[#EAE5DB] max-w-2xl leading-relaxed mb-8 sm:mb-10">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onExploreProjects}
              className="px-5 sm:px-6 py-3.5 bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17] text-sm font-semibold tracking-wide flex items-center justify-center gap-2.5 transition-colors max-w-full sm:whitespace-nowrap cursor-pointer"
            >
              <span>{t.hero.exploreProjects}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onBookConsultation}
              className="px-5 sm:px-6 py-3.5 bg-[#0F1D17]/75 hover:bg-[#162A22] text-[#F7F4EE] border border-[#F7F4EE]/35 text-sm font-medium tracking-wide flex items-center justify-center gap-2.5 transition-colors max-w-full sm:whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D6BA8A] shrink-0" />
              <span>{t.hero.bookConsultation}</span>
            </button>
          </div>
        </div>

        {/* Studio Location Strip & Scroll Indicator */}
        <div className="mt-12 pt-6 border-t border-[#F7F4EE]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#D6D2C9]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[#F7F4EE] font-medium">
              {t.hero.showroomStripLeft}
            </span>
            <span aria-hidden="true" className="text-[#D6BA8A]">
              ·
            </span>
            <span>{t.hero.showroomStripCity}</span>
            <span aria-hidden="true" className="text-[#D6BA8A]">
              ·
            </span>
            <span>{t.hero.showroomStripScope}</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#D6BA8A] hover:text-[#F7F4EE] transition-colors self-start sm:self-auto"
          >
            <span className="tracking-[0.18em] uppercase text-[11px]">
              {t.hero.scrollToExplore}
            </span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
});
