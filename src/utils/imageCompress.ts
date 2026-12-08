/**
 * Compresses an uploaded image file client-side using an offscreen <canvas>.
 * Caps the longest edge to maxDimension (1280px) and encodes as WebP (0.82)
 * with JPEG fallback, keeping rural 4G uploads fast (~120-250KB).
 */
export async function compressImageFile(
  file: File,
  maxDimension = 1280,
  quality = 0.82
): Promise<File> {
  if (!file.type.startsWith('image/')) {
    return file;
  }

  const imageUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to decode image'));
      el.src = imageUrl;
    });

    const { width, height } = img;
    let targetW = width;
    let targetH = height;

    if (width > maxDimension || height > maxDimension) {
      if (width >= height) {
        targetW = maxDimension;
        targetH = Math.round((height / width) * maxDimension);
      } else {
        targetH = maxDimension;
        targetW = Math.round((width / height) * maxDimension);
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;

    const ctx = canvas.getContext('2d');
    if (!ctx) return file;

    ctx.drawImage(img, 0, 0, targetW, targetH);

    const tryExport = (mime: string): Promise<Blob | null> =>
      new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), mime, quality));

    let blob = await tryExport('image/webp');
    let ext = 'webp';
    let outMime = 'image/webp';

    if (!blob || blob.type !== 'image/webp') {
      blob = await tryExport('image/jpeg');
      ext = 'jpg';
      outMime = 'image/jpeg';
    }

    if (!blob) return file;

    const baseName = file.name.replace(/\.[^.]+$/, '') || 'upload';
    return new File([blob], `${baseName}.${ext}`, { type: outMime });
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}
