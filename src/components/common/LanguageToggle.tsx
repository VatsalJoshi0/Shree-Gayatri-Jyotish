import { useLanguage } from '../../context/LanguageContext';

interface LanguageToggleProps {
  dark?: boolean;
}

export function LanguageToggle({ dark = false }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full p-0.5 text-xs font-semibold border ${
        dark
          ? 'bg-matte-card border-gold/40 text-ivory'
          : 'bg-ivory-warm border-gold/50 text-maroon'
      }`}
      role="group"
      aria-label="Language toggle"
    >
      <button
        type="button"
        onClick={() => setLang('gu')}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          lang === 'gu'
            ? 'bg-maroon text-white shadow-sm'
            : dark
            ? 'text-gold-light hover:text-white'
            : 'text-maroon/80 hover:text-maroon'
        }`}
      >
        ગુજરાતી
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          lang === 'en'
            ? 'bg-maroon text-white shadow-sm'
            : dark
            ? 'text-gold-light hover:text-white'
            : 'text-maroon/80 hover:text-maroon'
        }`}
      >
        EN
      </button>
    </div>
  );
}
