export const CLOUDINARY_CONFIG = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim() || '',
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim() || '',
  folder: 'shree-gayatri-jyotish',
};

export const isCloudinaryConfigured = Boolean(
  CLOUDINARY_CONFIG.cloudName && CLOUDINARY_CONFIG.uploadPreset
);
