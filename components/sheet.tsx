import type { ReactNode } from 'react';
import { LinkArrow } from '@/components/link-arrow';

/*
 * The drawing-set parts every page is built from: a one-word title, numbered
 * bands, a ruled title block and figures with their real dimensions drawn on.
 * Styles: .wk-* in work.css, .dw-* in home.css, the rest in pages.css.
 */

/** The top of a page: one word in the name's own typeface, and one line. */
export function PageTitle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="grid-12 wk-hero">
      <h1 className="wk-title">{title}</h1>
      <div className="wk-line">{children}</div>
    </header>
  );
}

/** The band that opens a section. */
export function SheetHead({ no, id, title, note, link, as: Heading = 'h2' }: { no: string; id?: string; title: string; note?: string; link?: { label: string; href: string }; as?: 'h2' | 'p' }) {
  return (
    <div className="dw-head meta meta-upper">
      <span>{no}</span>
      <Heading id={id} className="dw-title">{title}</Heading>
      {note && <span className="dw-head-count">{note}</span>}
      {link && <a className="dw-head-scale dw-all" href={link.href}>{link.label} <span aria-hidden="true"><LinkArrow /></span></a>}
    </div>
  );
}

/** The ruled title block. */
export function TitleBlock({ rows, open }: { rows: [string, ReactNode][]; open?: string }) {
  return (
    <dl className="dw-block meta">
      {rows.map(([label, value], index) => <div key={label}><dt>{label}</dt><dd className={index === 0 ? 'dw-block-title' : undefined}>{value}</dd></div>)}
      {open && <div className="dw-block-open"><dt>Open</dt><dd>{open} <span aria-hidden="true"><LinkArrow /></span></dd></div>}
    </dl>
  );
}

/** A figure with dimension lines. Give width and height only when they are the picture's true size. */
export function DrawnFigure({ children, width, height, caption }: { children: ReactNode; width?: number; height?: number; caption: ReactNode }) {
  const drawn = Boolean(width && height);
  return (
    <figure className={`dw-fig ${drawn ? '' : 'dw-fig-plain'}`}>
      {drawn && <span className="dw-dim dw-dim-x meta" aria-hidden="true"><i>{width} px</i></span>}
      <div className="dw-frame">{children}</div>
      {drawn && <span className="dw-dim dw-dim-y meta" aria-hidden="true"><i>{height} px</i></span>}
      <figcaption className="meta dw-figno">{caption}</figcaption>
    </figure>
  );
}

/** A quiet row that points somewhere else. */
export function MoreRow({ label, href, children }: { label: string; href: string; children: ReactNode }) {
  return (
    <a className="dw-more" href={href}>
      <span className="meta dw-more-label">{label}</span>
      <span className="dw-more-line">{children}</span>
      <span className="dw-more-go" aria-hidden="true"><LinkArrow /></span>
    </a>
  );
}

export const pad = (value: number) => String(value).padStart(2, '0');
