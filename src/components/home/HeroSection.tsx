import { MapPin, MessageCircle, Phone, Share2, UserPlus } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { UI_TEXT, t } from '../../data/translations';
import { useCallModal } from '../../context/CallModalContext';
import { useLanguage } from '../../context/LanguageContext';
import type { SiteSettings } from '../../types/models';
import { downloadVCard } from '../../utils/vcard';
import { getGeneralWhatsAppUrl, getShareWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../common/BrandLogo';

interface HeroSectionProps {
  settings?: SiteSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const { lang } = useLanguage();
  const { openCallModal } = useCallModal();

  const tagline =
    lang === 'gu'
      ? settings?.taglineGu || BUSINESS_INFO.taglineGu
      : settings?.taglineEn || BUSINESS_INFO.taglineEn;
  const address =
    lang === 'gu'
      ? settings?.addressGu || BUSINESS_INFO.addressGu
      : settings?.addressEn || BUSINESS_INFO.addressEn;
  const mapsUrl = settings?.mapsUrl || BUSINESS_INFO.mapsUrl;

  const handleShare = async () => {
    const shareUrl = window.location.origin;
    const title =
      lang === 'gu'
        ? `${BUSINESS_INFO.orgFullNameGu} — ${tagline} (${BUSINESS_INFO.shortLocationGu})`
        : `${BUSINESS_INFO.orgFullNameEn} — ${tagline} (${BUSINESS_INFO.shortLocationEn})`;

    if (navigator.share) {
      try {
        await navigator.share({ title, text: title, url: shareUrl });
        return;
      } catch {
        // Fallback to WhatsApp share
      }
    }
    window.open(getShareWhatsAppUrl(title, shareUrl), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-ivory-warm/70 pt-6 pb-8 sm:pt-10 sm:pb-12 border-b border-stone-200/80">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <div className="flex justify-center mb-4">
          <div className="rounded-full p-1 border border-gold/60 bg-ivory shadow-sm">
            <BrandLogo
              variant="color"
              className="h-36 w-36 sm:h-44 sm:w-44 rounded-full bg-ivory object-contain p-1"
            />
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl font-semibold text-maroon tracking-tight">
          {lang === 'gu' ? BUSINESS_INFO.orgFullNameGu : BUSINESS_INFO.orgFullNameEn}
        </h1>
        <p className="mt-1.5 text-base sm:text-xl font-medium text-saffron-dark">
          {tagline}
        </p>

        <p className="mt-2 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-stone-600 font-medium">
          <MapPin className="h-4 w-4 text-maroon shrink-0" />
          <span>{address}</span>
        </p>

        {/* 5 Primary Quick Actions */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 max-w-3xl mx-auto">
          <button
            type="button"
            onClick={openCallModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-maroon-dark active:scale-[0.98] transition-all"
          >
            <Phone className="h-4 w-4" />
            <span>{t(UI_TEXT.actions.call, lang)}</span>
          </button>

          <a
            href={getGeneralWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 active:scale-[0.98] transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t(UI_TEXT.actions.whatsapp, lang)}</span>
          </a>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-saffron px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-saffron-dark active:scale-[0.98] transition-all"
          >
            <MapPin className="h-4 w-4" />
            <span>{t(UI_TEXT.actions.directions, lang)}</span>
          </a>

          <button
            type="button"
            onClick={() => downloadVCard(undefined, settings?.astrologers, settings)}
            className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-maroon shadow-sm hover:bg-ivory-warm active:scale-[0.98] transition-all"
          >
            <UserPlus className="h-4 w-4 text-saffron" />
            <span>{t(UI_TEXT.actions.saveContact, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-maroon shadow-sm hover:bg-ivory-warm active:scale-[0.98] transition-all"
          >
            <Share2 className="h-4 w-4 text-maroon" />
            <span>{t(UI_TEXT.actions.share, lang)}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
