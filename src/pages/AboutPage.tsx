import { ExternalLink, MapPin, MessageCircle, Phone, Star, User } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { UI_TEXT, t } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useAboutContent, useSiteSettings } from '../hooks/useFirestoreData';
import { getOptimizedImageUrl } from '../utils/cloudinaryUpload';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from '../components/common/BrandLogo';

export function AboutPage() {
  const { lang } = useLanguage();
  const { about, loading } = useAboutContent();
  const { settings } = useSiteSettings();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      {/* Header + About Text */}
      <section className="rounded-3xl border border-gold/40 bg-white p-6 sm:p-8 shadow-sacred">
        <div className="flex flex-col sm:flex-row items-center gap-5 mb-6">
          <BrandLogo
            variant="color"
            className="h-24 w-24 rounded-full border-2 border-gold/50 bg-ivory-warm p-1 object-contain shrink-0"
          />
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-bold text-maroon">
              {lang === 'gu' ? BUSINESS_INFO.orgFullNameGu : BUSINESS_INFO.orgFullNameEn}
            </h1>
            <p className="text-sm sm:text-base font-semibold text-saffron-dark mt-1">
              {lang === 'gu' ? BUSINESS_INFO.taglineGu : BUSINESS_INFO.taglineEn}
            </p>
            <p className="text-xs sm:text-sm text-stone-600 mt-1 flex items-center justify-center sm:justify-start gap-1.5">
              <MapPin className="h-4 w-4 text-maroon shrink-0" />
              <span>{lang === 'gu' ? BUSINESS_INFO.addressGu : BUSINESS_INFO.addressEn}</span>
            </p>
          </div>
        </div>

        <div className="gold-divider my-5" />

        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-4 bg-ivory-muted rounded w-full" />
            <div className="h-4 bg-ivory-muted rounded w-5/6" />
            <div className="h-4 bg-ivory-muted rounded w-4/6" />
          </div>
        ) : (
          <p className="text-base sm:text-lg leading-relaxed text-stone-800 whitespace-pre-line">
            {lang === 'gu' ? about.aboutGu : about.aboutEn}
          </p>
        )}
      </section>

      {/* 3 Astrologers Contact Cards */}
      <section>
        <h2 className="text-xl sm:text-2xl font-bold text-maroon mb-4">
          {lang === 'gu' ? 'અમારા માર્ગદર્શક પંડિતશ્રીઓ' : 'Our Guiding Astrologers'}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {settings.astrologers.map((astro) => {
            const name = lang === 'gu' ? astro.nameGu : astro.nameEn?.trim() || astro.nameGu;
            const role = lang === 'gu' ? astro.roleGu : astro.roleEn?.trim() || astro.roleGu;

            return (
              <div
                key={astro.id}
                className="rounded-2xl border border-gold/40 bg-white overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-ivory-warm overflow-hidden border-b border-stone-100 flex items-center justify-center">
                    {astro.photoUrl?.trim() ? (
                      <img
                        src={getOptimizedImageUrl(astro.photoUrl, 500)}
                        alt={name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <User className="h-14 w-14 text-maroon/35" />
                    )}
                  </div>
                  <div className="p-5 pb-0">
                    <span className="inline-block rounded-full bg-ivory-warm border border-gold/40 px-2.5 py-0.5 text-[11px] font-bold text-saffron-dark mb-2">
                      {astro.isPrimaryWhatsApp
                        ? lang === 'gu'
                          ? 'કૉલ અને મુખ્ય WhatsApp'
                          : 'Call & Primary WhatsApp'
                        : lang === 'gu'
                        ? 'પરામર્શ અને કર્મકાંડ'
                        : 'Consultation & Rituals'}
                    </span>
                    <h3 className="text-lg font-bold text-maroon">{name}</h3>
                    {role && (
                      <p className="text-xs sm:text-sm text-stone-600 mt-1">{role}</p>
                    )}
                    <p className="mt-3 text-base font-bold text-stone-900 tracking-wide">
                      {astro.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-4 flex flex-wrap gap-2">
                  <a
                    href={`tel:${astro.phoneRaw}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-maroon px-4 py-2.5 text-sm font-bold text-white hover:bg-maroon-dark transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{t(UI_TEXT.actions.call, lang)}</span>
                  </a>
                  {astro.isPrimaryWhatsApp && (
                    <a
                      href={getGeneralWhatsAppUrl(lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Location Map & Google Review */}
      <section className="rounded-3xl border border-gold/40 bg-white p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-bold text-maroon">
              {lang === 'gu' ? 'કાર્યાલયનું સરનામું અને લોકેશન' : 'Office Address & Map'}
            </h2>
            <p className="text-sm text-stone-600 mt-0.5">
              {lang === 'gu' ? BUSINESS_INFO.addressGu : BUSINESS_INFO.addressEn}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-saffron px-4 py-2.5 text-sm font-bold text-white hover:bg-saffron-dark transition-colors"
            >
              <MapPin className="h-4 w-4" />
              <span>{t(UI_TEXT.actions.directions, lang)}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={BUSINESS_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-gold bg-ivory-warm px-4 py-2.5 text-sm font-bold text-maroon hover:bg-ivory-muted transition-colors"
            >
              <Star className="h-4 w-4 text-saffron fill-gold" />
              <span>{t(UI_TEXT.actions.leaveReview, lang)}</span>
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gold/30 aspect-[16/9] sm:aspect-[21/9] bg-ivory-muted">
          <iframe
            title="Shree Gayatri Jyotish Delvada Location Map"
            src={`https://maps.google.com/maps?q=${BUSINESS_INFO.mapsEmbedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
            loading="lazy"
            className="w-full h-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
