import {
  BookOpen,
  CalendarCheck,
  Compass,
  Flame,
  Flower2,
  HeartHandshake,
  Home,
  MessageCircle,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/servicesSeed';
import { UI_TEXT, t } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useServicesData } from '../hooks/useFirestoreData';
import type { ServiceCategory } from '../types/models';
import { getServiceWhatsAppUrl } from '../utils/whatsapp';

const ICON_MAP: Record<string, LucideIcon> = {
  Sun,
  HeartHandshake,
  CalendarCheck,
  Home,
  Compass,
  Flame,
  Sparkles,
  Flower2,
  BookOpen,
  ScrollText,
  ShieldCheck,
  Star,
};

const CATEGORY_ORDER: ServiceCategory[] = ['jyotish', 'vastu', 'karmakand'];

export function ServicesPage() {
  const { lang } = useLanguage();
  const { services } = useServicesData();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-maroon">
          {lang === 'gu'
            ? 'અમારી વૈદિક જ્યોતિષ, વાસ્તુ અને કર્મકાંડ સેવાઓ'
            : 'Our Vedic Astrology, Vastu & Karmakand Services'}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 mt-2">
          {lang === 'gu'
            ? 'કોઈપણ સેવાની વિગત, મુહૂર્ત કે પૂજન બુકિંગ માટે સીધો WhatsApp પર સંપર્ક કરો.'
            : 'Tap any service below to send a direct WhatsApp inquiry for guidance or booking.'}
        </p>
      </div>

      {CATEGORY_ORDER.map((categoryKey) => {
        const meta = SERVICE_CATEGORIES[categoryKey];
        const categoryItems = services.filter((s) => s.category === categoryKey);

        return (
          <section key={categoryKey} id={categoryKey} className="scroll-mt-20">
            <div className="mb-4 border-l-4 border-saffron pl-3">
              <h2 className="text-xl sm:text-2xl font-bold text-maroon">
                {lang === 'gu' ? meta.titleGu : meta.titleEn}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                {lang === 'gu' ? meta.subtitleGu : meta.subtitleEn}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoryItems.map((item) => {
                const Icon = ICON_MAP[item.icon] || Sparkles;
                const title = lang === 'gu' ? item.titleGu : item.titleEn;
                const desc = lang === 'gu' ? item.descriptionGu : item.descriptionEn;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-gold/40 bg-white p-5 shadow-sm hover:shadow-sacred transition-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ivory-warm border border-gold/40 text-saffron shrink-0">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-maroon leading-snug pt-1">
                          {title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm text-stone-600 leading-relaxed">{desc}</p>
                    </div>

                    <a
                      href={getServiceWhatsAppUrl(title, lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{t(UI_TEXT.actions.inquireService, lang)}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
