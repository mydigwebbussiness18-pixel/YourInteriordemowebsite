import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Calendar } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onBookConsultation: () => void;
}

export function HeroSection({
  onExploreProjects,
  onBookConsultation,
}: HeroSectionProps) {
  const [scrollY, setScrollY] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(Math.min(window.scrollY, 800));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#162A22]"
    >
      {/* Full-Screen Architectural Hero Photography */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${scrollY * 0.16}px, 0)` }}
      >
        {!imgError ? (
          <img
            src={STUDIO_CONFIG.images.heroLivingRoom}
            alt="Luxury contemporary Indian living room designed with deep forest green velvet, fluted walnut timber, and travertine stone"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover animate-hero-zoom"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#162A22] via-[#1F3B30] to-[#0F1D17]" />
        )}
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
            {STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.locationShort}
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.05] tracking-tight text-[#F7F4EE] text-balance mb-6">
            Spaces That Inspire.
            <br />
            Interiors That Belong.
          </h1>

          <p className="text-base sm:text-lg text-[#EAE5DB] max-w-2xl leading-relaxed mb-8 sm:mb-10">
            We transform everyday spaces into extraordinary experiences through thoughtful design, timeless aesthetics and exceptional attention to detail.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreProjects}
              className="px-6 py-3.5 bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17] text-sm font-semibold tracking-wide flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onBookConsultation}
              className="px-6 py-3.5 bg-[#0F1D17]/75 hover:bg-[#162A22] text-[#F7F4EE] border border-[#F7F4EE]/35 text-sm font-medium tracking-wide flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D6BA8A]" />
              <span>Book a Consultation</span>
            </button>
          </div>
        </div>

        {/* Studio Location Strip & Scroll Indicator */}
        <div className="mt-12 pt-6 border-t border-[#F7F4EE]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#D6D2C9]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[#F7F4EE] font-medium">Suyash Solitaire, Kudasan</span>
            <span aria-hidden="true" className="text-[#D6BA8A]">
              ·
            </span>
            <span>Gandhinagar, Gujarat</span>
            <span aria-hidden="true" className="text-[#D6BA8A]">
              ·
            </span>
            <span>Residential & Commercial Interiors</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#D6BA8A] hover:text-[#F7F4EE] transition-colors self-start sm:self-auto"
          >
            <span className="tracking-[0.18em] uppercase text-[11px]">Scroll to Explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
