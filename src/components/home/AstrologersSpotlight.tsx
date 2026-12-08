import { MessageCircle, Phone, User } from 'lucide-react';
import { UI_TEXT, t } from '../../data/translations';
import { useLanguage } from '../../context/LanguageContext';
import type { Astrologer } from '../../types/models';
import { getOptimizedImageUrl } from '../../utils/cloudinaryUpload';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

interface AstrologersSpotlightProps {
  astrologers: Astrologer[];
}

export function AstrologersSpotlight({ astrologers }: AstrologersSpotlightProps) {
  const { lang } = useLanguage();

  if (!astrologers || astrologers.length === 0) return null;

  const gridClass =
    astrologers.length === 1
      ? 'grid gap-5 max-w-md mx-auto'
      : astrologers.length === 2
      ? 'grid gap-5 md:grid-cols-2 max-w-4xl mx-auto'
      : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="mx-auto max-w-6xl px-4">
      <div className="mb-5 text-center sm:text-left">
        <h2 className="text-xl sm:text-2xl font-semibold text-maroon">
          {lang === 'gu'
            ? 'અમારા માર્ગદર્શક આચાર્ય અને શાસ્ત્રીશ્રીઓ'
            : 'Our Guiding Acharya & Shastri Jis'}
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 mt-1">
          {lang === 'gu'
            ? 'વૈદિક જ્યોતિષ, વાસ્તુશાસ્ત્ર અને શાસ્ત્રોક્ત કર્મકાંડનું વિશ્વસનીય માર્ગદર્શન'
            : 'Trusted guidance in Vedic Astrology, Vastu Shastra & Scriptural Karmakand'}
        </p>
      </div>

      <div className={gridClass}>
        {astrologers.map((astro) => {
          const name =
            lang === 'gu' ? astro.nameGu : astro.nameEn?.trim() || astro.nameGu;
          const role =
            lang === 'gu' ? astro.roleGu : astro.roleEn?.trim() || astro.roleGu;

          return (
            <article
              key={astro.id}
              className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm flex flex-col"
            >
              <div className="aspect-[4/4] bg-ivory-warm overflow-hidden border-b border-stone-100 flex items-center justify-center">
                {astro.photoUrl?.trim() ? (
                  <img
                    src={getOptimizedImageUrl(astro.photoUrl, 600)}
                    alt={name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-maroon/35 gap-2">
                    <User className="h-16 w-16" />
                  </div>
                )}
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-maroon leading-snug">
                    {name}
                  </h3>
                  {role && (
                    <p className="mt-1 text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {role}
                    </p>
                  )}
                  <p className="mt-2.5 text-sm font-semibold text-stone-900 tracking-wide">
                    {astro.phoneDisplay}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${astro.phoneRaw}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-maroon px-4 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{t(UI_TEXT.actions.call, lang)}</span>
                  </a>
                  {astro.isPrimaryWhatsApp && (
                    <a
                      href={getGeneralWhatsAppUrl(lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
