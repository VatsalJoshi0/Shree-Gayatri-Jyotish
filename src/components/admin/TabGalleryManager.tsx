import { useState, type ChangeEvent, type FormEvent } from 'react';
import { addDoc, collection, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { ImagePlus, Trash2, Video } from 'lucide-react';
import { db } from '../../config/firebase';
import { isCloudinaryConfigured } from '../../config/cloudinary';
import type { PhotoQuotaStatus } from '../../config/limits';
import { useLanguage } from '../../context/LanguageContext';
import { useGalleryData } from '../../hooks/useFirestoreData';
import { getOptimizedImageUrl, uploadImageToCloudinary } from '../../utils/cloudinaryUpload';
import { parseVideoUrl } from '../../utils/videoParser';

interface TabGalleryManagerProps {
  quota?: PhotoQuotaStatus;
  onDataChanged?: () => Promise<void>;
}

export function TabGalleryManager({ quota, onDataChanged }: TabGalleryManagerProps) {
  const { lang } = useLanguage();
  const { items, loading, reload } = useGalleryData();

  const [photoCaptionGu, setPhotoCaptionGu] = useState('');
  const [videoTitleGu, setVideoTitleGu] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !db) return;

    if (quota && quota.used + files.length > quota.max) {
      setStatus({
        type: 'err',
        text:
          lang === 'gu'
            ? `ફોટો મર્યાદા (${quota.max}) પૂર્ણ થવાની નજીક છે. કૃપા કરીને પહેલા જૂના ફોટો ડિલીટ કરો.`
            : `Upload exceeds free quota (${quota.max} photos). Delete old items first.`,
      });
      e.target.value = '';
      return;
    }

    setStatus(null);
    try {
      setUploading(true);
      for (const file of Array.from(files)) {
        const res = await uploadImageToCloudinary(file);
        await addDoc(collection(db, 'gallery_items'), {
          type: 'image',
          titleGu: photoCaptionGu.trim() || 'પૂજન અને કર્મકાંડ',
          titleEn: '',
          category: 'karmakand',
          imageUrl: res.url,
          publicId: res.publicId,
          videoUrl: '',
          videoPlatform: 'none',
          videoId: '',
          createdAt: serverTimestamp(),
        });
      }
      setPhotoCaptionGu('');
      await reload();
      if (onDataChanged) await onDataChanged();
      setStatus({
        type: 'ok',
        text: lang === 'gu' ? 'ફોટો ગેલેરીમાં ઉમેરાઈ ગયા!' : 'Photos added to gallery!',
      });
    } catch (err) {
      setStatus({
        type: 'err',
        text: err instanceof Error ? err.message : 'Photo upload failed',
      });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddVideo = async (e: FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setStatus(null);

    const parsed = parseVideoUrl(videoUrl);
    if (!parsed) {
      setStatus({
        type: 'err',
        text:
          lang === 'gu'
            ? 'માન્ય YouTube / Shorts અથવા Instagram Reel લિંક દાખલ કરો.'
            : 'Please enter a valid YouTube or Instagram Reel URL.',
      });
      return;
    }

    try {
      await addDoc(collection(db, 'gallery_items'), {
        type: 'video',
        titleGu: videoTitleGu.trim() || 'યજ્ઞ / પૂજન વિડિયો',
        titleEn: '',
        category: 'yagna',
        imageUrl: '',
        publicId: '',
        videoUrl: parsed.canonicalUrl,
        videoPlatform: parsed.platform,
        videoId: parsed.videoId,
        createdAt: serverTimestamp(),
      });
      setVideoTitleGu('');
      setVideoUrl('');
      await reload();
      setStatus({
        type: 'ok',
        text: lang === 'gu' ? 'વિડિયો ગેલેરીમાં ઉમેરાઈ ગયો!' : 'Video added to gallery!',
      });
    } catch (err) {
      setStatus({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to add video',
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    const ok = window.confirm(
      lang === 'gu' ? 'શું તમે આ આઇટમ દૂર કરવા માંગો છો?' : 'Remove this gallery item?'
    );
    if (!ok) return;
    await deleteDoc(doc(db, 'gallery_items', id));
    await reload();
    if (onDataChanged) await onDataChanged();
  };

  return (
    <div className="space-y-8">
      {/* Photo Upload Box */}
      <div className="rounded-2xl border border-gold/40 bg-ivory p-4 sm:p-5 space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-maroon">
          {lang === 'gu' ? '૧. ગેલેરીમાં ફોટો ઉમેરો' : '1. Add Photos to Gallery'}
        </h2>
        <input
          type="text"
          value={photoCaptionGu}
          onChange={(e) => setPhotoCaptionGu(e.target.value)}
          placeholder={lang === 'gu' ? 'ફોટોનું શીર્ષક (Optional)' : 'Photo caption (Optional)'}
          className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm focus:border-maroon focus:outline-none"
        />
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gold bg-white px-4 py-4 text-sm font-bold text-maroon hover:bg-ivory-warm">
          <ImagePlus className="h-5 w-5 text-saffron" />
          <span>
            {uploading
              ? lang === 'gu'
                ? 'અપલોડ થઈ રહ્યું છે...'
                : 'Uploading...'
              : lang === 'gu'
              ? 'ફોટો પસંદ કરીને અપલોડ કરો'
              : 'Select & Upload Photos'}
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={uploading || !isCloudinaryConfigured || Boolean(quota?.isLimitReached)}
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Video Embed Form */}
      <form
        onSubmit={handleAddVideo}
        className="rounded-2xl border border-gold/40 bg-ivory p-4 sm:p-5 space-y-3"
      >
        <h2 className="text-base sm:text-lg font-bold text-maroon flex items-center gap-2">
          <Video className="h-5 w-5 text-saffron" />
          <span>
            {lang === 'gu'
              ? '૨. YouTube / Instagram વિડિયો ઉમેરો'
              : '2. Add YouTube / Instagram Video'}
          </span>
        </h2>
        <input
          type="text"
          value={videoTitleGu}
          onChange={(e) => setVideoTitleGu(e.target.value)}
          placeholder={lang === 'gu' ? 'વિડિયોનું શીર્ષક (દા.ત. ગણેશ પૂજન)' : 'Video title'}
          className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm focus:border-maroon focus:outline-none"
        />
        <input
          type="url"
          required
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="https://youtube.com/shorts/... or https://www.instagram.com/reel/..."
          className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm focus:border-maroon focus:outline-none"
        />
        <button
          type="submit"
          className="w-full sm:w-auto rounded-xl bg-maroon px-5 py-3 text-sm font-bold text-white hover:bg-maroon-dark"
        >
          {lang === 'gu' ? 'વિડિયો ઉમેરો' : 'Add Video'}
        </button>
      </form>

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

      {/* Existing Gallery Items */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-maroon">
          {lang === 'gu' ? `ગેલેરી આઇટમ્સ (${items.length})` : `Gallery Items (${items.length})`}
        </h3>
        {loading ? (
          <div className="h-24 rounded-xl bg-ivory-warm animate-pulse" />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-gold/40 bg-white p-2.5 shadow-sm flex flex-col justify-between gap-2"
              >
                {item.type === 'image' ? (
                  <img
                    src={getOptimizedImageUrl(item.imageUrl, 350)}
                    alt={item.titleGu}
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="aspect-square w-full rounded-xl bg-matte text-gold-light flex flex-col items-center justify-center p-2 text-center">
                    <Video className="h-7 w-7 mb-1" />
                    <span className="text-[11px] uppercase font-bold">{item.videoPlatform}</span>
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-maroon truncate">{item.titleGu}</p>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item.id)}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 shrink-0"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
