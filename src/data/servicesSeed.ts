import type { ServiceCategory, ServiceItem } from '../types/models';

export const SERVICE_CATEGORIES: Record<
  ServiceCategory,
  { titleGu: string; titleEn: string; subtitleGu: string; subtitleEn: string }
> = {
  jyotish: {
    titleGu: 'જ્યોતિષ અને કુંડલી',
    titleEn: 'Astrology & Kundali',
    subtitleGu: 'વૈદિક જ્યોતિષ આધારિત સચોટ જીવન માર્ગદર્શન',
    subtitleEn: 'Accurate Vedic astrology guidance for every milestone',
  },
  vastu: {
    titleGu: 'વાસ્તુ શાસ્ત્ર',
    titleEn: 'Vastu Shastra',
    subtitleGu: 'ઘર, દુકાન અને વ્યવસાયમાં સુખ-શાંતિ અને સમૃદ્ધિ',
    subtitleEn: 'Harmonious Vastu solutions for home, shop, and business',
  },
  karmakand: {
    titleGu: 'શાસ્ત્રોક્ત કર્મકાંડ',
    titleEn: 'Scriptural Karmakand',
    subtitleGu: 'વિધિવિધાન અને વૈદિક મંત્રોચ્ચાર સાથે સંપૂર્ણ પૂજન',
    subtitleEn: 'Authentic Vedic rituals performed with scriptural precision',
  },
};

