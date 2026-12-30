/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { LinkArrow } from '@/components/link-arrow';
import type { Project } from '@/lib/portfolio';
import { openingImage } from '@/lib/opening-image';

/**
 * The end of a case study: a slice of the next project that opens as it scrolls in.
 * data-carry lets the page transition grow the slice into the next opening.
 */
export function NextProject({ next, className = '' }: { next: Project; className?: string }) {
  const image = openingImage(next);
  return (
    <a className={`next-project ${className}`} href={`/work/${next.slug}`}>
      <span className="eyebrow">Next project</span>
      <span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span>
      <span className="next-window" data-carry>
        <img src={image.src} alt="" width={image.width} height={image.height} style={image.position ? { objectPosition: image.position } : undefined} loading="lazy" decoding="async" />
      </span>
    </a>
  );
}
