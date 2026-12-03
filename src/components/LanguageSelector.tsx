import { memo, useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS, LanguageCode } from '../i18n/types';

interface LanguageSelectorProps {
  variant?: 'header' | 'mobile';
  solidHeader?: boolean;
  onSelectComplete?: () => void;
}

export const LanguageSelector = memo(function LanguageSelector({
  variant = 'header',
  solidHeader = true,
  onSelectComplete,
}: LanguageSelectorProps) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open || variant !== 'header') return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, variant]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setOpen(false);
    onSelectComplete?.();
  };

  if (variant === 'mobile') {
    return (
      <div className="pt-4 pb-2 border-t border-[#1E201E]/12">
        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C7060] mb-2.5 flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-[#6E503D]" aria-hidden="true" />
          <span>{t.nav.languageLabel}</span>
        </p>
        <div
          className="grid grid-cols-3 gap-2"
          role="radiogroup"
          aria-label={t.nav.languageLabel}
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                role="radio"
                aria-checked={active}
                lang={opt.code}
                onClick={() => handleSelect(opt.code)}
                className={`py-2.5 px-1.5 text-xs font-medium border transition-colors cursor-pointer truncate ${
                  active
                    ? 'bg-[#162A22] text-[#F7F4EE] border-[#162A22]'
                    : 'bg-[#FCF9F4] text-[#1E201E] border-[#1E201E]/20 hover:border-[#162A22]'
                }`}
              >
                {opt.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const idx = LANGUAGE_OPTIONS.findIndex((o) => o.code === language);
      const nextIdx =
        e.key === 'ArrowDown'
          ? (idx + 1) % LANGUAGE_OPTIONS.length
          : (idx - 1 + LANGUAGE_OPTIONS.length) % LANGUAGE_OPTIONS.length;
      setLanguage(LANGUAGE_OPTIONS[nextIdx].code);
    }
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.languageLabel}: ${currentOption.nativeLabel}`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 h-9 sm:h-10 lg:h-auto px-2 sm:px-2.5 lg:px-3 lg:py-2.5 text-xs font-medium tracking-[0.04em] sm:tracking-[0.06em] whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
          solidHeader
            ? 'border-[#1E201E]/20 text-[#1E201E] hover:border-[#162A22] hover:bg-[#EFEAE0]'
            : 'border-[#F7F4EE]/30 text-[#F7F4EE] hover:border-[#D6BA8A] hover:bg-[#0F1D17]/60'
        }`}
      >
        <Globe
          className={`w-3.5 h-3.5 shrink-0 ${
            solidHeader ? 'text-[#6E503D]' : 'text-[#D6BA8A]'
          }`}
          aria-hidden="true"
        />
        <span lang={currentOption.code}>{currentOption.shortCode}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 mt-2 w-48 max-w-[calc(100vw-1.5rem)] bg-[#FCF9F4] text-[#1E201E] border border-[#1E201E]/18 shadow-[0_16px_40px_rgba(15,29,23,0.22)] py-1.5 z-50"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const selected = opt.code === language;
            return (
              <li key={opt.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  lang={opt.code}
                  onClick={() => handleSelect(opt.code)}
                  className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#162A22] text-[#F7F4EE]'
                      : 'text-[#1E201E] hover:bg-[#EFEAE0]'
                  }`}
                >
                  <span className="flex flex-col leading-tight">
                    <span className="text-sm font-medium">{opt.nativeLabel}</span>
                    <span
                      className={`text-[10px] tracking-[0.08em] uppercase mt-0.5 ${
                        selected ? 'text-[#D6BA8A]' : 'text-[#5C7060]'
                      }`}
                    >
                      {opt.englishLabel}
                    </span>
                  </span>
                  {selected && (
                    <Check
                      className="w-4 h-4 text-[#D6BA8A] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
