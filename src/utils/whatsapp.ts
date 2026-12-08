import { BUSINESS_INFO } from '../data/businessInfo';
import type { Language } from '../types/models';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.primaryWhatsAppRaw}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(lang: Language): string {
  const msg =
    lang === 'gu'
      ? 'નમસ્તે શાસ્ત્રીજી, મને શ્રી ગાયત્રી જ્યોતિષ કાર્યાલય (દેલવાડા) માંથી જ્યોતિષ / વાસ્તુ / કર્મકાંડ અંગે પરામર્શ જોઈએ છે.'
      : 'Namaste Shastriji, I would like a consultation from Shree Gayatri Jyotish Karyalay (Delvada) regarding Astrology / Vastu / Karmakand.';
  return buildWhatsAppUrl(msg);
}

export function getServiceWhatsAppUrl(serviceTitle: string, lang: Language): string {
  const msg =
    lang === 'gu'
      ? `નમસ્તે શાસ્ત્રીજી, મને "${serviceTitle}" સેવા અંગે માહિતી અને માર્ગદર્શન જોઈએ છે.`
      : `Namaste Shastriji, I would like information and guidance regarding "${serviceTitle}".`;
  return buildWhatsAppUrl(msg);
}

export function getConsultationFormWhatsAppUrl(params: {
  name: string;
  mobile: string;
  service: string;
  birthDetails?: string;
  lang: Language;
}): string {
  const { name, mobile, service, birthDetails, lang } = params;
  if (lang === 'gu') {
    const lines = [
      '🙏 *નવું પરામર્શ બુકિંગ — શ્રી ગાયત્રી જ્યોતિષ*',
      `• *નામ:* ${name}`,
      `• *મોબાઈલ:* ${mobile}`,
      `• *સેવા:* ${service}`,
      birthDetails?.trim() ? `• *જન્મ વિગત:* ${birthDetails.trim()}` : '',
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join('\n'));
  }

  const lines = [
    '🙏 *New Consultation Inquiry — Shree Gayatri Jyotish*',
    `• *Name:* ${name}`,
    `• *Mobile:* ${mobile}`,
    `• *Service:* ${service}`,
    birthDetails?.trim() ? `• *Birth Details:* ${birthDetails.trim()}` : '',
  ].filter(Boolean);
  return buildWhatsAppUrl(lines.join('\n'));
}

export function getShareWhatsAppUrl(title: string, url: string): string {
  const text = `${title}\n${url}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
