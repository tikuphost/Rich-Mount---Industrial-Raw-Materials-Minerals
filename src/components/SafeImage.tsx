import React, { useState, useEffect } from 'react';
import { Mountain } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

/**
 * Resolves local `/assets/...` and `/uploads/...` paths cleanly across root domains (Hostinger)
 * and subpath deployments (GitHub Pages `https://<user>.github.io/<repo>/`).
 */
export function resolveAssetSrc(src?: string): string | undefined {
  if (!src) return src;
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:') ||
    src.startsWith('blob:')
  ) {
    return src;
  }
  const base = import.meta.env.BASE_URL || './';
  if (src.startsWith('/')) {
    return `${base.replace(/\/$/, '')}/${src.slice(1)}`;
  }
  return src;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  decoding = 'async',
  ...rest
}) => {
  const resolvedSrc = resolveAssetSrc(src);
  const [hasError, setHasError] = useState(false);

  // Reset error flag whenever the image source updates (e.g., after a new upload)
  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3A2B25] via-[#5D3D30] to-[#314832] text-[#F3EDE4] p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Rich-Mount industrial image'}
      >
        <Mountain className="w-8 h-8 text-[#C18A3D] mb-2" />
        <span className="text-xs font-semibold tracking-wide text-white/90 line-clamp-2 max-w-[85%]">
          {fallbackTitle || alt || 'Rich-Mount Minerals'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
