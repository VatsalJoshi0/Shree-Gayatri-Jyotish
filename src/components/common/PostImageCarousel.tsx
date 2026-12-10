import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PostImage } from '../../types/models';
import { LazyImage } from './LazyImage';

interface PostImageCarouselProps {
  images: PostImage[];
  altBase: string;
  aspectClass?: string;
  imageWidth?: number;
  onImageClick?: (url: string) => void;
}

export function PostImageCarousel({
  images,
  altBase,
  aspectClass = 'aspect-[16/10]',
  imageWidth = 900,
  onImageClick,
}: PostImageCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIndex && idx >= 0 && idx < images.length) {
      setActiveIndex(idx);
    }
  };

  const scrollToIndex = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(idx, images.length - 1));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  return (
    <div className="relative group select-none overflow-hidden rounded-2xl border border-gold/30 bg-ivory-muted">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
      >
        {images.map((img, idx) => (
          <div
            key={img.publicId || idx}
            className={`w-full shrink-0 snap-center ${aspectClass} bg-ivory-muted`}
          >
            {onImageClick ? (
              <button
                type="button"
                onClick={() => onImageClick(img.url)}
                className="w-full h-full block"
                aria-label={`${altBase} ${idx + 1}`}
              >
                <LazyImage
                  src={img.url}
                  alt={`${altBase} ${idx + 1}`}
                  width={imageWidth}
                  className="w-full h-full object-cover"
                />
              </button>
            ) : (
              <LazyImage
                src={img.url}
                alt={`${altBase} ${idx + 1}`}
                width={imageWidth}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          {/* Instagram-style 1/N counter */}
          <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
            {activeIndex + 1} / {images.length}
          </div>

          {/* Desktop prev/next arrows */}
          {activeIndex > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                scrollToIndex(activeIndex - 1);
              }}
              aria-label="Previous photo"
              className="hidden sm:flex absolute left-2.5 top-1/2 -translate-y-1/2 h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75 transition-opacity opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          {activeIndex < images.length - 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                scrollToIndex(activeIndex + 1);
              }}
              aria-label="Next photo"
              className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75 transition-opacity opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {/* Dot indicators */}
          <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5 pointer-events-none">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex ? 'w-4 bg-white shadow' : 'w-1.5 bg-white/60'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
