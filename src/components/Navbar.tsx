import { memo, useEffect, useMemo, useState } from 'react';
import { Instagram, Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { OptimizedImage } from './OptimizedImage';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  isProjectView: boolean;
}

export const Navbar = memo(function Navbar({
  onNavigateSection,
  isProjectView,
}: NavbarProps) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { id: 'home', label: t.nav.home },
      { id: 'about', label: t.nav.about },
      { id: 'services', label: t.nav.services },
      { id: 'portfolio', label: t.nav.portfolio },
      { id: 'before-after', label: t.nav.beforeAfter },
      { id: 'process', label: t.nav.process },
      { id: 'contact', label: t.nav.contact },
    ],
    [t.nav]
  );

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const solidHeader = scrolled || isProjectView || mobileOpen;

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full max-w-full z-40 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#F7F4EE]/95 text-[#1E201E] border-b border-[#1E201E]/12 shadow-xs'
          : 'bg-gradient-to-b from-[#0F1D17]/75 to-transparent text-[#F7F4EE]'
      }`}
    >
      <div className="max-w-7xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 xl:px-12 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
        {/* Zone 1: Official Studio Logo & Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center gap-2 sm:gap-3 font-serif text-[14px] min-[380px]:text-base sm:text-xl xl:text-2xl tracking-[0.06em] sm:tracking-[0.12em] xl:tracking-[0.16em] font-semibold uppercase whitespace-nowrap min-w-0 shrink"
        >
          <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#C4A46D]/70 bg-[#FAF6EE] shrink-0 block">
            <OptimizedImage
              src={STUDIO_CONFIG.brandLogo}
              alt={`${STUDIO_CONFIG.brandName} Logo`}
              priority
              sizes="48px"
              className="w-full h-full object-cover object-center rounded-full"
            />
          </span>
          <span className="truncate">{STUDIO_CONFIG.brandName}</span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label={t.nav.primaryNavAria}
          className="hidden lg:flex items-center gap-3 xl:gap-5 text-[12px] xl:text-[13px] font-medium tracking-wide min-w-0"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors ${
                solidHeader
                  ? 'text-[#1E201E]/85 hover:text-[#162A22] hover:border-[#C4A46D]'
                  : 'text-[#F7F4EE]/90 hover:text-[#F7F4EE] hover:border-[#D6BA8A]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Selector + Instagram Follow + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <LanguageSelector variant="header" solidHeader={solidHeader} />

          <a
            href={STUDIO_CONFIG.socialLinks.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.followUsInstagram}
            className={`hidden min-[400px]:inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-10 sm:h-10 xl:w-auto xl:h-auto xl:px-3.5 xl:py-2.5 text-xs font-medium tracking-[0.1em] uppercase whitespace-nowrap shrink-0 border transition-colors ${
              solidHeader
                ? 'border-[#1E201E]/20 text-[#1E201E] hover:border-[#162A22] hover:bg-[#EFEAE0]'
                : 'border-[#F7F4EE]/30 text-[#F7F4EE] hover:border-[#D6BA8A] hover:bg-[#0F1D17]/60'
            }`}
          >
            <Instagram className="w-4 h-4 text-[#C4A46D] shrink-0" />
            <span className="hidden xl:inline">{t.nav.followUs}</span>
          </a>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`hidden md:inline-flex items-center justify-center px-3.5 xl:px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              solidHeader
                ? 'bg-[#162A22] hover:bg-[#1F3B30] text-[#F7F4EE]'
                : 'bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17]'
            }`}
          >
            {t.nav.getQuote}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className={`lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
              solidHeader
                ? 'border-[#1E201E]/20 text-[#1E201E]'
                : 'border-[#F7F4EE]/30 text-[#F7F4EE]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden w-full max-w-full bg-[#F7F4EE] text-[#1E201E] border-t border-[#1E201E]/12 px-4 sm:px-6 py-5 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto shadow-xl">
          <nav
            className="flex flex-col divide-y divide-[#1E201E]/10"
            aria-label={t.nav.mobileNavAria}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="py-3 text-base font-medium text-[#1E201E] hover:text-[#162A22] flex items-center justify-between gap-3"
              >
                <span className="min-w-0">{item.label}</span>
                <span className="text-xs text-[#C4A46D] shrink-0">→</span>
              </a>
            ))}
          </nav>

          <LanguageSelector
            variant="mobile"
            onSelectComplete={() => setMobileOpen(false)}
          />

          <div className="pt-4 mt-3 border-t border-[#1E201E]/15 space-y-2.5">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full py-3.5 px-4 bg-[#162A22] text-[#F7F4EE] text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer"
            >
              {t.nav.getQuote}
            </button>
            <a
              href={STUDIO_CONFIG.socialLinks.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 border border-[#1E201E]/20 text-[#1E201E] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2"
            >
              <Instagram className="w-4 h-4 text-[#6E503D] shrink-0" />
              <span>{t.nav.followUsInstagram}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
});
