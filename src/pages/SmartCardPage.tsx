import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  ExternalLink,
  Globe,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Share2,
  Star,
  UserPlus,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { UI_TEXT, t } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useSiteSettings } from '../hooks/useFirestoreData';
import { downloadBrandedQrPng, generateQrDataUrl } from '../utils/qrExport';
import { downloadVCard } from '../utils/vcard';
import { getGeneralWhatsAppUrl, getShareWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from '../components/common/BrandLogo';
import { LanguageToggle } from '../components/common/LanguageToggle';

export function SmartCardPage() {
  const { lang } = useLanguage();
  const { settings } = useSiteSettings();
  const [qrUrl, setQrUrl] = useState<string>('');
  const [showQrModal, setShowQrModal] = useState(false);

  const cardUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/card` : 'https://shreegayatrijyotish.vercel.app/card';

  useEffect(() => {
    generateQrDataUrl(cardUrl, { width: 400, darkColor: '#121212', lightColor: '#FFFFFF' })
      .then(setQrUrl)
      .catch(() => {});
  }, [cardUrl]);

  const handleShareCard = async () => {
    const title =
      lang === 'gu'
        ? `${BUSINESS_INFO.orgNameGu} — ડિજિટલ વિઝિટિંગ કાર્ડ`
        : `${BUSINESS_INFO.orgNameEn} — Digital Smart Card`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: title, url: cardUrl });
        return;
      } catch {
        // fallback
      }
    }
    window.open(getShareWhatsAppUrl(title, cardUrl), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-matte text-ivory py-5 px-4 flex flex-col items-center">
      <div className="w-full max-w-md space-y-5">
        {/* Top Utility Strip */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-matte-card px-3 py-1.5 text-xs font-semibold text-gold-light hover:border-gold"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'gu' ? 'વેબસાઇટ ખોલો' : 'Full Website'}</span>
          </Link>
          <LanguageToggle dark />
        </div>

        {/* Main Matte Black & Gold NFC Card */}
        <div className="overflow-hidden rounded-3xl border-2 border-gold/70 bg-gradient-to-b from-matte-card via-matte to-matte-card shadow-gold">
          {/* Header Banner */}
          <div className="px-6 pt-7 pb-5 text-center border-b border-gold/25">
            <div className="mx-auto mb-3 inline-flex rounded-full p-1 bg-gradient-to-tr from-gold-dark via-gold-light to-gold">
              <BrandLogo
                variant="gold"
                className="h-28 w-28 rounded-full bg-matte object-contain p-1"
              />
            </div>
            <h1 className="text-2xl font-bold text-gold-light tracking-wide">
              {lang === 'gu' ? BUSINESS_INFO.orgFullNameGu : BUSINESS_INFO.orgFullNameEn}
            </h1>
            <p className="text-sm font-medium text-stone-200 mt-1">
              {lang === 'gu' ? BUSINESS_INFO.taglineGu : BUSINESS_INFO.taglineEn}
            </p>
            <p className="mt-2 inline-flex items-center justify-center gap-1.5 text-xs text-gold/90">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{lang === 'gu' ? BUSINESS_INFO.addressGu : BUSINESS_INFO.addressEn}</span>
            </p>
          </div>

          {/* Primary Save Contact + WhatsApp Buttons */}
          <div className="p-5 space-y-3">
            <button
              type="button"
              onClick={() => downloadVCard(cardUrl, settings.astrologers, settings)}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-gold-dark via-gold to-gold-light px-5 py-3.5 text-base font-bold text-matte shadow-lg hover:brightness-105 active:scale-[0.99] transition-all"
            >
              <UserPlus className="h-5 w-5" />
              <span>
                {lang === 'gu'
                  ? 'ફોનમાં નંબર સેવ કરો (Save Contact)'
                  : 'Save All Numbers to Contacts'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={getGeneralWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleShareCard}
                className="flex items-center justify-center gap-2 rounded-xl border border-gold/50 bg-matte-card px-4 py-3 text-sm font-bold text-gold-light hover:bg-gold/10 transition-colors"
              >
                <Share2 className="h-4 w-4" />
                <span>{t(UI_TEXT.actions.share, lang)}</span>
              </button>
            </div>
          </div>

          {/* Dynamic Astrologers Direct Call List */}
          <div className="px-5 pb-5 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-gold/80">
              {lang === 'gu' ? 'સીધો ફોન કૉલ (૧ ટૅપ)' : '1-Tap Direct Call'}
            </p>
            {settings.astrologers.map((astro) => (
              <a
                key={astro.id}
                href={`tel:${astro.phoneRaw}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-gold/25 bg-black/40 px-4 py-3 hover:border-gold/70 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">
                    {lang === 'gu' ? astro.nameGu : astro.nameEn?.trim() || astro.nameGu}
                  </p>
                  <p className="text-xs text-gold-light font-semibold mt-0.5">
                    {astro.phoneDisplay}
                    {astro.isPrimaryWhatsApp ? ' (WhatsApp)' : ''}
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon text-gold-light shrink-0">
                  <Phone className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>

          {/* Action Links Grid */}
          <div className="px-5 pb-6 grid grid-cols-2 gap-2.5">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-gold/30 bg-matte-card p-3 text-xs font-semibold text-stone-100 hover:border-gold"
            >
              <MapPin className="h-4 w-4 text-saffron shrink-0" />
              <span>{lang === 'gu' ? 'Google મેપ લોકેશન' : 'Google Maps'}</span>
            </a>

            <a
              href={BUSINESS_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-gold/30 bg-matte-card p-3 text-xs font-semibold text-stone-100 hover:border-gold"
            >
              <Star className="h-4 w-4 text-gold fill-gold shrink-0" />
              <span>{t(UI_TEXT.actions.leaveReview, lang)}</span>
            </a>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-gold/30 bg-matte-card p-3 text-xs font-semibold text-stone-100 hover:border-gold"
            >
              <Instagram className="h-4 w-4 text-pink-400 shrink-0" />
              <span>Instagram</span>
              <ExternalLink className="h-3 w-3 ml-auto text-stone-400" />
            </a>

            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="flex items-center gap-2 rounded-xl border border-gold/30 bg-matte-card p-3 text-xs font-semibold text-stone-100 hover:border-gold"
            >
              <Mail className="h-4 w-4 text-gold-light shrink-0" />
              <span className="truncate">Email</span>
            </a>
          </div>

          {/* QR Code Footer Bar */}
          <div className="border-t border-gold/25 bg-black/50 px-5 py-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowQrModal((v) => !v)}
              className="inline-flex items-center gap-2 text-xs font-bold text-gold-light hover:text-white"
            >
              <QrCode className="h-4 w-4" />
              <span>
                {showQrModal
                  ? lang === 'gu'
                    ? 'QR કોડ છુપાવો'
                    : 'Hide QR Code'
                  : lang === 'gu'
                  ? 'કાર્ડનો QR કોડ બતાવો'
                  : 'Show Card QR Code'}
              </span>
            </button>

            <Link
              to="/services"
              className="text-xs font-semibold text-stone-300 hover:text-gold-light"
            >
              {t(UI_TEXT.actions.viewAllServices, lang)} →
            </Link>
          </div>

          {showQrModal && qrUrl && (
            <div className="border-t border-gold/20 bg-white p-5 text-center text-stone-900">
              <img
                src={qrUrl}
                alt="Digital Smart Card QR Code"
                className="mx-auto h-48 w-48 rounded-xl border border-stone-200"
              />
              <p className="mt-2 text-xs font-semibold text-maroon">
                {lang === 'gu'
                  ? 'સ્કેન કરીને શ્રી ગાયત્રી જ્યોતિષ ડિજિટલ કાર્ડ ખોલો'
                  : 'Scan to open Shree Gayatri Jyotish Digital Card'}
              </p>
              <button
                type="button"
                onClick={() =>
                  void downloadBrandedQrPng({
                    targetUrl: cardUrl,
                    filename: 'Shree_Gayatri_Jyotish_SmartCard_QR.png',
                    title: BUSINESS_INFO.orgNameGu,
                    subtitle: 'ડિજિટલ વિઝિટિંગ કાર્ડ — Scan QR',
                  })
                }
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-maroon px-4 py-2 text-xs font-bold text-white hover:bg-maroon-dark"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{lang === 'gu' ? 'QR PNG ડાઉનલોડ કરો' : 'Download QR PNG'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
