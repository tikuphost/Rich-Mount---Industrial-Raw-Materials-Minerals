import React, { useState } from 'react';
import { Mountain } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#093c23] via-[#0e4f2f] to-[#052616] text-emerald-100 p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Rich-Mount industrial image'}
      >
        <Mountain className="w-8 h-8 text-lime-400/80 mb-2" />
        <span className="text-xs font-semibold tracking-wide text-white/90 line-clamp-2 max-w-[85%]">
          {fallbackTitle || alt || 'Rich-Mount Minerals'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
