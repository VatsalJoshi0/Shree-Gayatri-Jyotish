import { useState } from 'react';
import { ExternalLink, Play, Video } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { VideoPlatform } from '../../types/models';
import { parseVideoUrl } from '../../utils/videoParser';

interface VideoEmbedProps {
  videoUrl: string;
  platform?: VideoPlatform;
  videoId?: string;
  title?: string;
}

export function VideoEmbed({ videoUrl, title = 'Ritual Video' }: VideoEmbedProps) {
  const { lang } = useLanguage();
  const [activated, setActivated] = useState(false);

  const parsed = parseVideoUrl(videoUrl);
  if (!parsed) return null;

  if (parsed.platform === 'youtube') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-2xl bg-matte border border-gold/30 shadow-sm ${
          parsed.isVertical ? 'max-w-[340px] mx-auto aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {!activated ? (
          <button
            type="button"
            onClick={() => setActivated(true)}
            className="group relative w-full h-full flex items-center justify-center focus:outline-none"
            aria-label={lang === 'gu' ? 'વિડિયો ચલાવો' : 'Play video'}
          >
            <img
              src={parsed.thumbnailUrl}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="relative z-10 flex flex-col items-center gap-2">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-saffron text-white shadow-lg group-hover:bg-saffron-dark transition-colors">
                <Play className="h-7 w-7 fill-white ml-0.5" />
              </span>
              <span className="rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-gold-light">
                {lang === 'gu' ? 'વિડિયો જોવા માટે ટૅપ કરો' : 'Tap to load video'}
              </span>
            </div>
          </button>
        ) : (
          <iframe
            src={parsed.embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        )}
      </div>
    );
  }

  // Instagram Reel / Post resilient card + iframe
  return (
    <div className="rounded-2xl border border-gold/40 bg-ivory-warm p-4 shadow-sm max-w-md mx-auto">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 text-maroon font-semibold text-sm">
          <Video className="h-4 w-4 text-saffron" />
          <span>{lang === 'gu' ? 'Instagram વિડિયો / રીલ' : 'Instagram Reel / Video'}</span>
        </div>
        <a
          href={parsed.canonicalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-1.5 text-xs font-semibold text-white hover:bg-maroon-dark transition-colors"
        >
          <span>{lang === 'gu' ? 'Instagram પર જુઓ' : 'Open Instagram'}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <div className="aspect-[9/12] max-h-[460px] w-full overflow-hidden rounded-xl bg-white border border-gold/20">
        <iframe
          src={parsed.embedUrl}
          title={title}
          loading="lazy"
          className="w-full h-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
