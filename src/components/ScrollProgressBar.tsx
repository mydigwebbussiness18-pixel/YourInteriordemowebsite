import { memo, useEffect, useRef } from 'react';

export const ScrollProgressBar = memo(function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const bar = barRef.current;
      if (!bar) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      const maxScroll = Math.max(0, docHeight - window.innerHeight);

      let progress = 0;
      if (maxScroll > 0) {
        if (maxScroll - scrollTop <= 1.5) {
          progress = 1;
        } else {
          progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
        }
      }

      bar.style.transform = `scale3d(${progress}, 1, 1)`;
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.documentElement);
      if (document.body) {
        resizeObserver.observe(document.body);
      }
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-[#162A22]/12"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#6E503D] via-[#C4A46D] to-[#D6BA8A] shadow-[0_1px_6px_rgba(196,164,109,0.45)] transition-transform duration-100 ease-out will-change-transform"
        style={{ transform: 'scale3d(0, 1, 1)' }}
      />
    </div>
  );
});
