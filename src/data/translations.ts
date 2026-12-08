import type { Language } from '../types/models';

export const UI_TEXT = {
  nav: {
    home: { gu: 'હોમ', en: 'Home' },
    about: { gu: 'અમારા વિશે', en: 'About' },
    services: { gu: 'સેવાઓ', en: 'Services' },
    blog: { gu: 'કાર્યો અને બ્લોગ', en: 'Work & Blog' },
    card: { gu: 'ડિજિટલ કાર્ડ', en: 'Smart Card' },
    admin: { gu: 'એડમિન', en: 'Admin' },
  },
  actions: {
    call: { gu: 'કૉલ કરો', en: 'Call Now' },
    whatsapp: { gu: 'WhatsApp', en: 'WhatsApp' },
    directions: { gu: 'લોકેશન / રસ્તો', en: 'Directions' },
    locationShort: { gu: 'લોકેશન', en: 'Location' },
    saveContact: { gu: 'નંબર સેવ કરો', en: 'Save Contact' },
    share: { gu: 'શેર કરો', en: 'Share' },
    inquireService: { gu: 'WhatsApp પર પૂછપરછ કરો', en: 'Inquire on WhatsApp' },
    viewAllServices: { gu: 'બધી સેવાઓ જુઓ', en: 'View All Services' },
    viewAllPosts: { gu: 'બધા કાર્યો અને બ્લોગ જુઓ', en: 'View All Work & Blog' },
    readMore: { gu: 'વધુ વાંચો', en: 'Read More' },
    leaveReview: { gu: 'Google રિવ્યુ આપો', en: 'Leave Google Review' },
    chooseAstrologer: { gu: 'વાત કરવા માટે પંડિતજી પસંદ કરો', en: 'Select an Astrologer to Call' },
    close: { gu: 'બંધ કરો', en: 'Close' },
  },
  home: {
    trustedBadge: { gu: 'વિશ્વસનીય વૈદિક માર્ગદર્શન', en: 'Trusted Vedic Guidance' },
    aboutTitle: { gu: 'અમારા વિશે', en: 'About Our Karyalay' },
    servicesTitle: { gu: 'અમારી મુખ્ય સેવાઓ', en: 'Our Key Services' },
    latestWorkTitle: { gu: 'તાજેતરના કાર્યો અને બ્લોગ', en: 'Recent Rituals & Blog' },
    consultationTitle: { gu: 'ઝડપી જ્યોતિષ / વાસ્તુ પરામર્શ બુક કરો', en: 'Quick WhatsApp Consultation' },
    consultationSubtitle: {
      gu: 'નીચેની વિગતો ભરીને સીધો WhatsApp પર સંદેશ મોકલો.',
      en: 'Fill in your details below to send an instant WhatsApp inquiry.',
    },
    noPostsYet: {
      gu: 'અમારા તાજેતરના યજ્ઞો, વાસ્તુ મુલાકાતો અને ધાર્મિક લેખો ટૂંક સમયમાં અહીં પ્રકાશિત થશે.',
      en: 'Recent yagnas, vastu visits, and spiritual articles will appear here shortly.',
    },
  },
  form: {
    name: { gu: 'તમારું પૂરું નામ *', en: 'Your Full Name *' },
    mobile: { gu: 'મોબાઈલ નંબર *', en: 'Mobile Number *' },
    service: { gu: 'સેવા પસંદ કરો *', en: 'Select Service *' },
    birthDetails: {
      gu: 'જન્મ તારીખ, સમય અને સ્થળ (વૈકલ્પિક - કુંડળી માટે)',
      en: 'Birth Date, Time & Place (Optional - for Kundali)',
    },
    birthPlaceholder: {
      gu: 'દા.ત. 15/08/1995, સવારે 8:30, દેલવાડા',
      en: 'e.g. 15/08/1995, 8:30 AM, Delvada',
    },
    submitWhatsApp: {
      gu: 'WhatsApp પર પૂછપરછ મોકલો',
      en: 'Send Inquiry on WhatsApp',
    },
  },
  categories: {
    all: { gu: 'બધું', en: 'All' },
    karmakand: { gu: 'કર્મકાંડ', en: 'Karmakand' },
    vastu: { gu: 'વાસ્તુ', en: 'Vastu' },
    jyotish: { gu: 'જ્યોતિષ', en: 'Jyotish' },
    yagna: { gu: 'યજ્ઞ / પૂજન', en: 'Yagna / Puja' },
    article: { gu: 'ધાર્મિક લેખ', en: 'Article' },
    custom: { gu: 'અન્ય / કસ્ટમ', en: 'Custom' },
    other: { gu: 'અન્ય', en: 'Other' },
  },
} as const;

export function t(obj: { gu: string; en: string }, lang: Language): string {
  return obj[lang];
}
