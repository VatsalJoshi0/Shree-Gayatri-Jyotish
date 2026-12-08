import { CLOUDINARY_CONFIG, isCloudinaryConfigured } from '../config/cloudinary';
import type { PostImage } from '../types/models';
import { compressImageFile } from './imageCompress';

/**
 * Injects Cloudinary f_auto,q_auto,w_<width> transformation into secure URLs
 * for ultra-fast rural 4G image delivery.
 */
export function getOptimizedImageUrl(url: string, width = 800): string {
  if (!url) return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url;
  }
  return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);
}

/**
 * Compresses image on client and uploads via Cloudinary Unsigned Upload Preset
 * (Zero server/Firebase Storage needed).
 */
export async function uploadImageToCloudinary(file: File): Promise<PostImage> {
  if (!isCloudinaryConfigured) {
    throw new Error(
      'Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.'
    );
  }

  const compressedFile = await compressImageFile(file);
  const formData = new FormData();
  formData.append('file', compressedFile);
  formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
  formData.append('folder', CLOUDINARY_CONFIG.folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`;

  const res = await fetch(endpoint, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Cloudinary upload failed (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as { secure_url: string; public_id: string };
  return {
    url: data.secure_url,
    publicId: data.public_id,
  };
}
