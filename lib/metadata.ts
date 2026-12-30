import type { Metadata } from 'next';
import { content, founder } from '@/lib/site-content';

/** The picture shown when a link is shared. Projects have their own in public/og, named by slug. */
export const shareImage = (name = 'site', alt = `${founder.name}, ${founder.shortRole}`) => ({ url: `/og/${name}.jpg`, width: 1200, height: 630, alt });

export function pageMetadata(title: string, path: string, description = content.description, image = shareImage()): Metadata {
  const fullTitle = `${title} — ${founder.name}`;
  const url = new URL(path, founder.siteUrl).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', title: fullTitle, description, url, siteName: founder.name, locale: 'en_NG', images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  };
}
