import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Compass, Flame, Sun } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/servicesSeed';
import { UI_TEXT, t } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import {
  useAboutContent,
  useActiveFestivalPost,
  usePostsData,
  useServicesData,
  useSiteSettings,
} from '../hooks/useFirestoreData';
import { ConsultationForm } from '../components/common/ConsultationForm';
import { LazyImage } from '../components/common/LazyImage';
import { AstrologersSpotlight } from '../components/home/AstrologersSpotlight';
import { FestivalBanner } from '../components/home/FestivalBanner';
import { HeroSection } from '../components/home/HeroSection';
import { WorkBannerCarousel } from '../components/home/WorkBannerCarousel';

export function HomePage() {
  const { lang } = useLanguage();
  const { about } = useAboutContent();
  const { services } = useServicesData();
  const { posts, loading: postsLoading } = usePostsData(false);
  const { settings } = useSiteSettings();
  const activeFestival = useActiveFestivalPost();

  const latestPosts = posts.slice(0, 3);
  const fullAboutText = lang === 'gu' ? about.aboutGu : about.aboutEn;
  const previewAbout =
    fullAboutText.length > 260 ? `${fullAboutText.slice(0, 260)}...` : fullAboutText;

  const categoryCards = [
    {
      key: 'jyotish' as const,
      icon: Sun,
      items: services.filter((s) => s.category === 'jyotish').slice(0, 3),
    },
    {
      key: 'vastu' as const,
      icon: Compass,
      items: services.filter((s) => s.category === 'vastu').slice(0, 3),
    },
    {
      key: 'karmakand' as const,
      icon: Flame,
      items: services.filter((s) => s.category === 'karmakand').slice(0, 4),
    },
  ];

  return (
    <div className="space-y-10 pb-12">
      <FestivalBanner festival={activeFestival} />
      <HeroSection settings={settings} />
      <AstrologersSpotlight astrologers={settings.astrologers} />
      <WorkBannerCarousel banners={settings.banners} />

      {/* About Preview */}
      <section className="mx-auto max-w-5xl px-4">
        <div className="rounded-2xl border border-gold/40 bg-white p-5 sm:p-7 shadow-sacred">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-maroon">
              {t(UI_TEXT.home.aboutTitle, lang)}
            </h2>
            <Link
              to="/about"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-saffron-dark hover:text-maroon"
            >
              <span>{t(UI_TEXT.actions.readMore, lang)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-stone-700">
            {previewAbout}
          </p>
        </div>
      </section>

      {/* Categorized Services Highlights */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-maroon">
              {t(UI_TEXT.home.servicesTitle, lang)}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
              {lang === 'gu'
                ? 'વૈદિક શાસ્ત્રો મુજબ સચોટ પરામર્શ અને વિધિવિધાન'
                : 'Authentic Vedic consultations and sacred rituals'}
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-maroon-dark transition-colors"
          >
            <span>{t(UI_TEXT.actions.viewAllServices, lang)}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {categoryCards.map(({ key, icon: Icon, items }) => {
            const cat = SERVICE_CATEGORIES[key];
            return (
              <div
                key={key}
                className="rounded-2xl border border-gold/40 bg-white p-5 shadow-sm hover:shadow-sacred transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ivory-warm border border-gold/40 text-saffron">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-maroon text-base sm:text-lg">
                        {lang === 'gu' ? cat.titleGu : cat.titleEn}
                      </h3>
                      <p className="text-xs text-stone-500">
                        {lang === 'gu' ? cat.subtitleGu : cat.subtitleEn}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-sm text-stone-700 mt-3">
                    {items.map((item) => (
                      <li key={item.id} className="flex items-start gap-2">
                        <span className="text-saffron font-bold">•</span>
                        <span>{lang === 'gu' ? item.titleGu : item.titleEn}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/services#${key}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-maroon hover:text-saffron-dark"
                >
                  <span>{t(UI_TEXT.actions.viewAllServices, lang)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Latest 3 Blog / Work Posts */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <h2 className="text-xl sm:text-2xl font-bold text-maroon">
            {t(UI_TEXT.home.latestWorkTitle, lang)}
          </h2>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-saffron-dark hover:text-maroon"
          >
            <span>{t(UI_TEXT.actions.viewAllPosts, lang)}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {postsLoading ? (
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 rounded-2xl border border-gold/30 bg-ivory-warm animate-pulse"
              />
            ))}
          </div>
        ) : latestPosts.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {latestPosts.map((post) => {
              const title = lang === 'gu' ? post.titleGu : post.titleEn || post.titleGu;
              const desc =
                lang === 'gu'
                  ? post.descriptionGu
                  : post.descriptionEn || post.descriptionGu;
              const cover = post.images?.[0]?.url;

              return (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="group overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-sm hover:shadow-sacred transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] bg-ivory-muted overflow-hidden">
                    {cover ? (
                      <LazyImage
                        src={cover}
                        alt={title}
                        width={600}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-maroon/40">
                        <BookOpen className="h-10 w-10" />
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500 mb-1.5">
                        <span className="rounded-full bg-ivory-warm border border-gold/40 px-2.5 py-0.5 font-semibold text-saffron-dark">
                          {post.category === 'custom' && post.customCategory
                            ? post.customCategory
                            : t(UI_TEXT.categories[post.category] || UI_TEXT.categories.other, lang)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {post.date}
                        </span>
                      </div>
                      <h3 className="font-bold text-maroon text-base line-clamp-2">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-stone-600 line-clamp-2">
                        {desc}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-saffron-dark">
                      <span>{t(UI_TEXT.actions.readMore, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gold/60 bg-ivory-warm p-6 text-center text-sm text-stone-600">
            {t(UI_TEXT.home.noPostsYet, lang)}
          </div>
        )}
      </section>

      {/* Quick Consultation Booking Form */}
      <div className="mx-auto max-w-5xl px-4">
        <ConsultationForm services={services} />
      </div>
    </div>
  );
}
