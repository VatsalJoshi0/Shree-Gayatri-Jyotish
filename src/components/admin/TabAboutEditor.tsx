import { useEffect, useState, type FormEvent } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { RotateCcw, Save } from 'lucide-react';
import { db } from '../../config/firebase';
import { DEFAULT_ABOUT } from '../../data/businessInfo';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAboutContent } from '../../hooks/useFirestoreData';

export function TabAboutEditor() {
  const { lang } = useLanguage();
  const { user } = useAuth();
  const { about, loading, reload } = useAboutContent();

  const [aboutGu, setAboutGu] = useState(about.aboutGu);
  const [aboutEn, setAboutEn] = useState(about.aboutEn);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setAboutGu(about.aboutGu);
    setAboutEn(about.aboutEn);
  }, [about]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setStatus(null);
    try {
      setSaving(true);
      await setDoc(doc(db, 'site_content', 'about'), {
        aboutGu: aboutGu.trim(),
        aboutEn: aboutEn.trim(),
        updatedAt: serverTimestamp(),
        updatedBy: user?.email || 'admin',
      });
      await reload();
      setStatus({
        type: 'ok',
        text:
          lang === 'gu'
            ? 'અમારા વિશેની માહિતી સફળતાપૂર્વક સેવ થઈ ગઈ!'
            : 'About section saved successfully!',
      });
    } catch (err) {
      setStatus({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to save About content.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefault = () => {
    setAboutGu(DEFAULT_ABOUT.aboutGu);
    setAboutEn(DEFAULT_ABOUT.aboutEn);
    setStatus(null);
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-maroon">
            {lang === 'gu' ? 'અમારા વિશે (About Us) ફેરફાર' : 'Edit About Us Section'}
          </h2>
          <p className="text-xs text-stone-600">
            {lang === 'gu'
              ? 'અહીં કરેલ ફેરફાર હોમ પેજ અને "અમારા વિશે" પેજ પર તરત દેખાશે.'
              : 'Updates appear live on Home and About pages.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDefault}
          className="inline-flex items-center gap-1.5 rounded-xl border border-gold/60 bg-ivory-warm px-3 py-2 text-xs font-bold text-maroon hover:bg-ivory-muted"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{lang === 'gu' ? 'મૂળ લખાણ લાવો' : 'Reset to Default'}</span>
        </button>
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-ivory-warm animate-pulse" />
      ) : (
        <>
          <div>
            <label className="block text-sm font-bold text-maroon mb-1.5">
              ગુજરાતી લખાણ (Gujarati About Text) *
            </label>
            <textarea
              required
              rows={7}
              value={aboutGu}
              onChange={(e) => setAboutGu(e.target.value)}
              className="w-full rounded-2xl border border-gold/50 bg-ivory p-4 text-sm sm:text-base text-stone-900 leading-relaxed focus:border-maroon focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-maroon mb-1.5">
              English About Text (Optional Translation)
            </label>
            <textarea
              rows={6}
              value={aboutEn}
              onChange={(e) => setAboutEn(e.target.value)}
              className="w-full rounded-2xl border border-gold/50 bg-ivory p-4 text-sm sm:text-base text-stone-900 leading-relaxed focus:border-maroon focus:outline-none"
            />
          </div>
        </>
      )}

      {status && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-semibold ${
            status.type === 'ok'
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}
        >
          {status.text}
        </div>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-6 py-3.5 text-base font-bold text-white shadow-md hover:bg-maroon-dark disabled:opacity-50"
      >
        <Save className="h-5 w-5" />
        <span>
          {saving
            ? lang === 'gu'
              ? 'સેવ થઈ રહ્યું છે...'
              : 'Saving...'
            : lang === 'gu'
            ? 'ફેરફાર સેવ કરો (Save)'
            : 'Save Changes'}
        </span>
      </button>
    </form>
  );
}
