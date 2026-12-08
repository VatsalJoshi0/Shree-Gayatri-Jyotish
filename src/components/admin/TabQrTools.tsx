import { useEffect, useState } from 'react';
import { Download, ExternalLink, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useLanguage } from '../../context/LanguageContext';
import { downloadBrandedQrPng, generateQrDataUrl } from '../../utils/qrExport';

export function TabQrTools() {
  const { lang } = useLanguage();
  const [cardQr, setCardQr] = useState('');
  const [reviewQr, setReviewQr] = useState('');

  const cardUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/card`
      : 'https://shreegayatrijyotish.vercel.app/card';
  const reviewUrl = BUSINESS_INFO.googleReviewUrl;

  useEffect(() => {
    generateQrDataUrl(cardUrl, { width: 320 }).then(setCardQr).catch(() => {});
    generateQrDataUrl(reviewUrl, { width: 320 }).then(setReviewQr).catch(() => {});
  }, [cardUrl, reviewUrl]);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        {/* Card QR */}
        <div className="rounded-2xl border border-gold/50 bg-ivory p-5 text-center space-y-3">
          <h3 className="text-base font-bold text-maroon">
            {lang === 'gu' ? 'ડિજિટલ સ્માર્ટ કાર્ડ QR (/card)' : 'Digital Smart Card QR (/card)'}
          </h3>
          <p className="text-xs text-stone-600">
            {lang === 'gu'
              ? 'NFC કાર્ડ અથવા વિઝિટિંગ કાર્ડ પ્રિન્ટિંગ માટે આ QR કોડ ડાઉનલોડ કરો.'
              : 'Print this QR on your physical NFC / visiting cards.'}
          </p>
          {cardQr && (
            <img
              src={cardQr}
              alt="Smart Card QR"
              className="mx-auto h-44 w-44 rounded-xl border border-gold/40 bg-white p-2"
            />
          )}
          <p className="text-[11px] text-stone-500 break-all">{cardUrl}</p>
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
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-4 py-3 text-sm font-bold text-white hover:bg-maroon-dark"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'gu' ? 'ઉચ્ચ ગુણવત્તા PNG ડાઉનલોડ કરો' : 'Download High-Res PNG'}</span>
          </button>
        </div>

        {/* Google Maps / Review QR */}
        <div className="rounded-2xl border border-gold/50 bg-ivory p-5 text-center space-y-3">
          <h3 className="text-base font-bold text-maroon">
            {lang === 'gu'
              ? 'Google મેપ અને રિવ્યુ QR'
              : 'Google Maps & Review QR'}
          </h3>
          <p className="text-xs text-stone-600">
            {lang === 'gu'
              ? 'કાઉન્ટર સ્ટેન્ડી અથવા Google Review કાર્ડ પ્રિન્ટિંગ માટે.'
              : 'Use for desk standee or physical Google Review cards.'}
          </p>
          {reviewQr && (
            <img
              src={reviewQr}
              alt="Google Maps & Review QR"
              className="mx-auto h-44 w-44 rounded-xl border border-gold/40 bg-white p-2"
            />
          )}
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-saffron-dark hover:underline"
          >
            <span>{lang === 'gu' ? 'Google લિંક ચકાસો' : 'Test Google Link'}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <button
            type="button"
            onClick={() =>
              void downloadBrandedQrPng({
                targetUrl: reviewUrl,
                filename: 'Shree_Gayatri_Jyotish_GoogleReview_QR.png',
                title: BUSINESS_INFO.orgNameGu,
                subtitle: 'Google લોકેશન અને રિવ્યુ — Scan QR',
              })
            }
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-saffron px-4 py-3 text-sm font-bold text-white hover:bg-saffron-dark"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'gu' ? 'Review QR PNG ડાઉનલોડ કરો' : 'Download Review QR PNG'}</span>
          </button>
        </div>
      </div>

      {/* Phase 2 Placeholder Notice */}
      <div className="rounded-2xl border border-dashed border-gold bg-ivory-warm p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-maroon shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-maroon/10 px-2.5 py-0.5 text-[11px] font-bold text-maroon mb-1">
              Phase 2 Roadmap
            </span>
            <h4 className="text-sm sm:text-base font-bold text-maroon">
              {lang === 'gu'
                ? 'તહેવાર પોસ્ટ્સ (Festival Posts) — આગામી અપડેટમાં'
                : 'Automated Festival Posts — Coming in Phase 2'}
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              {lang === 'gu'
                ? 'Firestore માં festival_posts કલેક્શન અને હોમ પેજ બેનર સ્લોટ પહેલેથી તૈયાર રાખવામાં આવ્યો છે. બીજા તબક્કામાં અહીંથી સીધી તહેવારની શુભેચ્છા પોસ્ટ્સ ઉમેરી શકાશે.'
                : 'The festival_posts Firestore schema and conditional homepage banner slot are already wired. Automated festival creative management will be unlocked here in Phase 2.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
