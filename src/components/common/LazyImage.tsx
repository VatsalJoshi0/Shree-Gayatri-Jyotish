import { useState } from 'react';
import { getOptimizedImageUrl } from '../../utils/cloudinaryUpload';

interface LazyImageProps {
  src: string;
  alt: string;
  width?: number;
  className?: string;
  onClick?: () => void;
}

export function LazyImage({
  src,
  alt,
  width = 800,
  className = 'w-full h-full object-cover',
  onClick,
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const optimizedSrc = getOptimizedImageUrl(src, width);

  return (
    <div className="relative overflow-hidden bg-ivory-muted w-full h-full">
      {!loaded && <div className="absolute inset-0 animate-pulse bg-ivory-muted" />}
      <img
        src={optimizedSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onClick={onClick}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
