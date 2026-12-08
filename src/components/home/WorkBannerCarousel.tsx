import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { WorkBanner } from '../../types/models';
import { getOptimizedImageUrl } from '../../utils/cloudinaryUpload';
import { getServiceWhatsAppUrl } from '../../utils/whatsapp';

interface WorkBannerCarouselProps {
  banners: WorkBanner[];
}

const AUTO_ADVANCE_MS = 4500;

export function WorkBannerCarousel({ banners }: WorkBannerCarouselProps) {
  const { lang } = useLanguage();
  const activeBanners = banners.filter(
    (b) => b.isActive !== false && Boolean(b.imageUrl?.trim())
  );
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = activeBanners.length;
  const safeIndex = count > 0 ? index % count : 0;

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [count, isPaused, safeIndex]);

  if (count === 0) return null;

  const current = activeBanners[safeIndex];
  const currentTitle =
    lang === 'gu'
      ? current.titleGu
      : current.titleEn?.trim() || current.titleGu;

  const goPrev = () => setIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setIndex((prev) => (prev + 1) % count);

  return (
    <section
      className="mx-auto max-w-6xl px-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-maroon">
            {lang === 'gu' ? 'અમારા મુખ્ય કાર્યો અને વિધિઓ' : 'Our Rituals & Expertise'}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
            {lang === 'gu'
              ? 'શાસ્ત્રોક્ત પૂજન, યજ્ઞ, વાસ્તુ અને જ્યોતિષ કાર્યોની ઝલક'
              : 'Highlights of our Vedic rituals, yagnas, Vastu & astrology services'}
          </p>
        </div>

        {/* Category Quick Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
          {activeBanners.map((b, i) => {
            const pillTitle = lang === 'gu' ? b.titleGu : b.titleEn?.trim() || b.titleGu;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                  i === safeIndex
                    ? 'bg-maroon text-white border-maroon'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-maroon'
                }`}
              >
                {pillTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Banner Frame with Fade-In / Fade-Out Crossfade */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="relative grid bg-ivory-warm overflow-hidden">
          {activeBanners.map((banner, i) => {
            const isCurrent = i === safeIndex;
            const slideTitle =
              lang === 'gu'
                ? banner.titleGu
                : banner.titleEn?.trim() || banner.titleGu;

            return (
              <div
                key={banner.id}
                aria-hidden={!isCurrent}
                className={`col-start-1 row-start-1 transition-opacity duration-700 ease-in-out ${
                  isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img
                  src={getOptimizedImageUrl(banner.imageUrl, 1280)}
                  alt={slideTitle}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="w-full h-auto max-h-[420px] object-contain mx-auto block"
                />
              </div>
            );
          })}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous banner"
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next banner"
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-stone-100 bg-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-sm font-semibold text-maroon truncate">
                {currentTitle}
              </span>
              <span className="text-xs text-stone-400 shrink-0">
                ({safeIndex + 1}/{count})
              </span>
            </div>

            {count > 1 && (
              <div className="hidden sm:flex items-center gap-1.5" aria-label="Banner slides">
                {activeBanners.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === safeIndex
                        ? 'w-5 bg-maroon'
                        : 'w-2 bg-stone-300 hover:bg-stone-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <a
            href={getServiceWhatsAppUrl(currentTitle, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {lang === 'gu' ? 'WhatsApp પર પૂછપરછ કરો' : 'Inquire on WhatsApp'}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
