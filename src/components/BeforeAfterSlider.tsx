import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MoveHorizontal, Maximize2, X } from 'lucide-react';
import { BeforeAfterItem } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getBareShellDataUrl } from '../utils/beforeShellGenerator';
import { OptimizedImage } from './OptimizedImage';

interface BeforeAfterSliderProps {
  item: BeforeAfterItem;
  aspectClass?: string;
  allowFullscreen?: boolean;
}

export const BeforeAfterSlider = memo(function BeforeAfterSlider({
  item,
  aspectClass = 'aspect-[16/10]',
  allowFullscreen = true,
}: BeforeAfterSliderProps) {
  const { t } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const loc = t.data.beforeAfter[item.id];
  const displayTitle = loc?.title || item.title;
  const displayCategory = loc?.category || item.category;
  const displayLocation = loc?.location || item.location;

  const resolvedBeforeSrc = useMemo(() => {
    if (item.beforeImage) return item.beforeImage;
    if (item.shellPreset) return getBareShellDataUrl(item.shellPreset);
    return item.afterImage;
  }, [item]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(2, Math.min(98, raw));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
      updateFromClientX(e.clientX);
    },
    [updateFromClientX]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    },
    [isDragging, updateFromClientX]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isDragging) {
        e.currentTarget.releasePointerCapture(e.pointerId);
        setIsDragging(false);
      }
    },
    [isDragging]
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(2, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(98, p + 4));
    }
  }, []);

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreenOpen]);

  const renderCanvas = (inModal: boolean) => (
    <div
      ref={inModal ? undefined : containerRef}
      onPointerDown={(e) => {
        if (inModal) {
          const rect = e.currentTarget.getBoundingClientRect();
          const raw = ((e.clientX - rect.left) / rect.width) * 100;
          setSliderPos(Math.max(2, Math.min(98, raw)));
          e.currentTarget.setPointerCapture(e.pointerId);
          setIsDragging(true);
        } else {
          handlePointerDown(e);
        }
      }}
      onPointerMove={(e) => {
        if (!isDragging) return;
        if (inModal) {
          const rect = e.currentTarget.getBoundingClientRect();
          const raw = ((e.clientX - rect.left) / rect.width) * 100;
          setSliderPos(Math.max(2, Math.min(98, raw)));
        } else {
          handlePointerMove(e);
        }
      }}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      role="slider"
      tabIndex={0}
      aria-label={displayTitle}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPos)}
      className={`relative w-full ${
        inModal ? 'h-[72vh] max-h-[820px]' : aspectClass
      } overflow-hidden select-none touch-none cursor-ew-resize bg-[#1E201E] focus-visible:outline-2 focus-visible:outline-[#C4A46D]`}
    >
      {/* AFTER Image (Full Base Layer) */}
      <OptimizedImage
        src={item.afterImage}
        alt={`${displayTitle} — ${t.beforeAfterSection.afterBadge}`}
        useFullRes={inModal}
        sizes={inModal ? '95vw' : '(max-width: 1024px) 95vw, 65vw'}
        draggable={false}
        style={item.afterPosition ? { objectPosition: item.afterPosition } : undefined}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* BEFORE Image (Clipped Overlay Layer) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        {item.beforeImage ? (
          <OptimizedImage
            src={resolvedBeforeSrc}
            alt={`${displayTitle} — ${t.beforeAfterSection.beforeBadge}`}
            useFullRes={inModal}
            sizes={inModal ? '95vw' : '(max-width: 1024px) 95vw, 65vw'}
            draggable={false}
            className={`w-full h-full object-cover ${
              item.flipBeforeHorizontally ? '-scale-x-100' : ''
            }`}
          />
        ) : (
          <img
            src={resolvedBeforeSrc}
            alt={`${displayTitle} — ${t.beforeAfterSection.beforeBadge}`}
            referrerPolicy="no-referrer"
            decoding="async"
            draggable={false}
            className={`w-full h-full object-cover ${
              item.flipBeforeHorizontally ? '-scale-x-100' : ''
            }`}
          />
        )}
      </div>

      {/* BEFORE Label */}
      <div className="pointer-events-none absolute top-4 left-4 bg-[#1E201E]/85 text-[#F7F4EE] px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase border border-[#F7F4EE]/20">
        {t.beforeAfterSection.beforeBadge}
      </div>

      {/* AFTER Label */}
      <div className="pointer-events-none absolute top-4 right-4 bg-[#162A22]/90 text-[#F7F4EE] px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase border border-[#D6BA8A]/40">
        {t.beforeAfterSection.afterBadge}
      </div>

      {/* Fullscreen Trigger */}
      {allowFullscreen && !inModal && (
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            setFullscreenOpen(true);
          }}
          aria-label={t.beforeAfterSection.fullscreenView}
          className="absolute bottom-4 right-4 z-20 flex items-center gap-2 bg-[#0F1D17]/88 hover:bg-[#162A22] text-[#F7F4EE] border border-[#F7F4EE]/25 px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5 text-[#D6BA8A]" />
          <span className="hidden sm:inline">{t.beforeAfterSection.fullscreenView}</span>
        </button>
      )}

      {/* Draggable Vertical Divider Line & Handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] bg-[#F7F4EE] shadow-[0_0_12px_rgba(0,0,0,0.45)]"
        style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#F7F4EE] text-[#162A22] border-2 border-[#C4A46D] shadow-lg flex items-center justify-center">
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {renderCanvas(false)}

      {fullscreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1D17]/95 flex flex-col justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={displayTitle}
        >
          <div className="max-w-6xl w-full mx-auto">
            <div className="flex items-center justify-between mb-4 text-[#F7F4EE]">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#D6BA8A]">
                  {displayCategory} · {displayLocation}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl">{displayTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label={t.beforeAfterSection.closeFullscreen}
                className="p-2.5 border border-[#F7F4EE]/25 text-[#F7F4EE] hover:bg-[#1F3B30] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderCanvas(true)}
            <p className="mt-3 text-xs sm:text-sm text-[#D6D2C9]">
              {t.beforeAfterSection.fullscreenHint}
            </p>
          </div>
        </div>
      )}
    </>
  );
});
