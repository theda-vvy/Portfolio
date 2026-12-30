import { puddleSizes } from '@/lib/puddle-sizes';

const base = '/projects/puddle-and-crumb/';

/** A Puddle & Crumb image by name: its path, the small variant as srcset, and its size. */
export function puddleSource(name: string) {
  const [width, height, small] = puddleSizes[name] ?? [1200, 1200, 0];
  const src = `${base}${name}.webp`;
  return { src, srcSet: small ? `${base}${name}-s.webp ${small}w, ${src} ${width}w` : undefined, width, height };
}
