import type { MetadataRoute } from 'next';
import { founder } from '@/lib/site-content';

/** Preview builds are kept out of search by the noindex tag in the layout, which a crawler has to be able to read. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${founder.siteUrl}/sitemap.xml` };
}
