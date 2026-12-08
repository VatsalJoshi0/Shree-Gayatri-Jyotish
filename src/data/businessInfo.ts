import type { AboutContent, Astrologer, SiteSettings, WorkBanner } from '../types/models';

export const BUSINESS_INFO = {
  orgNameGu: 'શ્રી ગાયત્રી જ્યોતિષ',
  orgFullNameGu: 'શ્રી ગાયત્રી જ્યોતિષ કાર્યાલય',
  orgNameEn: 'Shree Gayatri Jyotish',
  orgFullNameEn: 'Shree Gayatri Jyotish Karyalay',
  taglineGu: 'જ્યોતિષ અને વાસ્તુ પરામર્શ',
  taglineEn: 'Vedic Astrology, Vastu & Karmakand Consultation',
  addressGu: 'ગામ: દેલવાડા, તા. ઉના, જિ. ગીર સોમનાથ, ગુજરાત',
  addressEn: 'Village Delvada, Taluka Una, District Gir Somnath, Gujarat, India',
  shortLocationGu: 'દેલવાડા, તા. ઉના (ગીર સોમનાથ)',
  shortLocationEn: 'Delvada, Tal. Una (Gir Somnath)',
  mapsUrl: 'https://maps.app.goo.gl/XJ8FaXivcRz8UzuD6?g_st=aw',
  googleReviewUrl:
    import.meta.env.VITE_GOOGLE_REVIEW_URL?.trim() ||
    'https://maps.app.goo.gl/XJ8FaXivcRz8UzuD6?g_st=aw',
  mapsEmbedQuery: '20.7756040,71.0486010',
  primaryWhatsAppRaw: '917600363100',
  primaryWhatsAppDisplay: '+91 7600363100',
  email: 'gayatrijyotishofficial@gmail.com',
  instagramUrl:
    'https://www.instagram.com/aachary_bharatbhai_joshi?fqnt=YWV2cTgzanh5bHY1',
  instagramHandle: '@aachary_bharatbhai_joshi',
  assets: {
    logoColor: '/assets/logo-color.png',
    logoGold: '/assets/logo-gold.png',
    logoFallback: '/assets/logo-panchmukhi.jpg',
  },
} as const;

export const ASTROLOGERS: Astrologer[] = [
  {
    id: 'bharatbhai',
    nameGu: 'આચાર્ય શ્રી ભરતભાઈ જોષી',
    nameEn: 'Acharya Shree Bharatbhai Joshi',
    roleGu: 'વૈદિક જ્યોતિષ, વાસ્તુશાસ્ત્ર અને શાસ્ત્રોક્ત કર્મકાંડ નિષ્ણાત',
    roleEn: 'Expert in Vedic Astrology, Vastu Shastra & Scriptural Karmakand',
    phoneDisplay: '+91 9898939168',
    phoneRaw: '+919898939168',
    photoUrl: '/assets/astrologers/bharatbhai.jpg',
  },
  {
    id: 'kartik',
    nameGu: 'શાસ્ત્રી શ્રી કાર્તિક જોષી',
    nameEn: 'Shastri Shree Kartik Joshi',
    roleGu: 'વૈદિક જ્યોતિષ, કુંડલી, વાસ્તુ અને શાસ્ત્રોક્ત કર્મકાંડ નિષ્ણાત',
    roleEn: 'Expert in Vedic Astrology, Kundali, Vastu & Karmakand',
    phoneDisplay: '+91 7600363100',
    phoneRaw: '+917600363100',
    photoUrl: '/assets/astrologers/kartik.jpg',
    isPrimaryWhatsApp: true,
  },
  {
    id: 'hareshbhai',
    nameGu: 'શાસ્ત્રી શ્રી હરેશભાઈ જોષી',
    nameEn: 'Shastri Shree Hareshbhai Joshi',
    roleGu: 'વૈદિક જ્યોતિષ, વાસ્તુશાસ્ત્ર અને શાસ્ત્રોક્ત કર્મકાંડ નિષ્ણાત',
    roleEn: 'Expert in Vedic Astrology, Vastu Shastra & Scriptural Karmakand',
    phoneDisplay: '+91 9898602236',
    phoneRaw: '+919898602236',
    photoUrl: '/assets/astrologers/hareshbhai.jpg',
  },
];

