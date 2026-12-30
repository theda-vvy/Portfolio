import type { Project, ProjectMedia } from '@/lib/portfolio';

/** The picture each bespoke case study opens on. It is what the next-project strip shows, so the strip can grow into it. */
const openings: Record<string, ProjectMedia> = {
  tiva: { src: '/projects/tiva/opening.webp', width: 1600, height: 1000, alt: '' },
  roll: { src: '/projects/roll/v3/ae-g1-poster.jpg', width: 1600, height: 900, alt: '' },
  umoja: { src: '/projects/umoja/ring-sage.webp', width: 1254, height: 1254, alt: '' },
  aplomb: { src: '/projects/aplomb/product_design/aplomb-06-400-editorial.webp', width: 1600, height: 1067, alt: '', position: '50% 82%' },
};
const usesCover = new Set(['evoque', 'puddle-and-crumb']);

export function openingImage(project: Project): ProjectMedia {
  return openings[project.slug] ?? (usesCover.has(project.slug) ? project.cover : project.hero);
}
