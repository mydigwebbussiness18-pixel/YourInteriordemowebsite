import { ReactNode, Suspense, useEffect, useRef, useState } from 'react';

interface DeferredSectionProps {
  anchorId?: string;
  children: ReactNode;
  minHeight?: string;
  rootMargin?: string;
  forceMount?: boolean;
  bgClassName?: string;
}

export function DeferredSection({
  anchorId,
  children,
  minHeight = '420px',
  rootMargin = '650px 0px',
  forceMount = false,
  bgClassName = 'bg-[#F7F4EE]',
}: DeferredSectionProps) {
  const [shouldRender, setShouldRender] = useState(forceMount);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (forceMount) {
      setShouldRender(true);
    }
  }, [forceMount]);

  useEffect(() => {
    if (shouldRender) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender, rootMargin]);

  const fallbackBlock = (
    <div
      className={`w-full ${bgClassName}`}
      style={{ minHeight }}
      aria-busy="true"
    />
  );

  if (!shouldRender) {
    return (
      <div id={anchorId} ref={hostRef}>
        {fallbackBlock}
      </div>
    );
  }

  return <Suspense fallback={fallbackBlock}>{children}</Suspense>;
}