export const WORK_BANNERS: WorkBanner[] = [
  {
    id: 'karmakand',
    titleGu: 'કર્મકાંડ અને દેવકાર્ય',
    titleEn: 'Karmakand & Devkarya',
    imageUrl: '/assets/banners/banner-karmakand.jpg',
    isActive: true,
  },
  {
    id: 'vastu',
    titleGu: 'વાસ્તુ શાંતિ અને ગૃહપ્રવેશ',
    titleEn: 'Vastu Shanti & Griha Pravesh',
    imageUrl: '/assets/banners/banner-vastu.jpg',
    isActive: true,
  },
  {
    id: 'navchandi',
    titleGu: 'નવચંડી યજ્ઞ',
    titleEn: 'Navchandi Yagna',
    imageUrl: '/assets/banners/banner-navchandi.jpg',
    isActive: true,
  },
  {
    id: 'grahashanti',
    titleGu: 'જ્યોતિષ, કુંડલી અને ગ્રહ શાંતિ',
    titleEn: 'Astrology, Kundali & Graha Shanti',
    imageUrl: '/assets/banners/banner-grahashanti.jpg',
    isActive: true,
  },
  {
    id: 'pitrukarya',
    titleGu: 'પિતૃકાર્ય અને પંચબલી શ્રાદ્ધ',
    titleEn: 'Pitrukarya & Panchbali Shraddha',
    imageUrl: '/assets/banners/banner-pitrukarya.jpg',
    isActive: true,
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  taglineGu: BUSINESS_INFO.taglineGu,
  taglineEn: BUSINESS_INFO.taglineEn,
  addressGu: BUSINESS_INFO.addressGu,
  addressEn: BUSINESS_INFO.addressEn,
  mapsUrl: BUSINESS_INFO.mapsUrl,
  googleReviewUrl: BUSINESS_INFO.googleReviewUrl,
  email: BUSINESS_INFO.email,
  instagramUrl: BUSINESS_INFO.instagramUrl,
  astrologers: ASTROLOGERS,
  banners: WORK_BANNERS,
};

export const DEFAULT_ABOUT: AboutContent = {
  aboutGu:
    'શ્રી ગાયત્રી જ્યોતિષ કાર્યાલય (દેલવાડા, તા. ઉના) એ વૈદિક જ્યોતિષશાસ્ત્ર, વાસ્તુશાસ્ત્ર અને શાસ્ત્રોક્ત કર્મકાંડ માટેનું વિશ્વસનીય માર્ગદર્શન કેન્દ્ર છે. આચાર્ય શ્રી ભરતભાઈ જોષી, શાસ્ત્રી શ્રી કાર્તિક જોષી અને શાસ્ત્રી શ્રી હરેશભાઈ જોષીના માર્ગદર્શન હેઠળ અહીં જન્મકુંડળી વિશ્લેષણ, લગ્નના મુહૂર્તો તથા ગુણ મિલન, શુભ મુહૂર્ત, ગૃહપ્રવેશ તથા વાસ્તુશાંતિ અને વિવિધ ગ્રહ શાંતિ પૂજનની સચોટ અને સરળ સેવાઓ પૂરી પાડવામાં આવે છે. દેલવાડા તથા આસપાસના ગ્રામ્ય અને શહેરી પરિવારોને જીવનની મૂંઝવણોમાં યોગ્ય ધાર્મિક અને જ્યોતિષીય માર્ગદર્શન અને ઉકેલ આપી સુખ, શાંતિ અને સમૃદ્ધિ તરફ દોરી જવું એ જ અમારો મુખ્ય ઉદ્દેશ્ય છે. કર્મકાંડ/જ્યોતિષ/કુંડલી/નુતન ગૃહપ્રવેશ-વાસ્તુ શાંતિ/નવચંડી યજ્ઞ/દેવકાર્ય/પિતૃકાર્ય/પંચબલી શ્રાદ્ધ/નારાયણ બલી - પ્રેત બલી/સત્યનારાયણ પૂજન તેમજ કર્મકાંડ કે જ્યોતિષ ને લગતા કાર્યો માટે સંપર્ક કરો.',
  aboutEn:
    'Shree Gayatri Jyotish Karyalay (Delvada, Taluka Una) is a trusted guidance center for Vedic Astrology, Vastu Shastra, and scriptural Karmakand rituals. Under the guidance of Acharya Shree Bharatbhai Joshi, Shastri Shree Kartik Joshi, and Shastri Shree Hareshbhai Joshi, we provide accurate and accessible services including Janma Kundali analysis, marriage Muhurat and Gun Milan, auspicious Muhurat selection, Griha Pravesh, Vastu Shanti, and various Graha Shanti pujas. Our primary mission is to offer authentic spiritual and astrological guidance to families in Delvada and surrounding rural and urban areas, helping resolve life’s challenges and leading them toward happiness, peace, and prosperity. Contact us for Karmakand, Astrology, Kundali, New Home Griha Pravesh & Vastu Shanti, Navchandi Yagna, Devkarya, Pitrukarya, Panchbali Shraddha, Narayan Bali – Pret Bali, Satyanarayan Puja, and all other ritual or astrological services.',
};
