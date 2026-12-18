import { umojaSizes } from '@/lib/umoja-sizes';

const base = '/projects/umoja/';

/** An Umoja image by name: its path, the 960 px variant as srcset, and its size. */
export function umojaSource(name: string) {
  const [width, height, small] = umojaSizes[name] ?? [1600, 1000, 0];
  const src = `${base}${name}.webp`;
  return { src, srcSet: small ? `${base}${name}-s.webp ${small}w, ${src} ${width}w` : undefined, width, height, small: `${base}${name}-s.webp` };
}
