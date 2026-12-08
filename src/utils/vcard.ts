import { ASTROLOGERS, BUSINESS_INFO } from '../data/businessInfo';
import type { Astrologer, SiteSettings } from '../types/models';

/**
 * Generates a UTF-8 vCard 3.0 payload containing all astrologers' numbers,
 * address, email, and live Digital Smart Card URL.
 */
export function buildVCardContent(
  originUrl?: string,
  astrologersList: Astrologer[] = ASTROLOGERS,
  settings?: Partial<SiteSettings>
): string {
  const siteUrl =
    originUrl ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}/card`
      : 'https://shreegayatrijyotish.vercel.app/card');

  const list = astrologersList.length > 0 ? astrologersList : ASTROLOGERS;
  const taglineGu = settings?.taglineGu || BUSINESS_INFO.taglineGu;
  const taglineEn = settings?.taglineEn || BUSINESS_INFO.taglineEn;
  const addressEn = settings?.addressEn || BUSINESS_INFO.addressEn;
  const email = settings?.email || BUSINESS_INFO.email;
  const mapsUrl = settings?.mapsUrl || BUSINESS_INFO.mapsUrl;

  const noteSummary = list
    .map((a, idx) => {
      const name = a.nameEn || a.nameGu;
      const wa = a.isPrimaryWhatsApp ? ' (WhatsApp)' : '';
      return `${idx + 1}) ${name}${wa}: ${a.phoneDisplay}`;
    })
    .join(' | ');

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${BUSINESS_INFO.orgNameEn} (${BUSINESS_INFO.orgNameGu})`,
    `N:;${BUSINESS_INFO.orgNameEn};;;`,
    `ORG:${BUSINESS_INFO.orgFullNameGu}`,
    `TITLE:${taglineGu} | ${taglineEn}`,
    ...list.map((astro) => `TEL;TYPE=CELL,VOICE:${astro.phoneRaw}`),
    `EMAIL;TYPE=INTERNET,WORK:${email}`,
    `ADR;TYPE=WORK:;;${addressEn};;;India`,
    `URL:${siteUrl}`,
    `URL;TYPE=Location:${mapsUrl}`,
    `NOTE:${noteSummary}`,
    'END:VCARD',
  ];

  return lines.join('\r\n');
}

export function downloadVCard(
  originUrl?: string,
  astrologersList?: Astrologer[],
  settings?: Partial<SiteSettings>
): void {
  const vcfContent = buildVCardContent(originUrl, astrologersList, settings);
  const blob = new Blob([vcfContent], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'Shree_Gayatri_Jyotish_Delvada.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
