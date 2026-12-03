import { CSSProperties, memo, useState } from 'react';
import { IMAGE_MANIFEST } from '../config/imageManifest';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  priority?: boolean;
  useFullRes?: boolean;
  draggable?: boolean;
  onErrorFallbackText?: string;
}

export const OptimizedImage = memo(function OptimizedImage({
  src,
  alt,
  className = '',
  style,
  sizes,
  priority = false,
  useFullRes = false,
  draggable = true,
  onErrorFallbackText,
}: OptimizedImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(priority);

  const meta = IMAGE_MANIFEST[src];
  const resolvedSizes =
    sizes ||
    (priority || useFullRes
      ? '100vw'
      : '(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 33vw');

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#162A22] to-[#1F3B30] flex items-center justify-center p-4 text-center text-xs text-[#E2DACB] ${className}`}
        style={style}
      >
        <span>{onErrorFallbackText || alt}</span>
      </div>
    );
  }

  if (!meta) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={draggable}
        onError={() => setFailed(true)}
        className={className}
        style={style}
      />
    );
  }

  const lqipStyle: CSSProperties = !loaded
    ? {
        backgroundImage: `url("${meta.lqip}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        ...style,
      }
    : style || {};

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={meta.avifSrcSet} sizes={resolvedSizes} />
      <source type="image/webp" srcSet={meta.webpSrcSet} sizes={resolvedSizes} />
      <img
        src={useFullRes ? src : meta.fallbackWebp}
        alt={alt}
        width={meta.width}
        height={meta.height}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={draggable}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={className}
        style={lqipStyle}
      />
    </picture>
  );
});
