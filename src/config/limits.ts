import type { BlogPost, GalleryItem } from '../types/models';

/**
 * Calibrated for Firebase Spark Plan (50K reads/day) + Cloudinary Free Tier (25 GB):
 * 150 compressed WebP photos (~30 MB total) keeps public page loads fast on 4G
 * and keeps Firestore document reads well within zero-cost limits.
 */
export const MAX_TOTAL_IMAGES = 150;
export const WARNING_THRESHOLD_PERCENT = 75;

export interface PhotoQuotaStatus {
  used: number;
  max: number;
  percent: number;
  isWarning: boolean;
  isLimitReached: boolean;
}

export function computePhotoUsage(
  posts: BlogPost[],
  galleryItems: GalleryItem[]
): PhotoQuotaStatus {
  const postImageCount = posts.reduce(
    (sum, post) => sum + (Array.isArray(post.images) ? post.images.length : 0),
    0
  );
  const galleryImageCount = galleryItems.filter(
    (item) => item.type === 'image' && Boolean(item.imageUrl)
  ).length;

  const used = postImageCount + galleryImageCount;
  const percent = Math.min(100, Math.round((used / MAX_TOTAL_IMAGES) * 100));

  return {
    used,
    max: MAX_TOTAL_IMAGES,
    percent,
    isWarning: percent >= WARNING_THRESHOLD_PERCENT,
    isLimitReached: used >= MAX_TOTAL_IMAGES,
  };
}
