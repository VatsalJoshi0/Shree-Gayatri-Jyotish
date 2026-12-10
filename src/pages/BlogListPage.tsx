import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Images,
  MessageCircle,
  Video,
  X,
} from 'lucide-react';
import { UI_TEXT, t } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useGalleryData, usePostsData } from '../hooks/useFirestoreData';
import type { PostCategory } from '../types/models';
import { getOptimizedImageUrl } from '../utils/cloudinaryUpload';
import { getShareWhatsAppUrl } from '../utils/whatsapp';
import { LazyImage } from '../components/common/LazyImage';
import { PostImageCarousel } from '../components/common/PostImageCarousel';
import { VideoEmbed } from '../components/common/VideoEmbed';

const FILTER_OPTIONS: Array<{ key: 'all' | PostCategory; label: { gu: string; en: string } }> = [
  { key: 'all', label: UI_TEXT.categories.all },
  { key: 'karmakand', label: UI_TEXT.categories.karmakand },
  { key: 'vastu', label: UI_TEXT.categories.vastu },
  { key: 'jyotish', label: UI_TEXT.categories.jyotish },
  { key: 'yagna', label: UI_TEXT.categories.yagna },
  { key: 'article', label: UI_TEXT.categories.article },
];

export function BlogListPage() {
  const { lang } = useLanguage();
  const { posts, loading: postsLoading } = usePostsData(false);
  const { items: galleryItems, loading: galleryLoading } = useGalleryData();

  const [selectedCategory, setSelectedCategory] = useState<'all' | PostCategory>('all');
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const filteredPosts =
    selectedCategory === 'all'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  const imageGallery = galleryItems.filter((g) => g.type === 'image');
  const videoGallery = galleryItems.filter((g) => g.type === 'video');

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-maroon">
          {lang === 'gu' ? 'અમારા કાર્યો, યજ્ઞો અને બ્લોગ' : 'Our Ritual Work, Yagnas & Blog'}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 mt-1.5">
          {lang === 'gu'
            ? 'પૂર્ણ થયેલા યજ્ઞ, વાસ્તુ મુલાકાત, પૂજન વિધિઓ અને જ્યોતિષ લેખોની ઝલક'
            : 'Highlights from recent yagnas, vastu visits, sacred pujas, and spiritual articles'}
        </p>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => setSelectedCategory(opt.key)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors border ${
              selectedCategory === opt.key
                ? 'bg-maroon text-white border-maroon shadow-sm'
                : 'bg-white text-stone-700 border-gold/40 hover:border-maroon'
            }`}
          >
            {t(opt.label, lang)}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      {postsLoading ? (
        <div className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-72 rounded-2xl border border-gold/30 bg-ivory-warm animate-pulse"
            />
          ))}
        </div>
      ) : filteredPosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => {
            const title = lang === 'gu' ? post.titleGu : post.titleEn || post.titleGu;
            const desc =
              lang === 'gu'
                ? post.descriptionGu
                : post.descriptionEn || post.descriptionGu;
            const images = post.images || [];
            const shareUrl = `${window.location.origin}/blog/${post.id}`;

            return (
              <article
                key={post.id}
                className="overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-sm hover:shadow-sacred transition-shadow flex flex-col"
              >
                {images.length > 0 ? (
                  <div className="p-2 pb-0">
                    <PostImageCarousel
                      images={images}
                      altBase={title}
                      aspectClass="aspect-[16/10]"
                      imageWidth={600}
                      onImageClick={(url) => setLightboxUrl(url)}
                    />
                  </div>
                ) : (
                  <Link to={`/blog/${post.id}`} className="block aspect-[16/10] bg-ivory-muted">
                    <div className="w-full h-full flex items-center justify-center text-maroon/40">
                      <BookOpen className="h-12 w-12" />
                    </div>
                  </Link>
                )}

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500 mb-2">
                      <span className="rounded-full bg-ivory-warm border border-gold/40 px-2.5 py-0.5 font-semibold text-saffron-dark">
                        {post.category === 'custom' && post.customCategory
                          ? post.customCategory
                          : t(UI_TEXT.categories[post.category] || UI_TEXT.categories.other, lang)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                    </div>

                    <Link to={`/blog/${post.id}`}>
                      <h2 className="text-lg font-bold text-maroon hover:text-saffron-dark transition-colors line-clamp-2">
                        {title}
                      </h2>
                    </Link>

                    <p className="mt-2 text-sm text-stone-600 line-clamp-3 leading-relaxed">
                      {desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gold/20 flex items-center justify-between gap-2">
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-maroon hover:text-saffron-dark"
                    >
                      <span>{t(UI_TEXT.actions.readMore, lang)}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <a
                      href={getShareWhatsAppUrl(title, shareUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{lang === 'gu' ? 'શેર' : 'Share'}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gold/60 bg-ivory-warm p-8 text-center text-sm text-stone-600">
          {t(UI_TEXT.home.noPostsYet, lang)}
        </div>
      )}

      {/* Standalone Photo & Ritual Video Gallery */}
      <section id="gallery" className="pt-4 border-t border-gold/30 space-y-6">
        <div className="flex items-center gap-2">
          <Images className="h-6 w-6 text-saffron" />
          <h2 className="text-xl sm:text-2xl font-bold text-maroon">
            {lang === 'gu' ? 'ફોટો અને વિડિયો ગેલેરી' : 'Photo & Ritual Video Gallery'}
          </h2>
        </div>

        {galleryLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="aspect-square rounded-xl bg-ivory-warm animate-pulse" />
            ))}
          </div>
        ) : galleryItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gold/50 bg-ivory-warm p-6 text-center text-sm text-stone-600">
            {lang === 'gu'
              ? 'પૂજન, હવન અને વાસ્તુ વિધિના ફોટો અને વિડિયો ટૂંક સમયમાં અહીં ઉમેરવામાં આવશે.'
              : 'Photos and ritual videos from our pujas and yagnas will appear here soon.'}
          </div>
        ) : (
          <div className="space-y-8">
            {imageGallery.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                {imageGallery.map((img) => {
                  const caption = lang === 'gu' ? img.titleGu : img.titleEn || img.titleGu;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setLightboxUrl(img.imageUrl)}
                      className="group relative aspect-square overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-sm text-left"
                    >
                      <LazyImage
                        src={img.imageUrl}
                        alt={caption || 'Gallery photo'}
                        width={500}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2.5">
                          <p className="text-xs font-semibold text-white line-clamp-1">
                            {caption}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {videoGallery.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-maroon font-bold text-base">
                  <Video className="h-5 w-5 text-saffron" />
                  <span>{lang === 'gu' ? 'કર્મકાંડ અને યજ્ઞ વિડિયો' : 'Ritual Videos'}</span>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {videoGallery.map((vid) => {
                    const title = lang === 'gu' ? vid.titleGu : vid.titleEn || vid.titleGu;
                    return (
                      <div
                        key={vid.id}
                        className="rounded-2xl border border-gold/40 bg-white p-4 shadow-sm space-y-3"
                      >
                        {title && <h3 className="font-bold text-maroon text-sm">{title}</h3>}
                        <VideoEmbed videoUrl={vid.videoUrl} title={title} />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            className="absolute top-4 right-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
            aria-label="Close image"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={getOptimizedImageUrl(lightboxUrl, 1200)}
            alt="Full preview"
            className="max-h-[88vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
