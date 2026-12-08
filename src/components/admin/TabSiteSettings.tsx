import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ImagePlus, Plus, RotateCcw, Save, Trash2, User } from 'lucide-react';
import { db } from '../../config/firebase';
import { isCloudinaryConfigured } from '../../config/cloudinary';
import { DEFAULT_SITE_SETTINGS } from '../../data/businessInfo';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteSettings } from '../../hooks/useFirestoreData';
import type { Astrologer, WorkBanner } from '../../types/models';
import { getOptimizedImageUrl, uploadImageToCloudinary } from '../../utils/cloudinaryUpload';

export function TabSiteSettings() {
  const { lang } = useLanguage();
  const { user } = useAuth();
  const { settings, loading, reload } = useSiteSettings();

  const [taglineGu, setTaglineGu] = useState(settings.taglineGu);
  const [taglineEn, setTaglineEn] = useState(settings.taglineEn);
  const [addressGu, setAddressGu] = useState(settings.addressGu);
  const [addressEn, setAddressEn] = useState(settings.addressEn);
  const [mapsUrl, setMapsUrl] = useState(settings.mapsUrl);
  const [googleReviewUrl, setGoogleReviewUrl] = useState(settings.googleReviewUrl);
  const [email, setEmail] = useState(settings.email);
  const [instagramUrl, setInstagramUrl] = useState(settings.instagramUrl);
  const [astrologers, setAstrologers] = useState<Astrologer[]>(settings.astrologers);
  const [banners, setBanners] = useState<WorkBanner[]>(settings.banners);

  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setTaglineGu(settings.taglineGu);
    setTaglineEn(settings.taglineEn);
    setAddressGu(settings.addressGu);
    setAddressEn(settings.addressEn);
    setMapsUrl(settings.mapsUrl);
    setGoogleReviewUrl(settings.googleReviewUrl);
    setEmail(settings.email);
    setInstagramUrl(settings.instagramUrl);
    setAstrologers(settings.astrologers);
    setBanners(settings.banners);
  }, [settings]);

  const handleAstroPhotoUpload = async (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus(null);
    try {
      setUploadingId(`astro-${id}`);
      const res = await uploadImageToCloudinary(file);
      setAstrologers((prev) =>
        prev.map((a) => (a.id === id ? { ...a, photoUrl: res.url } : a))
      );
    } catch (err) {
      setStatus({
        type: 'err',
        text: err instanceof Error ? err.message : 'Photo upload failed',
      });
    } finally {
      setUploadingId(null);
      e.target.value = '';
    }
  };

  const handleBannerUpload = async (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus(null);
    try {
      setUploadingId(`banner-${id}`);
      const res = await uploadImageToCloudinary(file);
      setBanners((prev) =>
        prev.map((b) => (b.id === id ? { ...b, imageUrl: res.url } : b))
      );
    } catch (err) {
      setStatus({
        type: 'err',
        text: err instanceof Error ? err.message : 'Banner upload failed',
      });
    } finally {
      setUploadingId(null);
      e.target.value = '';
    }
  };

  const handleAddPandit = () => {
    setStatus(null);
    const newAstro: Astrologer = {
      id: `astro-${Date.now()}`,
      nameGu: '',
      nameEn: '',
      roleGu: '',
      roleEn: '',
      phoneDisplay: '',
      phoneRaw: '',
      photoUrl: '',
      isPrimaryWhatsApp: false,
    };
    setAstrologers((prev) => [...prev, newAstro]);
  };

  const handleRemovePandit = (id: string) => {
    if (astrologers.length <= 1) {
      setStatus({
        type: 'err',
        text:
          lang === 'gu'
            ? 'ઓછામાં ઓછા એક પંડિતજી હોવા જરૂરી છે.'
            : 'At least one astrologer must remain.',
      });
      return;
    }
    setAstrologers((prev) => prev.filter((a) => a.id !== id));
    setStatus(null);
  };

  const handleAddBanner = () => {
    setStatus(null);
    const newBanner: WorkBanner = {
      id: `banner-${Date.now()}`,
      titleGu: '',
      titleEn: '',
      imageUrl: '',
      isActive: true,
    };
    setBanners((prev) => [...prev, newBanner]);
  };

  const handleRemoveBanner = (id: string) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    setStatus(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setStatus(null);

    const cleanedAstrologers = astrologers.map((a) => ({
      ...a,
      nameGu: a.nameGu.trim(),
      nameEn: a.nameEn.trim(),
      roleGu: a.roleGu.trim(),
      roleEn: a.roleEn.trim(),
      phoneDisplay: a.phoneDisplay.trim(),
      phoneRaw: a.phoneDisplay.trim().replace(/\s+/g, ''),
      photoUrl: a.photoUrl.trim(),
    }));

    if (
      cleanedAstrologers.length === 0 ||
      cleanedAstrologers.some((a) => !a.nameGu || !a.phoneDisplay)
    ) {
      setStatus({
        type: 'err',
        text:
          lang === 'gu'
            ? 'દરેક પંડિતજીનું ગુજરાતી નામ અને મોબાઈલ નંબર લખવો જરૂરી છે.'
            : 'Each astrologer must have a Gujarati name and phone number.',
      });
      return;
    }

    const cleanedBanners = banners.map((b) => ({
      ...b,
      titleGu: b.titleGu.trim(),
      titleEn: b.titleEn.trim(),
      imageUrl: b.imageUrl.trim(),
    }));

    if (cleanedBanners.some((b) => !b.imageUrl || !b.titleGu)) {
      setStatus({
        type: 'err',
        text:
          lang === 'gu'
            ? 'દરેક બેનર માટે ફોટો અને શીર્ષક આપવું જરૂરી છે (અથવા વધારાનું બેનર દૂર કરો).'
            : 'Each banner needs an image and title (or remove empty banners before saving).',
      });
      return;
    }

    try {
      setSaving(true);
      await setDoc(doc(db, 'site_content', 'settings'), {
        taglineGu: taglineGu.trim(),
        taglineEn: taglineEn.trim(),
        addressGu: addressGu.trim(),
        addressEn: addressEn.trim(),
        mapsUrl: mapsUrl.trim(),
        googleReviewUrl: googleReviewUrl.trim(),
        email: email.trim(),
        instagramUrl: instagramUrl.trim(),
        astrologers: cleanedAstrologers,
        banners: cleanedBanners,
        updatedAt: serverTimestamp(),
        updatedBy: user?.email || 'admin',
      });
      await reload();
      setStatus({
        type: 'ok',
        text:
          lang === 'gu'
            ? 'વેબસાઇટની વિગતો, પંડિતશ્રીઓ અને બેનર સફળતાપૂર્વક સેવ થઈ ગયા!'
            : 'Site settings, astrologers, and banners saved successfully!',
      });
    } catch (err) {
      setStatus({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to save site settings.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setTaglineGu(DEFAULT_SITE_SETTINGS.taglineGu);
    setTaglineEn(DEFAULT_SITE_SETTINGS.taglineEn);
    setAddressGu(DEFAULT_SITE_SETTINGS.addressGu);
    setAddressEn(DEFAULT_SITE_SETTINGS.addressEn);
    setMapsUrl(DEFAULT_SITE_SETTINGS.mapsUrl);
    setGoogleReviewUrl(DEFAULT_SITE_SETTINGS.googleReviewUrl);
    setEmail(DEFAULT_SITE_SETTINGS.email);
    setInstagramUrl(DEFAULT_SITE_SETTINGS.instagramUrl);
    setAstrologers(DEFAULT_SITE_SETTINGS.astrologers);
    setBanners(DEFAULT_SITE_SETTINGS.banners);
    setStatus(null);
  };

  if (loading) {
    return <div className="h-48 rounded-2xl bg-ivory-warm animate-pulse" />;
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-maroon">
            {lang === 'gu'
              ? 'વેબસાઇટ સેટિંગ્સ, ફોટો અને બેનર'
              : 'Site Text, Photos & Banners'}
          </h2>
          <p className="text-xs text-stone-600">
            {lang === 'gu'
              ? 'અહીંથી ટેગલાઇન, સરનામું, પંડિતજી ઉમેરવા/દૂર કરવા અને બેનર બદલી શકાશે.'
              : 'Edit tagline, address, add/remove Shastri Jis, and manage home banners live.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-ivory-warm px-3 py-2 text-xs font-semibold text-maroon hover:bg-ivory-muted"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{lang === 'gu' ? 'મૂળ વિગતો લાવો' : 'Reset Defaults'}</span>
        </button>
      </div>

      {!isCloudinaryConfigured && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
          {lang === 'gu'
            ? 'ફોટો અપલોડ કરવા Cloudinary સેટઅપ (.env) જરૂરી છે — ત્યાં સુધી તમે સીધી ફોટો URL પણ આપી શકો છો.'
            : 'Configure Cloudinary env vars for direct file uploads; you can also paste an image URL below each item.'}
        </div>
      )}

      {/* 1. General Tagline & Links */}
      <div className="rounded-2xl border border-stone-200 bg-ivory p-4 space-y-4">
        <h3 className="text-sm font-semibold text-maroon">
          {lang === 'gu' ? '૧. મુખ્ય ટેગલાઇન, સરનામું અને લિંક્સ' : '1. Tagline, Address & Links'}
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              ટેગલાઇન (Gujarati)
            </label>
            <input
              type="text"
              value={taglineGu}
              onChange={(e) => setTaglineGu(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Tagline (English)
            </label>
            <input
              type="text"
              value={taglineEn}
              onChange={(e) => setTaglineEn(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              સરનામું (Gujarati)
            </label>
            <input
              type="text"
              value={addressGu}
              onChange={(e) => setAddressGu(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Address (English)
            </label>
            <input
              type="text"
              value={addressEn}
              onChange={(e) => setAddressEn(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Google Maps URL
            </label>
            <input
              type="url"
              value={mapsUrl}
              onChange={(e) => setMapsUrl(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Google Review URL
            </label>
            <input
              type="url"
              value={googleReviewUrl}
              onChange={(e) => setGoogleReviewUrl(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Instagram URL
            </label>
            <input
              type="url"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>
      </div>

      {/* 2. Dynamic Pandits (Add / Remove / Edit / Photo Change) */}
      <div className="rounded-2xl border border-stone-200 bg-ivory p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-maroon">
            {lang === 'gu'
              ? `૨. પંડિતશ્રીઓના ફોટો અને વિગતો (${astrologers.length})`
              : `2. Shastri Jis Portraits & Roles (${astrologers.length})`}
          </h3>
          <button
            type="button"
            onClick={handleAddPandit}
            className="inline-flex items-center gap-1.5 rounded-xl bg-maroon px-3 py-2 text-xs font-semibold text-white hover:bg-maroon-dark transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{lang === 'gu' ? 'નવા પંડિતજી ઉમેરો' : 'Add Pandit'}</span>
          </button>
        </div>

        <div className="space-y-4">
          {astrologers.map((astro, idx) => (
            <div
              key={astro.id}
              className="rounded-xl border border-stone-200 bg-white p-3.5 flex flex-col sm:flex-row gap-4 items-start"
            >
              <label className="relative group cursor-pointer block shrink-0">
                <div className="h-20 w-20 rounded-2xl overflow-hidden border border-stone-200 bg-ivory-warm flex items-center justify-center">
                  {astro.photoUrl ? (
                    <img
                      src={getOptimizedImageUrl(astro.photoUrl, 200)}
                      alt={astro.nameEn || astro.nameGu || 'Pandit photo'}
                      className="h-full w-full object-cover object-top group-hover:opacity-85 transition-opacity"
                    />
                  ) : (
                    <User className="h-8 w-8 text-maroon/40" />
                  )}
                </div>
                <span
                  className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-maroon text-white border-2 border-white shadow-md group-hover:bg-saffron transition-colors"
                  title={lang === 'gu' ? 'ફોટો બદલો' : 'Change Photo'}
                >
                  {uploadingId === `astro-${astro.id}` ? (
                    <span className="text-[10px] font-bold">...</span>
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={Boolean(uploadingId)}
                  onChange={(e) => void handleAstroPhotoUpload(astro.id, e)}
                  className="hidden"
                />
              </label>

              <div className="flex-1 grid gap-2.5 sm:grid-cols-2 w-full">
                <input
                  type="text"
                  required
                  value={astro.nameGu}
                  onChange={(e) =>
                    setAstrologers((prev) =>
                      prev.map((a, i) => (i === idx ? { ...a, nameGu: e.target.value } : a))
                    )
                  }
                  placeholder={lang === 'gu' ? 'નામ (ગુજરાતી) *' : 'Name (Gujarati) *'}
                  className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  value={astro.phoneDisplay}
                  onChange={(e) =>
                    setAstrologers((prev) =>
                      prev.map((a, i) =>
                        i === idx
                          ? {
                              ...a,
                              phoneDisplay: e.target.value,
                              phoneRaw: e.target.value.replace(/\s+/g, ''),
                            }
                          : a
                      )
                    )
                  }
                  placeholder="+91 98XXXXXXXX *"
                  className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={astro.nameEn}
                  onChange={(e) =>
                    setAstrologers((prev) =>
                      prev.map((a, i) => (i === idx ? { ...a, nameEn: e.target.value } : a))
                    )
                  }
                  placeholder="Name (English - Optional)"
                  className="rounded-lg border border-stone-300 px-3 py-2 text-sm sm:col-span-2"
                />
                <input
                  type="text"
                  value={astro.roleGu}
                  onChange={(e) =>
                    setAstrologers((prev) =>
                      prev.map((a, i) => (i === idx ? { ...a, roleGu: e.target.value } : a))
                    )
                  }
                  placeholder={
                    lang === 'gu'
                      ? 'વિશેષતા / પદવી (ગુજરાતી)'
                      : 'Expertise / Role (Gujarati)'
                  }
                  className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={astro.roleEn}
                  onChange={(e) =>
                    setAstrologers((prev) =>
                      prev.map((a, i) => (i === idx ? { ...a, roleEn: e.target.value } : a))
                    )
                  }
                  placeholder="Expertise / Role (English - Optional)"
                  className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                />

                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(astro.isPrimaryWhatsApp)}
                      onChange={(e) =>
                        setAstrologers((prev) =>
                          prev.map((a, i) =>
                            i === idx ? { ...a, isPrimaryWhatsApp: e.target.checked } : a
                          )
                        )
                      }
                    />
                    <span>
                      {lang === 'gu' ? 'WhatsApp બટન બતાવો' : 'Show WhatsApp button'}
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={() => handleRemovePandit(astro.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{lang === 'gu' ? 'દૂર કરો' : 'Remove'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Dynamic Work Banners (Add / Remove / Replace / Toggle Active) */}
      <div className="rounded-2xl border border-stone-200 bg-ivory p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-maroon">
            {lang === 'gu'
              ? `૩. હોમ પેજ કાર્ય બેનર (${banners.length})`
              : `3. Home Page Work Banners (${banners.length})`}
          </h3>
          <button
            type="button"
            onClick={handleAddBanner}
            className="inline-flex items-center gap-1.5 rounded-xl bg-maroon px-3 py-2 text-xs font-semibold text-white hover:bg-maroon-dark transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{lang === 'gu' ? 'નવું બેનર ઉમેરો' : 'Add Banner'}</span>
          </button>
        </div>

        {banners.length === 0 ? (
          <div className="rounded-xl border border-dashed border-stone-300 bg-white p-6 text-center text-xs text-stone-500">
            {lang === 'gu'
              ? 'હાલમાં કોઈ બેનર નથી. નવું બેનર ઉમેરવા ઉપરના બટન પર ક્લિક કરો.'
              : 'No banners yet. Click "Add Banner" above to add one.'}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {banners.map((banner, idx) => (
              <div
                key={banner.id}
                className="rounded-xl border border-stone-200 bg-white p-3 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <label className="relative group cursor-pointer block">
                    {banner.imageUrl ? (
                      <img
                        src={getOptimizedImageUrl(banner.imageUrl, 500)}
                        alt={banner.titleGu || 'Banner preview'}
                        className="w-full h-28 object-cover rounded-lg border border-stone-100 bg-ivory-warm group-hover:opacity-85 transition-opacity"
                      />
                    ) : (
                      <div className="w-full h-28 rounded-lg border-2 border-dashed border-stone-300 bg-ivory-warm flex flex-col items-center justify-center text-xs text-stone-500">
                        <ImagePlus className="h-6 w-6 text-saffron mb-1" />
                        <span>
                          {lang === 'gu' ? 'બેનર ફોટો અપલોડ કરો' : 'Upload Banner Image'}
                        </span>
                      </div>
                    )}
                    <span
                      className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-maroon text-white border-2 border-white shadow-md group-hover:bg-saffron transition-colors"
                      title={lang === 'gu' ? 'બેનર બદલો' : 'Change Banner'}
                    >
                      {uploadingId === `banner-${banner.id}` ? (
                        <span className="text-[10px] font-bold">...</span>
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={Boolean(uploadingId)}
                      onChange={(e) => void handleBannerUpload(banner.id, e)}
                      className="hidden"
                    />
                  </label>

                  <input
                    type="text"
                    required
                    value={banner.titleGu}
                    onChange={(e) =>
                      setBanners((prev) =>
                        prev.map((b, i) => (i === idx ? { ...b, titleGu: e.target.value } : b))
                      )
                    }
                    placeholder={lang === 'gu' ? 'બેનર શીર્ષક (ગુજરાતી) *' : 'Banner Title (Gujarati) *'}
                    className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold"
                  />

                  <input
                    type="text"
                    value={banner.titleEn}
                    onChange={(e) =>
                      setBanners((prev) =>
                        prev.map((b, i) => (i === idx ? { ...b, titleEn: e.target.value } : b))
                      )
                    }
                    placeholder="Banner Title (English - Optional)"
                    className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-xs"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stone-100">
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={banner.isActive}
                      onChange={(e) =>
                        setBanners((prev) =>
                          prev.map((b, i) =>
                            i === idx ? { ...b, isActive: e.target.checked } : b
                          )
                        )
                      }
                    />
                    <span>{lang === 'gu' ? 'હોમ પેજ પર બતાવો' : 'Show on Home'}</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => handleRemoveBanner(banner.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
                    aria-label="Remove banner"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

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
        disabled={saving || Boolean(uploadingId)}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-maroon-dark disabled:opacity-50"
      >
        <Save className="h-5 w-5" />
        <span>
          {saving
            ? lang === 'gu'
              ? 'સેવ થઈ રહ્યું છે...'
              : 'Saving...'
            : lang === 'gu'
            ? 'બધા ફેરફાર સેવ કરો'
            : 'Save All Settings'}
        </span>
      </button>
    </form>
  );
}
