import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MessageCircle, Share2, X } from 'lucide-react';
import { UI_TEXT, t } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useSinglePost } from '../hooks/useFirestoreData';
import { getOptimizedImageUrl } from '../utils/cloudinaryUpload';
import { getServiceWhatsAppUrl, getShareWhatsAppUrl } from '../utils/whatsapp';
import { LazyImage } from '../components/common/LazyImage';
import { VideoEmbed } from '../components/common/VideoEmbed';

export function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { lang } = useLanguage();
  const { post, loading } = useSinglePost(id);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 space-y-4 animate-pulse">
        <div className="h-6 w-32 bg-ivory-muted rounded" />
        <div className="h-64 bg-ivory-muted rounded-2xl" />
        <div className="h-8 w-3/4 bg-ivory-muted rounded" />
        <div className="h-32 bg-ivory-muted rounded" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-maroon">
          {lang === 'gu' ? 'પોસ્ટ મળી નથી' : 'Post not found'}
        </h1>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === 'gu' ? 'બ્લોગ પર પાછા જાઓ' : 'Back to Work & Blog'}</span>
        </Link>
      </div>
    );
  }

  const title = lang === 'gu' ? post.titleGu : post.titleEn || post.titleGu;
  const description =
    lang === 'gu' ? post.descriptionGu : post.descriptionEn || post.descriptionGu;
  const shareUrl = window.location.href;

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-maroon hover:text-saffron-dark"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{lang === 'gu' ? 'બધા કાર્યો અને બ્લોગ' : 'All Work & Blog'}</span>
      </Link>

      <div className="rounded-3xl border border-gold/40 bg-white p-5 sm:p-8 shadow-sacred space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-ivory-warm border border-gold/50 px-3 py-1 font-bold text-saffron-dark">
              {post.category === 'custom' && post.customCategory
                ? post.customCategory
                : t(UI_TEXT.categories[post.category] || UI_TEXT.categories.other, lang)}
            </span>
            <span className="inline-flex items-center gap-1 text-stone-500 font-medium">
              <Calendar className="h-3.5 w-3.5" />
              {post.date}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-maroon leading-snug">
            {title}
          </h1>
        </div>

        {/* Photo Gallery */}
        {post.images && post.images.length > 0 && (
          <div
            className={`grid gap-3 ${
              post.images.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {post.images.map((img, idx) => (
              <button
                key={img.publicId || idx}
                type="button"
                onClick={() => setLightboxUrl(img.url)}
                className="overflow-hidden rounded-2xl border border-gold/30 aspect-[16/10] bg-ivory-muted"
              >
                <LazyImage src={img.url} alt={`${title} ${idx + 1}`} width={900} />
              </button>
            ))}
          </div>
        )}

        {/* Optional Video Embed */}
        {post.videoUrl && <VideoEmbed videoUrl={post.videoUrl} title={title} />}

        {/* Description */}
        <div className="prose max-w-none text-stone-800 text-base sm:text-lg leading-relaxed whitespace-pre-line">
          {description}
        </div>

        <div className="gold-divider" />

        {/* Share & Inquire CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={getServiceWhatsAppUrl(title, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {lang === 'gu'
                ? 'આ કાર્ય / પૂજન માટે પૂછપરછ કરો'
                : 'Inquire About This Ritual'}
            </span>
          </a>

          <a
            href={getShareWhatsAppUrl(title, shareUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-gold bg-ivory-warm px-5 py-3 text-sm font-bold text-maroon hover:bg-ivory-muted transition-colors"
          >
            <Share2 className="h-4 w-4" />
            <span>{lang === 'gu' ? 'WhatsApp પર શેર કરો' : 'Share on WhatsApp'}</span>
          </a>
        </div>
      </div>

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            className="absolute top-4 right-4 rounded-full bg-white/15 p-2 text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={getOptimizedImageUrl(lightboxUrl, 1200)}
            alt={title}
            className="max-h-[88vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </article>
  );
}
