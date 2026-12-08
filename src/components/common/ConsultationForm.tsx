import { useState, type FormEvent } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { SERVICES_SEED } from '../../data/servicesSeed';
import { UI_TEXT, t } from '../../data/translations';
import { useLanguage } from '../../context/LanguageContext';
import type { ServiceItem } from '../../types/models';
import { getConsultationFormWhatsAppUrl } from '../../utils/whatsapp';

interface ConsultationFormProps {
  services?: ServiceItem[];
}

export function ConsultationForm({ services = SERVICES_SEED }: ConsultationFormProps) {
  const { lang } = useLanguage();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState(
    lang === 'gu' ? services[0]?.titleGu || '' : services[0]?.titleEn || ''
  );
  const [birthDetails, setBirthDetails] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) {
      setError(
        lang === 'gu'
          ? 'કૃપા કરીને તમારું નામ અને મોબાઈલ નંબર દાખલ કરો.'
          : 'Please enter your name and mobile number.'
      );
      return;
    }
    setError('');
    const chosenService =
      service || (lang === 'gu' ? services[0]?.titleGu : services[0]?.titleEn) || '';
    const url = getConsultationFormWhatsAppUrl({
      name: name.trim(),
      mobile: mobile.trim(),
      service: chosenService,
      birthDetails,
      lang,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="consultation"
      className="rounded-3xl border-2 border-gold/50 bg-gradient-to-br from-ivory-warm to-white p-5 sm:p-8 shadow-sacred"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron/10 px-3 py-1 text-xs font-bold text-saffron-dark mb-2">
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp Booking</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-maroon">
            {t(UI_TEXT.home.consultationTitle, lang)}
          </h2>
          <p className="text-sm text-stone-600 mt-1">
            {t(UI_TEXT.home.consultationSubtitle, lang)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-maroon mb-1.5">
                {t(UI_TEXT.form.name, lang)}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'gu' ? 'દા.ત. રમેશભાઈ પટેલ' : 'e.g. Rameshbhai Patel'}
                className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm text-stone-900 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/15"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-maroon mb-1.5">
                {t(UI_TEXT.form.mobile, lang)}
              </label>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm text-stone-900 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/15"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-maroon mb-1.5">
              {t(UI_TEXT.form.service, lang)}
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm text-stone-900 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/15"
            >
              {services.map((item) => {
                const label = lang === 'gu' ? item.titleGu : item.titleEn;
                return (
                  <option key={item.id} value={label}>
                    {label}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-maroon mb-1.5">
              {t(UI_TEXT.form.birthDetails, lang)}
            </label>
            <input
              type="text"
              value={birthDetails}
              onChange={(e) => setBirthDetails(e.target.value)}
              placeholder={t(UI_TEXT.form.birthPlaceholder, lang)}
              className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm text-stone-900 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/15"
            />
          </div>

          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-md hover:bg-emerald-700 active:scale-[0.99] transition-all"
          >
            <Send className="h-4 w-4" />
            <span>{t(UI_TEXT.form.submitWhatsApp, lang)}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
