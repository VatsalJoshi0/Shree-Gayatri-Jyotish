import { useState } from 'react';
import { BUSINESS_INFO } from '../../data/businessInfo';

interface BrandLogoProps {
  variant?: 'color' | 'gold';
  className?: string;
  alt?: string;
}

/**
 * Renders logo-color.png or logo-gold.png from /public/assets/,
 * gracefully falling back to the Panchmukhi Maa Gayatri logo (logo-panchmukhi.jpg).
 */
export function BrandLogo({
  variant = 'color',
  className = 'h-16 w-16 object-contain',
  alt = BUSINESS_INFO.orgNameGu,
}: BrandLogoProps) {
  const primarySrc =
    variant === 'gold' ? BUSINESS_INFO.assets.logoGold : BUSINESS_INFO.assets.logoColor;
  const [src, setSrc] = useState<string>(primarySrc);
  const usingFallback = src === BUSINESS_INFO.assets.logoFallback;

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${usingFallback ? '!bg-[#FAF8F3]' : ''}`}
      loading="eager"
      onError={() => {
        if (src !== BUSINESS_INFO.assets.logoFallback) {
          setSrc(BUSINESS_INFO.assets.logoFallback);
        }
      }}
    />
  );
}
