import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  isProjectView: boolean;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'before-after', label: 'Before & After' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onNavigateSection, isProjectView }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidHeader = scrolled || isProjectView || mobileOpen;

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#F7F4EE]/95 text-[#1E201E] border-b border-[#1E201E]/12 shadow-xs'
          : 'bg-gradient-to-b from-[#0F1D17]/75 to-transparent text-[#F7F4EE]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-18 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-serif text-xl sm:text-2xl tracking-[0.18em] font-semibold uppercase whitespace-nowrap shrink-0"
        >
          {STUDIO_CONFIG.brandName}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-wide"
        >
          {NAV_ITEMS.map((item) => (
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

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              solidHeader
                ? 'bg-[#162A22] hover:bg-[#1F3B30] text-[#F7F4EE]'
                : 'bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17]'
            }`}
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden w-11 h-11 flex items-center justify-center border transition-colors cursor-pointer ${
              solidHeader
                ? 'border-[#1E201E]/20 text-[#1E201E]'
                : 'border-[#F7F4EE]/30 text-[#F7F4EE]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F4EE] text-[#1E201E] border-t border-[#1E201E]/12 px-5 py-6">
          <nav className="flex flex-col divide-y divide-[#1E201E]/10" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="py-3.5 text-base font-medium text-[#1E201E] hover:text-[#162A22] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#C4A46D]">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-5 mt-3 border-t border-[#1E201E]/15">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full py-3.5 bg-[#162A22] text-[#F7F4EE] text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer"
            >
              Get a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
