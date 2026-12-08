import { MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { UI_TEXT, t } from '../../data/translations';
import { useCallModal } from '../../context/CallModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { getGeneralWhatsAppUrl, getShareWhatsAppUrl } from '../../utils/whatsapp';

export function MobileBottomBar() {
  const { lang } = useLanguage();
  const { openCallModal } = useCallModal();

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/card`;
    const title =
      lang === 'gu'
        ? `${BUSINESS_INFO.orgNameGu} — ${BUSINESS_INFO.taglineGu}`
        : `${BUSINESS_INFO.orgNameEn} — ${BUSINESS_INFO.taglineEn}`;

    if (navigator.share) {
      try {
        await navigator.share({ title, text: title, url: shareUrl });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    window.open(getShareWhatsAppUrl(title, shareUrl), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-gold/40 bg-ivory/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-4 divide-x divide-gold/25">
        <button
          type="button"
          onClick={openCallModal}
          className="flex flex-col items-center justify-center py-2.5 text-maroon active:bg-ivory-warm"
        >
          <Phone className="h-5 w-5 text-maroon" />
          <span className="mt-1 text-[11px] font-bold">{t(UI_TEXT.actions.call, lang)}</span>
        </button>

        <a
          href={getGeneralWhatsAppUrl(lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-emerald-700 active:bg-ivory-warm"
        >
          <MessageCircle className="h-5 w-5 text-emerald-600" />
          <span className="mt-1 text-[11px] font-bold">{t(UI_TEXT.actions.whatsapp, lang)}</span>
        </a>

        <a
          href={BUSINESS_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-saffron-dark active:bg-ivory-warm"
        >
          <MapPin className="h-5 w-5 text-saffron" />
          <span className="mt-1 text-[11px] font-bold">
            {t(UI_TEXT.actions.locationShort, lang)}
          </span>
        </a>

        <button
          type="button"
          onClick={handleShare}
          className="flex flex-col items-center justify-center py-2.5 text-stone-700 active:bg-ivory-warm"
        >
          <Share2 className="h-5 w-5 text-maroon" />
          <span className="mt-1 text-[11px] font-bold">{t(UI_TEXT.actions.share, lang)}</span>
        </button>
      </div>
    </div>
  );
}
