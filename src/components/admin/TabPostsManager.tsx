import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { Edit3, ImagePlus, Plus, Trash2, Video, X } from 'lucide-react';
import { db } from '../../config/firebase';
import { isCloudinaryConfigured } from '../../config/cloudinary';
import type { PhotoQuotaStatus } from '../../config/limits';
import { UI_TEXT, t } from '../../data/translations';
import { useLanguage } from '../../context/LanguageContext';
import { usePostsData } from '../../hooks/useFirestoreData';
import type { BlogPost, PostCategory, PostImage } from '../../types/models';
import { getOptimizedImageUrl, uploadImageToCloudinary } from '../../utils/cloudinaryUpload';
import { parseVideoUrl } from '../../utils/videoParser';

const CATEGORIES: PostCategory[] = [
  'karmakand',
  'vastu',
  'jyotish',
  'yagna',
  'article',
  'custom',
];

interface TabPostsManagerProps {
  quota?: PhotoQuotaStatus;
  onDataChanged?: () => Promise<void>;
}

export function TabPostsManager({ quota, onDataChanged }: TabPostsManagerProps) {
  const { lang } = useLanguage();
  const { posts, loading, reload } = usePostsData(true);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [titleGu, setTitleGu] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [category, setCategory] = useState<PostCategory>('karmakand');
  const [customCategory, setCustomCategory] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [descriptionGu, setDescriptionGu] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [images, setImages] = useState<PostImage[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setTitleGu('');
    setTitleEn('');
    setCategory('karmakand');
    setCustomCategory('');
    setDate(new Date().toISOString().slice(0, 10));
    setDescriptionGu('');
    setDescriptionEn('');
    setImages([]);
    setVideoUrl('');
  };

  const handleEdit = (post: BlogPost) => {
    setEditingId(post.id);
    setTitleGu(post.titleGu);
    setTitleEn(post.titleEn || '');
    setCategory(post.category);
    setCustomCategory(post.customCategory || '');
    setDate(post.date);
    setDescriptionGu(post.descriptionGu);
    setDescriptionEn(post.descriptionEn || '');
    setImages(post.images || []);
    setVideoUrl(post.videoUrl || '');
    setMessage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (quota && quota.used + files.length > quota.max) {
      setMessage({
        type: 'err',
        text:
          lang === 'gu'
            ? `ફોટો મર્યાદા (${quota.max}) પૂર્ણ થવાની નજીક છે. કૃપા કરીને પહેલા જૂની પોસ્ટ્સ ડિલીટ કરો.`
            : `Upload exceeds free quota (${quota.max} photos). Please delete old posts first.`,
      });
      e.target.value = '';
      return;
    }

    setMessage(null);
    try {
      setUploading(true);
      const uploaded: PostImage[] = [];
      for (const file of Array.from(files)) {
        const res = await uploadImageToCloudinary(file);
        uploaded.push(res);
      }
      setImages((prev) => [...prev, ...uploaded]);
    } catch (err) {
      setMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Image upload failed',
      });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!db) return;

    let videoPlatform: 'youtube' | 'instagram' | 'none' = 'none';
    let videoId = '';
    let cleanVideoUrl = '';

    if (videoUrl.trim()) {
      const parsed = parseVideoUrl(videoUrl);
      if (!parsed) {
        setMessage({
          type: 'err',
          text:
            lang === 'gu'
              ? 'કૃપા કરીને માન્ય YouTube અથવા Instagram Reel લિંક દાખલ કરો.'
              : 'Please enter a valid YouTube or Instagram Reel URL.',
        });
        return;
      }
      videoPlatform = parsed.platform;
      videoId = parsed.videoId;
      cleanVideoUrl = parsed.canonicalUrl;
    }

    try {
      setSaving(true);
      const payload = {
        titleGu: titleGu.trim(),
        titleEn: titleEn.trim(),
        category,
        customCategory: category === 'custom' ? customCategory.trim() : '',
        date,
        descriptionGu: descriptionGu.trim(),
        descriptionEn: descriptionEn.trim(),
        images,
        videoUrl: cleanVideoUrl,
        videoPlatform,
        videoId,
        isPublished: true,
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(doc(db, 'posts', editingId), payload);
      } else {
        await addDoc(collection(db, 'posts'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
      }

      resetForm();
      await reload();
      if (onDataChanged) await onDataChanged();
      setMessage({
        type: 'ok',
        text:
          lang === 'gu'
            ? 'પોસ્ટ સફળતાપૂર્વક પ્રકાશિત થઈ ગઈ!'
            : 'Post saved and published!',
      });
    } catch (err) {
      setMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to save post',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    const confirmed = window.confirm(
      lang === 'gu' ? 'શું તમે આ પોસ્ટ ડિલીટ કરવા માંગો છો?' : 'Delete this post?'
    );
    if (!confirmed) return;

    await deleteDoc(doc(db, 'posts', id));
    if (editingId === id) resetForm();
    await reload();
    if (onDataChanged) await onDataChanged();
  };

  return (
    <div className="space-y-8">
      {/* Create / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gold/40 bg-ivory p-4 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-maroon">
            {editingId
              ? lang === 'gu'
                ? 'પોસ્ટ સુધારો (Edit Post)'
                : 'Edit Post'
              : lang === 'gu'
              ? 'નવું કાર્ય / બ્લોગ પોસ્ટ ઉમેરો'
              : 'Add New Work / Blog Post'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-bold text-stone-600 underline"
            >
              {lang === 'gu' ? 'રદ કરો' : 'Cancel Edit'}
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-bold text-maroon mb-1">
              શીર્ષક (Title - ગુજરાતી) *
            </label>
            <input
              type="text"
              required
              value={titleGu}
              onChange={(e) => setTitleGu(e.target.value)}
              placeholder="દા.ત. દેલવાડા ખાતે નવચંડી યજ્ઞ"
              className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm focus:border-maroon focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-maroon mb-1">
              Title (English - Optional)
            </label>
            <input
              type="text"
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              placeholder="e.g. Navchandi Yagna at Delvada"
              className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm focus:border-maroon focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-bold text-maroon mb-1.5">
              શ્રેણી (Category) *
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold border transition-colors ${
                      active
                        ? 'bg-maroon text-white border-maroon'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-maroon'
                    }`}
                  >
                    {t(UI_TEXT.categories[cat], lang)}
                  </button>
                );
              })}
            </div>
            {category === 'custom' && (
              <input
                type="text"
                required
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder={
                  lang === 'gu'
                    ? 'તમારી કસ્ટમ શ્રેણી લખો (દા.ત. ભાગવત કથા)'
                    : 'Enter custom category name'
                }
                className="mt-2.5 w-full rounded-xl border border-saffron bg-white px-4 py-2.5 text-sm focus:border-maroon focus:outline-none"
              />
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-maroon mb-1">
              તારીખ (Date) *
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm focus:border-maroon focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-maroon mb-1">
            વિગતવાર વર્ણન (Gujarati Description) *
          </label>
          <textarea
            required
            rows={4}
            value={descriptionGu}
            onChange={(e) => setDescriptionGu(e.target.value)}
            placeholder="કાર્ય અથવા લેખની સંપૂર્ણ વિગત લખો..."
            className="w-full rounded-xl border border-gold/50 bg-white p-3.5 text-sm focus:border-maroon focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-maroon mb-1">
            Description (English - Optional)
          </label>
          <textarea
            rows={3}
            value={descriptionEn}
            onChange={(e) => setDescriptionEn(e.target.value)}
            placeholder="Optional English summary..."
            className="w-full rounded-xl border border-gold/50 bg-white p-3.5 text-sm focus:border-maroon focus:outline-none"
          />
        </div>

        {/* Multi-image Cloudinary Upload */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold text-maroon">
            ફોટો અપલોડ કરો (Multiple Photos - Auto Compressed)
          </label>
          {!isCloudinaryConfigured && (
            <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-2.5">
              Set <code>VITE_CLOUDINARY_CLOUD_NAME</code> and{' '}
              <code>VITE_CLOUDINARY_UPLOAD_PRESET</code> to enable photo uploads.
            </p>
          )}
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gold bg-white px-4 py-4 text-sm font-bold text-maroon hover:bg-ivory-warm">
            <ImagePlus className="h-5 w-5 text-saffron" />
            <span>
              {uploading
                ? lang === 'gu'
                  ? 'ફોટો અપલોડ થઈ રહ્યા છે...'
                  : 'Compressing & Uploading...'
                : lang === 'gu'
                ? 'ફોનમાંથી ફોટો પસંદ કરો'
                : 'Tap to Select Photos'}
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploading || !isCloudinaryConfigured || Boolean(quota?.isLimitReached)}
              onChange={handleImageFiles}
              className="hidden"
            />
          </label>

          {images.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 pt-1">
              {images.map((img, idx) => (
                <div
                  key={img.publicId || idx}
                  className="relative aspect-square rounded-xl overflow-hidden border border-gold/40 bg-white"
                >
                  <img
                    src={getOptimizedImageUrl(img.url, 300)}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 rounded-full bg-red-600 p-1 text-white shadow"
                    aria-label="Remove image"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Optional YouTube / Instagram URL */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-bold text-maroon mb-1">
            <Video className="h-4 w-4 text-saffron" />
            <span>YouTube / Shorts અથવા Instagram Reel લિંક (Optional)</span>
          </label>
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=... or https://www.instagram.com/reel/..."
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm focus:border-maroon focus:outline-none"
          />
        </div>

        {message && (
          <div
            className={`rounded-xl px-4 py-3 text-sm font-semibold ${
              message.type === 'ok'
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}
          >
            {message.text}
          </div>
        )}

        <button
          type="submit"
          disabled={saving || uploading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-maroon px-6 py-3.5 text-base font-bold text-white shadow-md hover:bg-maroon-dark disabled:opacity-50"
        >
          <Plus className="h-5 w-5" />
          <span>
            {saving
              ? lang === 'gu'
                ? 'સેવ થઈ રહ્યું છે...'
                : 'Saving...'
              : editingId
              ? lang === 'gu'
                ? 'પોસ્ટ અપડેટ કરો'
                : 'Update Post'
              : lang === 'gu'
              ? 'પોસ્ટ પ્રકાશિત કરો'
              : 'Publish Post'}
          </span>
        </button>
      </form>

      {/* Existing Posts List */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-maroon">
          {lang === 'gu' ? `પ્રકાશિત પોસ્ટ્સ (${posts.length})` : `Published Posts (${posts.length})`}
        </h3>
        {loading ? (
          <div className="h-24 rounded-xl bg-ivory-warm animate-pulse" />
        ) : posts.length === 0 ? (
          <p className="text-sm text-stone-500">
            {lang === 'gu' ? 'હજી કોઈ પોસ્ટ ઉમેરી નથી.' : 'No posts created yet.'}
          </p>
        ) : (
          <div className="space-y-2.5">
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-white p-3.5 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {post.images?.[0]?.url && (
                    <img
                      src={getOptimizedImageUrl(post.images[0].url, 150)}
                      alt=""
                      className="h-12 w-12 rounded-lg object-cover shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-bold text-maroon text-sm truncate">
                      {post.titleGu}
                    </p>
                    <p className="text-xs text-stone-500">
                      {post.date} •{' '}
                      {post.category === 'custom' && post.customCategory
                        ? post.customCategory
                        : t(UI_TEXT.categories[post.category] || UI_TEXT.categories.other, lang)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEdit(post)}
                    className="rounded-xl border border-gold/50 p-2.5 text-maroon hover:bg-ivory-warm"
                    aria-label="Edit"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(post.id)}
                    className="rounded-xl border border-red-200 p-2.5 text-red-600 hover:bg-red-50"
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