export const SERVICES_SEED: ServiceItem[] = [
  // 1. જ્યોતિષ અને કુંડલી
  {
    id: 'janma-kundali',
    category: 'jyotish',
    titleGu: 'જન્મકુંડળી વિશ્લેષણ',
    titleEn: 'Janma Kundali Analysis',
    descriptionGu:
      'જન્મ તારીખ, સમય અને સ્થળ પરથી ગ્રહદશા, કારકિર્દી, આરોગ્ય, શિક્ષણ અને જીવનના મહત્વપૂર્ણ નિર્ણયોનું સચોટ ફળકથન.',
    descriptionEn:
      'Detailed birth chart analysis covering planetary periods, career, health, education, and practical remedies.',
    icon: 'Sun',
    order: 1,
    isActive: true,
  },
  {
    id: 'lagna-muhurat-gun-milan',
    category: 'jyotish',
    titleGu: 'લગ્નના મુહૂર્તો તથા ગુણ મિલન',
    titleEn: 'Marriage Muhurat & Gun Milan',
    descriptionGu:
      'વર-કન્યાની કુંડળીનું શાસ્ત્રોક્ત અષ્ટકૂટ ગુણ મિલન, મંગળ દોષ તપાસ અને શુભ લગ્ન મુહૂર્ત નિર્ધારણ.',
    descriptionEn:
      'Traditional Ashtakoot Kundali matching, Manglik analysis, and auspicious wedding date selection.',
    icon: 'HeartHandshake',
    order: 2,
    isActive: true,
  },
  {
    id: 'shubh-muhurat',
    category: 'jyotish',
    titleGu: 'શુભ મુહૂર્ત',
    titleEn: 'Auspicious Muhurat Selection',
    descriptionGu:
      'નવો વ્યવસાય, દુકાન ઉદ્ઘાટન, વાહન ખરીદી, ભૂમિપૂજન, સગાઈ અને મુંડન જેવા માંગલિક કાર્યો માટે ઉત્તમ મુહૂર્ત.',
    descriptionEn:
      'Auspicious timings for business opening, vehicle purchase, Bhoomi Pujan, engagement, and family ceremonies.',
    icon: 'CalendarCheck',
    order: 3,
    isActive: true,
  },

  // 2. વાસ્તુ શાસ્ત્ર
  {
    id: 'griha-pravesh-vastu-shanti',
    category: 'vastu',
    titleGu: 'નુતન ગૃહપ્રવેશ અને વાસ્તુ શાંતિ',
    titleEn: 'New Home Griha Pravesh & Vastu Shanti',
    descriptionGu:
      'નવા ઘરમાં શુભ પ્રવેશ વિધિ, વાસ્તુ પુરુષ પૂજન, કળશ સ્થાપના અને હવન દ્વારા સકારાત્મક ઊર્જાની સ્થાપના.',
    descriptionEn:
      'Complete Griha Pravesh ceremony with Vastu Purush puja, Kalash Sthapana, and sacred havan for positivity.',
    icon: 'Home',
    order: 4,
    isActive: true,
  },
  {
    id: 'ghar-dukan-vastu',
    category: 'vastu',
    titleGu: 'ઘર-દુકાન વાસ્તુ પરામર્શ',
    titleEn: 'Home & Commercial Vastu Consultation',
    descriptionGu:
      'બાંધકામ પહેલાં કે પછી તોડફોડ વગરના સરળ વાસ્તુ ઉપાયો દ્વારા ઘર, ઓફિસ અને દુકાનમાં પ્રગતિ અને શાંતિ.',
    descriptionEn:
      'Practical, non-structural Vastu remedies for homes, shops, and offices before or after construction.',
    icon: 'Compass',
    order: 5,
    isActive: true,
  },

  // 3. શાસ્ત્રોક્ત કર્મકાંડ
  {
    id: 'navchandi-yagna',
    category: 'karmakand',
    titleGu: 'નવચંડી યજ્ઞ',
    titleEn: 'Navchandi Yagna',
    descriptionGu:
      'માતાજીની કૃપા, કુળદેવી પ્રસન્નતા, શત્રુ બાધા નિવારણ અને પરિવારની સુખ-સમૃદ્ધિ માટે શાસ્ત્રોક્ત નવચંડી હવન.',
    descriptionEn:
      'Sacred Navchandi Yagna performed with Vedic chanting for divine grace, protection, and family prosperity.',
    icon: 'Flame',
    order: 6,
    isActive: true,
  },
  {
    id: 'graha-shanti-pujan',
    category: 'karmakand',
    titleGu: 'ગ્રહ શાંતિ પૂજન',
    titleEn: 'Graha Shanti Pujan',
    descriptionGu:
      'નવગ્રહ શાંતિ, કાલસર્પ દોષ, પિતૃદોષ, મંગળ દોષ અને રાહુ-કેતુ પીડા નિવારણ માટે વિશેષ વૈદિક પૂજન-હવન.',
    descriptionEn:
      'Navagraha Shanti, Kaal Sarp, Manglik, and planetary dosha pacification pujas and havans.',
    icon: 'Sparkles',
    order: 7,
    isActive: true,
  },
  {
    id: 'devkarya',
    category: 'karmakand',
    titleGu: 'દેવકાર્ય',
    titleEn: 'Devkarya Rituals',
    descriptionGu:
      'પ્રાણપ્રતિષ્ઠા, રુદ્રાભિષેક, લઘુરુદ્ર, ગણેશ સ્થાપના, હનુમાનજી તથા કુળદેવી પૂજન અને અન્ય દેવકાર્ય વિધિઓ.',
    descriptionEn:
      'Pran Pratishtha, Rudrabhishek, Laghu Rudra, Kuldevi puja, and auspicious temple or home Devkarya rituals.',
    icon: 'Flower2',
    order: 8,
    isActive: true,
  },
  {
    id: 'pitrukarya',
    category: 'karmakand',
    titleGu: 'પિતૃકાર્ય',
    titleEn: 'Pitrukarya & Ancestral Rites',
    descriptionGu:
      'પિતૃઓની તૃપ્તિ, પિતૃદોષ નિવારણ અને પિતૃશાંતિ માટે શાસ્ત્રોક્ત વિધિવિધાન અને તર્પણ.',
    descriptionEn:
      'Authentic ancestral peace rituals, Tarpan, and Pitru Dosha remedies performed with full devotion.',
    icon: 'BookOpen',
    order: 9,
    isActive: true,
  },
  {
    id: 'panchbali-shraddha',
    category: 'karmakand',
    titleGu: 'પંચબલી શ્રાદ્ધ',
    titleEn: 'Panchbali Shraddha',
    descriptionGu:
      'પિતૃપક્ષ અને વિશેષ તિથિઓમાં શાસ્ત્રોક્ત પંચબલી શ્રાદ્ધ તથા પિંડદાન વિધિનું સંપૂર્ણ સંચાલન.',
    descriptionEn:
      'Scriptural Panchbali Shraddha and Pind Daan rituals for Pitru Paksha and annual remembrance tithis.',
    icon: 'ScrollText',
    order: 10,
    isActive: true,
  },
  {
    id: 'narayan-bali-pret-bali',
    category: 'karmakand',
    titleGu: 'નારાયણ બલી – પ્રેત બલી',
    titleEn: 'Narayan Bali – Pret Bali',
    descriptionGu:
      'અકાળ મૃત્યુ, અતૃપ્ત પિતૃ બાધા અને ગંભીર પિતૃદોષની શાંતિ માટે વિશેષ નારાયણ બલી – પ્રેત બલી કર્મકાંડ.',
    descriptionEn:
      'Specialized Narayan Bali and Pret Bali Vedic rituals for ancestral liberation and resolving Pitru hurdles.',
    icon: 'ShieldCheck',
    order: 11,
    isActive: true,
  },
  {
    id: 'satyanarayan-pujan',
    category: 'karmakand',
    titleGu: 'સત્યનારાયણ પૂજન',
    titleEn: 'Satyanarayan Katha & Pujan',
    descriptionGu:
      'પૂર્ણિમા, શુભ પ્રસંગ, નૂતન કાર્યારંભ અથવા પરિવારની સુખ-શાંતિ માટે શ્રી સત્યનારાયણ ભગવાનની કથા અને પૂજા.',
    descriptionEn:
      'Sacred Shree Satyanarayan Katha and Puja for auspicious occasions, new beginnings, and family harmony.',
    icon: 'Star',
    order: 12,
    isActive: true,
  },
];
