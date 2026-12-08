import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Lock, Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { UI_TEXT, t } from '../../data/translations';
import { useCallModal } from '../../context/CallModalContext';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../common/BrandLogo';
import { LanguageToggle } from '../common/LanguageToggle';

export function Header() {
  const { lang } = useLanguage();
  const { openCallModal } = useCallModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t(UI_TEXT.nav.home, lang) },
    { to: '/about', label: t(UI_TEXT.nav.about, lang) },
    { to: '/services', label: t(UI_TEXT.nav.services, lang) },
    { to: '/blog', label: t(UI_TEXT.nav.blog, lang) },
    { to: '/card', label: t(UI_TEXT.nav.card, lang) },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
        <Link
          to="/"
          className="flex items-center gap-2.5 min-w-0"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo
            variant="color"
            className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-contain border border-gold/40 bg-ivory-warm p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-base sm:text-lg font-bold text-maroon leading-tight truncate">
              {lang === 'gu' ? BUSINESS_INFO.orgNameGu : BUSINESS_INFO.orgNameEn}
            </p>
            <p className="text-[11px] sm:text-xs text-saffron font-medium truncate">
              {lang === 'gu' ? BUSINESS_INFO.taglineGu : BUSINESS_INFO.taglineEn}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-maroon text-white'
                    : 'text-stone-700 hover:bg-ivory-warm hover:text-maroon'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />

          <button
            type="button"
            onClick={openCallModal}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-saffron px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-saffron-dark transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{t(UI_TEXT.actions.call, lang)}</span>
          </button>

          <Link
            to="/admin"
            title={lang === 'gu' ? 'પંડિતજી / એડમિન લૉગિન' : 'Admin Login'}
            className="hidden md:inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-maroon hover:text-maroon transition-colors"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{t(UI_TEXT.nav.admin, lang)}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden rounded-lg p-2 text-maroon hover:bg-ivory-warm"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gold/25 bg-ivory px-4 py-3 space-y-1.5 shadow-lg">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-maroon text-white'
                    : 'text-stone-800 hover:bg-ivory-warm hover:text-maroon'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-maroon hover:bg-ivory-warm"
          >
            <Lock className="h-4 w-4 text-saffron" />
            <span>{lang === 'gu' ? 'પંડિતજી લૉગિન (Admin)' : 'Admin Login'}</span>
          </Link>
        </div>
      )}
    </header>
  );
}
