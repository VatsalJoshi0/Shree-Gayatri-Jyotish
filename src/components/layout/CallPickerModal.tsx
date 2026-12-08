import { MessageCircle, Phone, X } from 'lucide-react';
import { UI_TEXT, t } from '../../data/translations';
import { useCallModal } from '../../context/CallModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteSettings } from '../../hooks/useFirestoreData';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

export function CallPickerModal() {
  const { isOpen, closeCallModal } = useCallModal();
  const { lang } = useLanguage();
  const { settings } = useSiteSettings();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
      onClick={closeCallModal}
      role="dialog"
      aria-modal="true"
      aria-label={t(UI_TEXT.actions.chooseAstrologer, lang)}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-ivory border-t-4 sm:border-2 border-gold shadow-2xl p-5 pb-7 sm:pb-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-maroon">
              {t(UI_TEXT.actions.chooseAstrologer, lang)}
            </h3>
            <p className="text-xs text-stone-600 mt-0.5">
              {lang === 'gu'
                ? 'સીધો ફોન કૉલ કરવા નંબર પર ટૅપ કરો'
                : 'Tap any astrologer to place a direct call'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCallModal}
            className="rounded-full p-2 text-stone-500 hover:bg-ivory-muted hover:text-maroon transition-colors"
            aria-label={t(UI_TEXT.actions.close, lang)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 max-h-[65vh] overflow-y-auto">
          {settings.astrologers.map((astro) => {
            const name = lang === 'gu' ? astro.nameGu : astro.nameEn?.trim() || astro.nameGu;
            const role = lang === 'gu' ? astro.roleGu : astro.roleEn?.trim() || astro.roleGu;

            return (
              <div
                key={astro.id}
                className="rounded-xl border border-gold/40 bg-white p-3.5 shadow-sm flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-bold text-maroon text-sm sm:text-base truncate">
                      {name}
                    </p>
                    {astro.isPrimaryWhatsApp && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        WhatsApp
                      </span>
                    )}
                  </div>
                  {role && <p className="text-xs text-stone-600 mt-0.5">{role}</p>}
                  <p className="text-sm font-semibold text-stone-800 mt-1 tracking-wide">
                    {astro.phoneDisplay}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {astro.isPrimaryWhatsApp && (
                    <a
                      href={getGeneralWhatsAppUrl(lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm"
                      aria-label="WhatsApp"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </a>
                  )}
                  <a
                    href={`tel:${astro.phoneRaw}`}
                    className="flex h-11 items-center gap-1.5 rounded-xl bg-maroon px-3.5 text-sm font-semibold text-white hover:bg-maroon-dark transition-colors shadow-sm"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{lang === 'gu' ? 'કૉલ' : 'Call'}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
