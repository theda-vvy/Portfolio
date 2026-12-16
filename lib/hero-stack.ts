import { publishedProjects } from '@/lib/portfolio';

export type StackImage = { src: string; alt: string; project: string };

// Images that appear where the cursor rests on the homepage hero, in order.
// Placeholders until the 4:5 (1080 × 1350) set arrives: project covers, cropped to 4:5.
export const heroStack: StackImage[] = publishedProjects.map((project) => ({
  src: project.cover.src,
  alt: project.cover.alt,
  project: project.title,
}));
