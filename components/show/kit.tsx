/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { showSizes } from '@/lib/show-sizes';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { Loose } from '@/components/loose';
import { PauseMotion, Stir } from '@/components/raven/raven-interactive';

/** Pictures of one project, by name. */
export function pictures(slug: string, folder = '') {
  return function Pic({ name, alt, sizes = '100vw', className = '', first = false, still = false }: { name: string; alt: string; sizes?: string; className?: string; first?: boolean; still?: boolean }) {
    const [width, height] = showSizes[slug][name];
    const file = `/projects/${slug}/${folder}${name}`;
    const set = [[960, '-s'], [1600, '-m']].filter(([size]) => width > Number(size) * 1.15).map(([size, end]) => `${file}${end}.webp ${size}w`);
    return (
      <figure className={`${still ? '' : 'rv-pan'} ${className}`} data-stir={still ? undefined : '0'}>
        <img src={`${file}.webp`} srcSet={[...set, `${file}.webp ${width}w`].join(', ')} sizes={sizes} width={width} height={height} alt={alt} loading={first ? undefined : 'lazy'} fetchPriority={first ? 'high' : undefined} decoding="async" />
      </figure>
    );
  };
}
export const half = '(max-width: 700px) 100vw, 50vw';
export const third = '(max-width: 700px) 50vw, 33vw';

export function Say({ children }: { children: ReactNode }) {
  return <div className="grid-12 rv-say"><h2 data-drift="36">{children}</h2></div>;
}
export const Full = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`rv-blocks ${className}`}>{children}</div>;
export const Two = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`rv-blocks rv-two rv-apart ${className}`}>{children}</div>;
export const Three = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`rv-blocks rv-three sh-three ${className}`}>{children}</div>;

/** The page around a case study: the opening, the pictures, the short text at the end and the way to the next one. */
export function ShowPage({ project, next, name, logo, deck, about, facts, children }: { project: Project; next?: Project; name: string; logo: ReactNode; deck: string; about: string[]; facts?: [string, string][]; children: ReactNode }) {
  const rows: [string, string][] = [['Sector', project.category], ['Work', project.role], ['Scope', project.disciplines.join(', ')], ...(facts ?? []), ['Credit', project.credits.join('. ')], ['Status', project.projectStatus]];
  return (
    <main id="main" className={`rv sh ${name}`}>
      <Loose />
      <Stir />
      <header className="grid-12 rv-head">
        <p className="meta rv-head-back"><a href="/work" className="rv-back"><span aria-hidden="true"><LinkArrow /></span>All work</a><PauseMotion /></p>
        <h1>{logo}</h1>
        <p className="rv-deck">{deck}</p>
      </header>
      {children}
      <section className="grid-12 rv-about" aria-labelledby="sh-about">
        <h2 id="sh-about">About the project</h2>
        <div className="rv-about-text">
          {about.map((text) => <p key={text}>{text}</p>)}
          <dl>{rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} />}
    </main>
  );
}
