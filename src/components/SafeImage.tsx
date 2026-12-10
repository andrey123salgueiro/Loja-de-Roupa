import { useState } from 'react';
import { STORE_CONFIG } from '../config/store';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  transformOrigin?: string;
  scaleClass?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  transformOrigin,
  scaleClass = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(loading === 'eager');

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-brand-surface p-6 text-center ${className}`}
      >
        <span className="font-display text-xs tracking-[0.22em] text-brand-muted uppercase">
          {STORE_CONFIG.brand.name}
        </span>
        <span className="mt-2 max-w-[18ch] text-xs text-brand-muted">{alt}</span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-brand-surface">
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        style={{
          objectPosition,
          ...(transformOrigin ? { transformOrigin } : {}),
        }}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${scaleClass} ${className}`}
      />
    </div>
  );
}
