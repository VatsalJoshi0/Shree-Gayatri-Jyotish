import { describe, expect, it } from 'vitest';
import { getOptimizedImageUrl } from '../cloudinaryUpload';
import { buildVCardContent } from '../vcard';
import { parseVideoUrl } from '../videoParser';
import {
  getConsultationFormWhatsAppUrl,
  getGeneralWhatsAppUrl,
  getServiceWhatsAppUrl,
} from '../whatsapp';

describe('vCard generator', () => {
  it('includes all 3 astrologer numbers, email, and Delvada address', () => {
    const vcf = buildVCardContent('https://shreegayatrijyotish.vercel.app/card');
    expect(vcf).toContain('BEGIN:VCARD');
    expect(vcf).toContain('VERSION:3.0');
    expect(vcf).toContain('+919898939168');
    expect(vcf).toContain('+917600363100');
    expect(vcf).toContain('+919898602236');
    expect(vcf).toContain('gayatrijyotishofficial@gmail.com');
    expect(vcf).toContain('Delvada');
    expect(vcf).toContain('END:VCARD');
  });

  it('supports dynamically added astrologers in vCard output', () => {
    const vcf = buildVCardContent('https://shreegayatrijyotish.vercel.app/card', [
      {
        id: 'custom-1',
        nameGu: 'શાસ્ત્રી શ્રી નવું નામ',
        nameEn: 'Shastri New',
        roleGu: 'કર્મકાંડ',
        roleEn: 'Karmakand',
        phoneDisplay: '+91 9999900000',
        phoneRaw: '+919999900000',
        photoUrl: '',
      },
    ]);
    expect(vcf).toContain('+919999900000');
    expect(vcf).toContain('Shastri New');
  });
});

describe('WhatsApp deep links', () => {
  it('always targets primary WhatsApp number 917600363100', () => {
    expect(getGeneralWhatsAppUrl('gu')).toContain('https://wa.me/917600363100?text=');
    expect(getServiceWhatsAppUrl('નવચંડી યજ્ઞ', 'gu')).toContain('https://wa.me/917600363100?text=');

    const formUrl = getConsultationFormWhatsAppUrl({
      name: 'Ramesh',
      mobile: '9999999999',
      service: 'જન્મકુંડળી વિશ્લેષણ',
      birthDetails: '10/05/1992 Delvada',
      lang: 'gu',
    });
    expect(formUrl).toContain('https://wa.me/917600363100?text=');
    expect(decodeURIComponent(formUrl)).toContain('Ramesh');
    expect(decodeURIComponent(formUrl)).toContain('10/05/1992 Delvada');
  });
});

describe('Video URL parser', () => {
  it('parses YouTube watch, youtu.be, and Shorts URLs safely', () => {
    const watch = parseVideoUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    expect(watch?.platform).toBe('youtube');
    expect(watch?.videoId).toBe('dQw4w9WgXcQ');
    expect(watch?.isVertical).toBe(false);

    const short = parseVideoUrl('https://youtube.com/shorts/AbCdEfGhI12?si=xyz');
    expect(short?.platform).toBe('youtube');
    expect(short?.videoId).toBe('AbCdEfGhI12');
    expect(short?.isVertical).toBe(true);

    const youtuBe = parseVideoUrl('https://youtu.be/dQw4w9WgXcQ');
    expect(youtuBe?.videoId).toBe('dQw4w9WgXcQ');
  });

  it('parses Instagram Reels and rejects unsafe or unknown URLs', () => {
    const reel = parseVideoUrl('https://www.instagram.com/reel/C9xAbCdEf12/?igsh=123');
    expect(reel?.platform).toBe('instagram');
    expect(reel?.videoId).toBe('C9xAbCdEf12');
    expect(reel?.isVertical).toBe(true);

    expect(parseVideoUrl('javascript:alert(1)')).toBeNull();
    expect(parseVideoUrl('https://evil.example.com/video.mp4')).toBeNull();
  });
});

describe('Cloudinary optimization URL helper', () => {
  it('injects f_auto,q_auto,w_<width> on Cloudinary URLs', () => {
    const raw = 'https://res.cloudinary.com/demo/image/upload/v123/sample.webp';
    expect(getOptimizedImageUrl(raw, 600)).toBe(
      'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_600/v123/sample.webp'
    );
  });
});

import { MAX_TOTAL_IMAGES, computePhotoUsage } from '../../config/limits';
import type { BlogPost, GalleryItem } from '../../types/models';

describe('Photo upload quota calculator', () => {
  it('computes 0%, 75% warning threshold, and 100% hard limit', () => {
    expect(computePhotoUsage([], [])).toEqual({
      used: 0,
      max: MAX_TOTAL_IMAGES,
      percent: 0,
      isWarning: false,
      isLimitReached: false,
    });

    const makeImages = (count: number) =>
      Array.from({ length: count }, (_, i) => ({
        url: `https://res.cloudinary.com/demo/image/upload/v1/img_${i}.webp`,
        publicId: `img_${i}`,
      }));

    const post113: BlogPost = {
      id: 'p1',
      titleGu: 'Test',
      titleEn: 'Test',
      category: 'custom',
      customCategory: 'ભાગવત કથા',
      descriptionGu: 'desc',
      descriptionEn: '',
      date: '2026-12-08',
      images: makeImages(110),
      videoUrl: '',
      videoPlatform: 'none',
      videoId: '',
      isPublished: true,
    };

    const gallery3: GalleryItem[] = [1, 2, 3].map((n) => ({
      id: `g${n}`,
      type: 'image',
      titleGu: 'Photo',
      titleEn: '',
      category: 'karmakand',
      imageUrl: `https://res.cloudinary.com/demo/image/upload/v1/g_${n}.webp`,
      publicId: `g_${n}`,
      videoUrl: '',
      videoPlatform: 'none',
      videoId: '',
    }));

    const at75 = computePhotoUsage([post113], gallery3);
    expect(at75.used).toBe(113);
    expect(at75.percent).toBe(75);
    expect(at75.isWarning).toBe(true);
    expect(at75.isLimitReached).toBe(false);

    const post150: BlogPost = { ...post113, images: makeImages(150) };
    const at100 = computePhotoUsage([post150], []);
    expect(at100.used).toBe(150);
    expect(at100.percent).toBe(100);
    expect(at100.isWarning).toBe(true);
    expect(at100.isLimitReached).toBe(true);
  });
});
