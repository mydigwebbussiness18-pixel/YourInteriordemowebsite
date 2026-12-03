import { memo } from 'react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { useLanguage } from '../i18n/LanguageContext';

export const FloatingWhatsAppButton = memo(function FloatingWhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href={STUDIO_CONFIG.whatsappBaseUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.floatingWhatsapp.ariaLabel} (${STUDIO_CONFIG.phoneDisplay})`}
      className="fixed bottom-4 left-4 sm:bottom-7 sm:left-7 z-40 inline-flex items-center gap-2.5 max-w-[calc(100vw-2rem)] px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-full bg-[#162A22] hover:bg-[#1F3B30] text-[#F7F4EE] border border-[#C4A46D]/75 shadow-[0_14px_34px_rgba(15,29,23,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D6BA8A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A46D]"
    >
      <span className="w-7 h-7 rounded-full bg-[#25D366]/15 border border-[#C4A46D]/45 flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="w-4 h-4 fill-[#D6BA8A]"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.19-1.24-6.19-3.51-8.41Zm-8.45 18.35h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.89 9.89 0 0 1-1.52-5.26C2.18 6.52 6.62 2.08 12.06 2.08c2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.44-4.44 9.86-9.88 9.86Zm5.41-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F7F4EE]">
          {t.floatingWhatsapp.label}
        </span>
        <span className="hidden sm:inline text-[10px] text-[#D6BA8A] tracking-wide mt-0.5 font-mono">
          {STUDIO_CONFIG.phoneDisplay}
        </span>
      </span>
    </a>
  );
});
