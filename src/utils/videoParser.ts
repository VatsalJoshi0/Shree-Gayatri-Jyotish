import type { VideoPlatform } from '../types/models';

export interface ParsedVideo {
  platform: VideoPlatform;
  videoId: string;
  embedUrl: string;
  isVertical: boolean;
  thumbnailUrl?: string;
  canonicalUrl: string;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const INSTAGRAM_CODE_REGEX = /^[a-zA-Z0-9_-]{5,30}$/;

/**
 * Safely parses YouTube (standard, youtu.be, Shorts, embed) and Instagram (Reel, Post) URLs.
 * Rejects any unallowlisted host or unsafe scheme.
 */
export function parseVideoUrl(rawUrl: string): ParsedVideo | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

  // YouTube handling
  if (host === 'youtu.be' || host === 'youtube.com' || host === 'm.youtube.com') {
    let id = '';
    let isVertical = false;

    if (host === 'youtu.be') {
      id = parsed.pathname.split('/').filter(Boolean)[0] || '';
    } else if (parsed.pathname.startsWith('/shorts/')) {
      id = parsed.pathname.split('/')[2] || '';
      isVertical = true;
    } else if (parsed.pathname.startsWith('/embed/')) {
      id = parsed.pathname.split('/')[2] || '';
    } else if (parsed.pathname === '/watch') {
      id = parsed.searchParams.get('v') || '';
    }

    if (!YOUTUBE_ID_REGEX.test(id)) return null;

    return {
      platform: 'youtube',
      videoId: id,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
      isVertical,
      thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      canonicalUrl: isVertical
        ? `https://www.youtube.com/shorts/${id}`
        : `https://www.youtube.com/watch?v=${id}`,
    };
  }

  // Instagram Reel / Post handling
  if (host === 'instagram.com' || host === 'instagr.am') {
    const parts = parsed.pathname.split('/').filter(Boolean);
    const kind = parts[0];
    const code = parts[1] || '';

    if ((kind === 'reel' || kind === 'reels' || kind === 'p') && INSTAGRAM_CODE_REGEX.test(code)) {
      const normalizedKind = kind === 'reels' ? 'reel' : kind;
      return {
        platform: 'instagram',
        videoId: code,
        embedUrl: `https://www.instagram.com/${normalizedKind}/${code}/embed`,
        isVertical: normalizedKind === 'reel',
        canonicalUrl: `https://www.instagram.com/${normalizedKind}/${code}/`,
      };
    }
  }

  return null;
}
