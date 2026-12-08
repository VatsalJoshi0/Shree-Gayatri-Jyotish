import { Link } from 'react-router-dom';
import { Instagram, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { UI_TEXT, t } from '../../data/translations';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteSettings } from '../../hooks/useFirestoreData';
import { BrandLogo } from '../common/BrandLogo';

export function Footer() {
  const { lang } = useLanguage();
  const { settings } = useSiteSettings();

  return (
    <footer className="bg-matte text-ivory pb-24 md:pb-8 border-t-4 border-gold">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandLogo
                variant="gold"
                className="h-14 w-14 rounded-full border border-gold/50 bg-matte-card p-0.5 object-contain"
              />
              <div>
                <h3 className="text-lg font-bold text-gold-light">
                  {lang === 'gu' ? BUSINESS_INFO.orgFullNameGu : BUSINESS_INFO.orgFullNameEn}
                </h3>
                <p className="text-xs text-stone-300">
                  {lang === 'gu' ? BUSINESS_INFO.taglineGu : BUSINESS_INFO.taglineEn}
                </p>
              </div>
            </div>
            <p className="text-sm text-stone-300 flex items-start gap-2">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <span>{lang === 'gu' ? BUSINESS_INFO.addressGu : BUSINESS_INFO.addressEn}</span>
            </p>
          </div>

          {/* Dynamic Astrologers */}
          <div>
            <h4 className="text-sm font-bold text-gold uppercase tracking-wider mb-3">
              {lang === 'gu' ? 'પરામર્શ અને સંપર્ક' : 'Astrologers & Contact'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {settings.astrologers.map((astro) => (
                <li key={astro.id} className="flex items-center justify-between gap-2">
                  <span className="text-stone-200 truncate">
                    {lang === 'gu' ? astro.nameGu : astro.nameEn?.trim() || astro.nameGu}
                  </span>
                  <a
                    href={`tel:${astro.phoneRaw}`}
                    className="inline-flex items-center gap-1 text-gold-light hover:text-white font-medium shrink-0"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{astro.phoneDisplay}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Social */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-gold uppercase tracking-wider">
              {lang === 'gu' ? 'ઝડપી લિંક્સ' : 'Quick Links'}
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone-300">
              <Link to="/" className="hover:text-gold-light">
                {t(UI_TEXT.nav.home, lang)}
              </Link>
              <Link to="/about" className="hover:text-gold-light">
                {t(UI_TEXT.nav.about, lang)}
              </Link>
              <Link to="/services" className="hover:text-gold-light">
                {t(UI_TEXT.nav.services, lang)}
              </Link>
              <Link to="/blog" className="hover:text-gold-light">
                {t(UI_TEXT.nav.blog, lang)}
              </Link>
              <Link to="/card" className="hover:text-gold-light">
                {t(UI_TEXT.nav.card, lang)}
              </Link>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-matte-card px-2.5 py-0.5 text-xs font-semibold text-gold-light hover:border-gold"
              >
                <Lock className="h-3 w-3" />
                <span>{lang === 'gu' ? 'એડમિન લૉગિન' : 'Admin Login'}</span>
              </Link>
            </div>
            <div className="pt-2 space-y-2 text-sm">
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-center gap-2 text-stone-300 hover:text-gold-light"
              >
                <Mail className="h-4 w-4 text-gold" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-stone-300 hover:text-gold-light"
              >
                <Instagram className="h-4 w-4 text-gold" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="gold-divider my-6 opacity-40" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-400">
          <p>
            © {new Date().getFullYear()}{' '}
            {lang === 'gu' ? BUSINESS_INFO.orgFullNameGu : BUSINESS_INFO.orgFullNameEn}.
          </p>
          <p>{lang === 'gu' ? BUSINESS_INFO.shortLocationGu : BUSINESS_INFO.shortLocationEn}</p>
        </div>
      </div>
    </footer>
  );
}
