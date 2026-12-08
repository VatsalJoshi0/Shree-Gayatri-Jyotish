export type Language = 'gu' | 'en';

export type ServiceCategory = 'jyotish' | 'vastu' | 'karmakand';

export type PostCategory =
  | 'karmakand'
  | 'vastu'
  | 'jyotish'
  | 'yagna'
  | 'article'
  | 'custom';

export type VideoPlatform = 'youtube' | 'instagram' | 'none';

export interface Astrologer {
  id: string;
  nameGu: string;
  nameEn: string;
  roleGu: string;
  roleEn: string;
  phoneDisplay: string;
  phoneRaw: string;
  photoUrl: string;
  isPrimaryWhatsApp?: boolean;
}

export interface WorkBanner {
  id: string;
  titleGu: string;
  titleEn: string;
  imageUrl: string;
  isActive: boolean;
}

export interface SiteSettings {
  taglineGu: string;
  taglineEn: string;
  addressGu: string;
  addressEn: string;
  mapsUrl: string;
  googleReviewUrl: string;
  email: string;
  instagramUrl: string;
  astrologers: Astrologer[];
  banners: WorkBanner[];
}

export interface AboutContent {
  aboutGu: string;
  aboutEn: string;
  updatedAt?: string;
}

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  titleGu: string;
  titleEn: string;
  descriptionGu: string;
  descriptionEn: string;
  icon: string;
  order: number;
  isActive: boolean;
}

export interface PostImage {
  url: string;
  publicId: string;
}

export interface BlogPost {
  id: string;
  titleGu: string;
  titleEn: string;
  category: PostCategory;
  customCategory?: string;
  descriptionGu: string;
  descriptionEn: string;
  date: string; // YYYY-MM-DD
  images: PostImage[];
  videoUrl: string;
  videoPlatform: VideoPlatform;
  videoId: string;
  isPublished: boolean;
  createdAt?: string;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  titleGu: string;
  titleEn: string;
  category: PostCategory | 'other';
  imageUrl: string;
  publicId: string;
  videoUrl: string;
  videoPlatform: VideoPlatform;
  videoId: string;
  createdAt?: string;
}

export interface FestivalPost {
  id: string;
  titleGu: string;
  titleEn: string;
  festivalName: string;
  imageUrl: string;
  ctaTextGu: string;
  ctaTextEn: string;
  isActive: boolean;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
}
