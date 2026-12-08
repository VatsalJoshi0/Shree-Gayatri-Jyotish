import { AlertTriangle, HardDrive, X } from 'lucide-react';
import type { PhotoQuotaStatus } from '../../config/limits';
import { useLanguage } from '../../context/LanguageContext';

interface StorageQuotaBarProps {
  quota: PhotoQuotaStatus;
  showWarningPopup: boolean;
  onDismissWarning: () => void;
  onManagePosts?: () => void;
}

export function StorageQuotaBar({
  quota,
  showWarningPopup,
  onDismissWarning,
  onManagePosts,
}: StorageQuotaBarProps) {
  const { lang } = useLanguage();

  const barColor = quota.isLimitReached
    ? 'bg-red-600'
    : quota.isWarning
    ? 'bg-saffron'
    : 'bg-emerald-600';

  const badgeClass = quota.isLimitReached
    ? 'bg-red-50 text-red-700 border-red-200'
    : quota.isWarning
    ? 'bg-amber-50 text-amber-800 border-amber-200'
    : 'bg-emerald-50 text-emerald-700 border-emerald-200';

  return (
    <>
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-maroon">
            <HardDrive className="h-4 w-4 text-saffron" />
            <span>
              {lang === 'gu'
                ? 'ફોટો અપલોડ મર્યાદા (Photo Storage)'
                : 'Photo Upload Quota'}
            </span>
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
          >
            {quota.used} / {quota.max} ({quota.percent}%)
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{ width: `${quota.percent}%` }}
          />
        </div>

        <p className="text-xs text-stone-600">
          {quota.isLimitReached
            ? lang === 'gu'
              ? 'ફોટો મર્યાદા પૂર્ણ થઈ ગઈ છે (૧૫૦/૧૫૦). નવા ફોટો અપલોડ કરવા માટે જૂની પોસ્ટ્સ અથવા ગેલેરી ફોટો ડિલીટ કરો.'
              : 'Photo limit reached (150/150). Delete old posts or gallery photos to upload new ones.'
            : quota.isWarning
            ? lang === 'gu'
              ? `તમારી મર્યાદા ${quota.percent}% ભરાઈ ગઈ છે. જરૂરી ન હોય તેવી જૂની પોસ્ટ્સ ડિલીટ કરવા વિનંતી.`
              : `Storage is ${quota.percent}% full. Consider deleting old unused posts.`
            : lang === 'gu'
            ? `તમે કુલ ${quota.max} ફોટો સુધી મફત અપલોડ કરી શકો છો.`
            : `You can upload up to ${quota.max} compressed photos on the free tier.`}
        </p>
      </div>

      {/* 75% Threshold Warning Popup */}
      {showWarningPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-amber-300 bg-white p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 text-amber-700">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 shrink-0">
                  <AlertTriangle className="h-5 w-5 text-saffron-dark" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-maroon">
                  {lang === 'gu'
                    ? 'ફોટો મર્યાદા ૭૫% થી વધુ ભરાઈ છે!'
                    : 'Photo Storage Over 75% Full'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onDismissWarning}
                className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed">
              {lang === 'gu'
                ? `તમારી વેબસાઇટની ફોટો અપલોડ મર્યાદા ${quota.percent}% (${quota.used}/${quota.max} ફોટો) ભરાઈ ગઈ છે. નવા કાર્યોના ફોટો સરળતાથી અપલોડ કરી શકાય તે માટે જરૂરી ન હોય તેવી જૂની પોસ્ટ્સ અથવા ગેલેરી ફોટો ડિલીટ કરો.`
                : `Your free photo quota is at ${quota.percent}% (${quota.used}/${quota.max} photos). Please delete old or unneeded posts/gallery photos so you have space for new uploads.`}
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              {onManagePosts && (
                <button
                  type="button"
                  onClick={() => {
                    onDismissWarning();
                    onManagePosts();
                  }}
                  className="flex-1 rounded-xl bg-maroon px-4 py-2.5 text-sm font-semibold text-white hover:bg-maroon-dark"
                >
                  {lang === 'gu' ? 'જૂની પોસ્ટ્સ જુઓ' : 'Manage Old Posts'}
                </button>
              )}
              <button
                type="button"
                onClick={onDismissWarning}
                className="flex-1 rounded-xl border border-stone-300 bg-ivory px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-ivory-warm"
              >
                {lang === 'gu' ? 'સમજાઈ ગયું' : 'Understood'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
