import { useState, type FormEvent } from 'react';
import { Lock, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../common/BrandLogo';

export function AdminLogin() {
  const { login, isConfigured } = useAuth();
  const { lang } = useLanguage();
  const [email, setEmail] = useState('gayatrijyotishofficial@gmail.com');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      setSubmitting(true);
      await login(email, password);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : lang === 'gu'
          ? 'લૉગિન નિષ્ફળ ગયું. ઈમેલ અને પાસવર્ડ તપાસો.'
          : 'Login failed. Please check email and password.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <div className="rounded-3xl border-2 border-gold/50 bg-white p-6 sm:p-8 shadow-sacred space-y-5">
        <div className="text-center space-y-2">
          <BrandLogo
            variant="color"
            className="mx-auto h-20 w-20 rounded-full border border-gold/40 bg-ivory-warm p-1 object-contain"
          />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-ivory-warm px-3 py-1 text-xs font-bold text-maroon">
            <Lock className="h-3.5 w-3.5 text-saffron" />
            <span>{lang === 'gu' ? 'એડમિન પેનલ લૉગિન' : 'Admin Panel Login'}</span>
          </div>
          <h1 className="text-xl font-bold text-maroon">
            {lang === 'gu' ? 'શ્રી ગાયત્રી જ્યોતિષ — એડમિન' : 'Shree Gayatri Jyotish Admin'}
          </h1>
        </div>

        {!isConfigured && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900">
            <p className="font-bold mb-1">
              {lang === 'gu' ? 'Firebase સેટઅપ બાકી છે:' : 'Firebase Config Required:'}
            </p>
            <p>
              Add <code>VITE_FIREBASE_API_KEY</code>, <code>VITE_FIREBASE_AUTH_DOMAIN</code>,{' '}
              <code>VITE_FIREBASE_PROJECT_ID</code>, and <code>VITE_FIREBASE_APP_ID</code> in{' '}
              <code>.env</code> or Vercel settings.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-maroon mb-1.5">
              {lang === 'gu' ? 'ઈમેલ (Email)' : 'Admin Email'}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-gold/50 bg-ivory px-4 py-3 text-base text-stone-900 focus:border-maroon focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-maroon mb-1.5">
              {lang === 'gu' ? 'પાસવર્ડ (Password)' : 'Password'}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-gold/50 bg-ivory px-4 py-3 text-base text-stone-900 focus:border-maroon focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || !isConfigured}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-maroon px-5 py-3.5 text-base font-bold text-white shadow-md hover:bg-maroon-dark disabled:opacity-50 transition-colors"
          >
            <LogIn className="h-5 w-5" />
            <span>
              {submitting
                ? lang === 'gu'
                  ? 'લૉગિન થઈ રહ્યું છે...'
                  : 'Signing in...'
                : lang === 'gu'
                ? 'લૉગિન કરો (Sign In)'
                : 'Sign In'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
