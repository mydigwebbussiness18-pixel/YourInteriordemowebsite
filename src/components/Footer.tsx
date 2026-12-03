import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studioConfig';
import { DEMO_SERVICES } from '../data/studioData';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const featuredServices = DEMO_SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#0F1D17] text-[#F7F4EE] border-t border-[#F7F4EE]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#F7F4EE]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('home');
              }}
              className="font-serif text-2xl sm:text-3xl tracking-[0.18em] uppercase text-[#F7F4EE] inline-block"
            >
              {STUDIO_CONFIG.brandName}
            </a>
            <p className="text-sm text-[#D6D2C9] leading-relaxed max-w-sm">
              A contemporary interior design studio in Kudasan, Gandhinagar, crafting thoughtful residences, villas, modular kitchens, and refined commercial spaces.
            </p>

            {/* Configurable Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={STUDIO_CONFIG.socialLinks.instagramUrl || '#contact'}
                target={STUDIO_CONFIG.socialLinks.instagramUrl ? '_blank' : undefined}
                rel={STUDIO_CONFIG.socialLinks.instagramUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!STUDIO_CONFIG.socialLinks.instagramUrl) {
                    e.preventDefault();
                    onNavigateSection('contact');
                  }
                }}
                aria-label="Instagram (configurable in studio settings)"
                className="w-10 h-10 border border-[#F7F4EE]/20 flex items-center justify-center text-[#EAE5DB] hover:border-[#C4A46D] hover:text-[#D6BA8A] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={STUDIO_CONFIG.socialLinks.pinterestUrl || '#contact'}
                target={STUDIO_CONFIG.socialLinks.pinterestUrl ? '_blank' : undefined}
                rel={STUDIO_CONFIG.socialLinks.pinterestUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!STUDIO_CONFIG.socialLinks.pinterestUrl) {
                    e.preventDefault();
                    onNavigateSection('contact');
                  }
                }}
                aria-label="Pinterest (configurable in studio settings)"
                className="w-10 h-10 border border-[#F7F4EE]/20 flex items-center justify-center text-[#EAE5DB] hover:border-[#C4A46D] hover:text-[#D6BA8A] transition-colors text-xs font-serif font-semibold"
              >
                P
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 border border-[#F7F4EE]/20 flex items-center justify-center text-[#EAE5DB] hover:border-[#C4A46D] hover:text-[#D6BA8A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <p className="text-xs tracking-[0.18em] uppercase text-[#D6BA8A] mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#D6D2C9]">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'services', label: 'Services' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'before-after', label: 'Before & After' },
                { id: 'process', label: 'Process' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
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
          <div className="lg:col-span-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#D6BA8A] mb-4">
              Proposed Services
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
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Details */}
          <div className="lg:col-span-3 space-y-4 text-sm text-[#D6D2C9]">
            <p className="text-xs tracking-[0.18em] uppercase text-[#D6BA8A] mb-4">
              Studio Contact
            </p>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D6BA8A] shrink-0 mt-1" />
              <p className="leading-relaxed">{STUDIO_CONFIG.address}</p>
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
              {STUDIO_CONFIG.workingHours.map((wh) => (
                <p key={wh.days}>
                  {wh.days}: {wh.hours}
                </p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <a
                href={STUDIO_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6BA8A] hover:underline"
              >
                Google Maps →
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6BA8A] hover:underline"
              >
                WhatsApp →
              </a>
            </div>
          </div>
        </div>

        {/* Copyright & Demo Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8C4B8]">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. Kudasan, Gandhinagar, Gujarat.
          </p>
          <p>
            Business Presentation Demo · Sample projects and testimonials shown for illustration until studio photography is added.
          </p>
        </div>
      </div>
    </footer>
  );
}
