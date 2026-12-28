import type { MetadataRoute } from 'next';
import { caseStudies, earlierWork } from '@/lib/portfolio';
import { musings } from '@/lib/musings';
import { founder } from '@/lib/site-content';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/work',
    ...[...caseStudies, ...earlierWork].map(({ slug }) => `/work/${slug}`),
    '/about',
    '/musings',
    ...musings.map(({ slug }) => `/musings/${slug}`),
    '/hire',
    '/contact',
  ];
  return paths.map((path) => ({ url: new URL(path, founder.siteUrl).toString() }));
}
