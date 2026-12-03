import { memo } from 'react';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { DEMO_SERVICES } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer = memo(function Footer({ onNavigateSection }: FooterProps) {
  const { t } = useLanguage();
  const featuredServices = DEMO_SERVICES.slice(0, 6);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'before-after', label: t.nav.beforeAfter },
    { id: 'process', label: t.nav.process },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <footer className="cv-auto-section w-full max-w-full overflow-x-clip bg-[#0F1D17] text-[#F7F4EE] border-t border-[#F7F4EE]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#F7F4EE]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 min-w-0 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('home');
              }}
              className="inline-flex flex-col items-start gap-3 group"
            >
              <span className="w-40 sm:w-44 aspect-[3/2] overflow-hidden border border-[#C4A46D]/50 bg-[#FAF6EE] block transition-colors group-hover:border-[#D6BA8A]">
                <OptimizedImage
                  src={STUDIO_CONFIG.brandLogo}
                  alt={`${STUDIO_CONFIG.brandName} — Dream · Design · Transform`}
                  sizes="176px"
                  className="w-full h-full object-cover object-center"
                />
              </span>
              <span className="font-serif text-xl tracking-[0.18em] uppercase text-[#F7F4EE]">
                {STUDIO_CONFIG.brandName}
              </span>
            </a>
            <p className="text-sm text-[#D6D2C9] leading-relaxed max-w-sm">
              {t.footer.description}
            </p>

            {/* Official Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={STUDIO_CONFIG.socialLinks.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.nav.followUsInstagram}
                className="w-10 h-10 border border-[#F7F4EE]/20 flex items-center justify-center text-[#EAE5DB] hover:border-[#C4A46D] hover:text-[#D6BA8A] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={STUDIO_CONFIG.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.floatingWhatsapp.ariaLabel}
                className="w-10 h-10 border border-[#F7F4EE]/20 flex items-center justify-center text-[#EAE5DB] hover:border-[#C4A46D] hover:text-[#D6BA8A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={STUDIO_CONFIG.socialLinks.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#162A22] hover:bg-[#1F3B30] border border-[#C4A46D]/60 text-[#F7F4EE] text-xs font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5 text-[#D6BA8A]" />
                <span>{t.footer.followUs}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 min-w-0">
            <p className="text-xs tracking-[0.18em] uppercase text-[#D6BA8A] mb-4">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#D6D2C9]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(item.id);
                    }}
                    className="hover:text-[#F7F4EE] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 min-w-0">
            <p className="text-xs tracking-[0.18em] uppercase text-[#D6BA8A] mb-4">
              {t.footer.servicesTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#D6D2C9]">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('services');
                    }}
                    className="hover:text-[#F7F4EE] transition-colors"
                  >
                    {t.data.services[service.id]?.title || service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Details */}
          <div className="lg:col-span-3 min-w-0 space-y-4 text-sm text-[#D6D2C9]">
            <p className="text-xs tracking-[0.18em] uppercase text-[#D6BA8A] mb-4">
              {t.footer.studioContactTitle}
            </p>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D6BA8A] shrink-0 mt-1" />
              <p className="leading-relaxed">{t.consultationSection.addressValue}</p>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D6BA8A] shrink-0" />
              <a
                href={STUDIO_CONFIG.phoneHref}
                className="hover:text-[#F7F4EE] transition-colors font-mono"
              >
                {STUDIO_CONFIG.phoneDisplay}
              </a>
            </div>

            <div className="pt-2 space-y-1 text-xs text-[#B8C4B8]">
              <p className="text-[#EAE5DB] pb-1">
                {t.footer.founderLabel}{' '}
                <span className="text-[#D6BA8A] font-medium">
                  {STUDIO_CONFIG.founder.name}
                </span>
              </p>
              <p>
                {t.consultationSection.monSatLabel}:{' '}
                {STUDIO_CONFIG.workingHours[0].hours}
              </p>
              <p>
                {t.consultationSection.sunLabel}:{' '}
                {STUDIO_CONFIG.workingHours[1].hours}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <a
                href={STUDIO_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6BA8A] hover:underline"
              >
                {t.footer.googleMapsLink}
              </a>
              <a
                href={STUDIO_CONFIG.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6BA8A] hover:underline"
              >
                {t.footer.whatsappLink}
              </a>
              <a
                href={STUDIO_CONFIG.founder.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6BA8A] hover:underline"
              >
                {STUDIO_CONFIG.founder.instagramHandle} →
              </a>
            </div>
          </div>
        </div>

        {/* Copyright & Demo Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8C4B8]">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}.{' '}
            {t.footer.copyrightRegion}
          </p>
          <p>{t.footer.demoDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
});
