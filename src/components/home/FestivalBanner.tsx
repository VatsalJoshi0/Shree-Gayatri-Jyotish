import { Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { FestivalPost } from '../../types/models';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

interface FestivalBannerProps {
  festival: FestivalPost | null;
}

/**
 * Reserved Phase 2 slot: auto-renders only when an active festival_posts
 * document falls within today's date window. Renders nothing otherwise.
 */
export function FestivalBanner({ festival }: FestivalBannerProps) {
  const { lang } = useLanguage();
  if (!festival) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-4">
      <div className="relative overflow-hidden rounded-2xl border-2 border-gold bg-gradient-to-r from-maroon via-maroon-dark to-matte p-4 sm:p-5 text-white shadow-gold">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            {festival.imageUrl ? (
              <img
                src={festival.imageUrl}
                alt={festival.festivalName}
                className="h-14 w-14 rounded-xl object-cover border border-gold/60 shrink-0"
                loading="lazy"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/20 text-gold shrink-0">
                <Sparkles className="h-6 w-6" />
              </div>
            )}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gold-light">
                {festival.festivalName}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {lang === 'gu' ? festival.titleGu : festival.titleEn || festival.titleGu}
              </h2>
            </div>
          </div>

          <a
            href={getGeneralWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-saffron px-4 py-2 text-xs sm:text-sm font-bold text-white shadow hover:bg-saffron-dark transition-colors"
          >
            {lang === 'gu'
              ? festival.ctaTextGu || 'શુભેચ્છા / પરામર્શ'
              : festival.ctaTextEn || 'Book Puja / Consult'}
          </a>
        </div>
      </div>
    </section>
  );
}
