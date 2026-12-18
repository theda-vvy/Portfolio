import { evoqueSizes } from '@/lib/evoque-sizes';

const base = '/projects/evoque/v2/';

/** An EVOQUE image by name: its path, the small variant as srcset, and its size. */
export function evoqueSource(name: string) {
  const [width, height, small] = evoqueSizes[name] ?? [1600, 1000, 0];
  const src = `${base}${name}.webp`;
  return { src, srcSet: small ? `${base}${name}-s.webp ${small}w, ${src} ${width}w` : undefined, width, height, small: `${base}${name}-s.webp` };
}
