/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import Image from 'next/image';
import { LinkArrow } from '@/components/link-arrow';
import { DrawnFigure, MoreRow, PageTitle, SheetHead, TitleBlock, pad } from '@/components/sheet';
import { content, founder } from '@/lib/site-content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('About', '/about');

export default function About() {
  const { portrait } = founder;
  return (
    <main id="main" className="pg">
      <PageTitle title="About"><p>{content.positioning}</p></PageTitle>

      <section className="dw" aria-labelledby="ab-who">
        <SheetHead no="Sheet 02" id="ab-who" title="Who I am" note="Clearer thinking. A clearer expression." />
        <div className="pg-row">
          <TitleBlock rows={[['Name', founder.name], ['Based in', `${founder.city}, ${founder.country}`], ['Practice', content.capabilities.map(({ title }) => title).join(', ')]]} />
          <div className="pg-main">
            <p className="pg-lead">I ask questions early, so there is less guessing later.</p>
            <div className="ab-bio">
              <DrawnFigure width={portrait.width} height={portrait.height} caption={`Fig. 01 · ${founder.city}`}>
                <Image unoptimized src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} decoding="async" />
              </DrawnFigure>
              <div className="pg-copy">
                <p className="pg-first">{content.about.introduction}</p>
                {content.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <p>{content.about.personal}</p>
                <a className="text-link" href="/contact">Start a conversation <span aria-hidden="true"><LinkArrow /></span></a>
                <figure className="ab-second">
                  <Image unoptimized src="/images/about/terrace.webp" alt="Black and white: Oluwaseyi standing on a terrace among plants, looking to the side." width={900} height={1600} loading="lazy" decoding="async" />
                  <figcaption className="meta">Fig. 02 · Away from the screen</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dw" aria-labelledby="ab-what">
        <SheetHead no="Sheet 03" id="ab-what" title="Across the practice" note={`Disciplines 01–${pad(content.capabilities.length)}`} link={{ label: 'See the work', href: '/work' }} />
        <div className="ww-intro grid-12">
          <p className="ww-lead">What I can help shape.</p>
          <p className="ww-note">{content.capabilityNote}</p>
        </div>
        <ol className="ww-list">
          {content.capabilities.map(({ title, body }, index) => (
            <li key={title} className="ww-item">
              <p className="meta meta-upper ww-service"><span>{pad(index + 1)}</span></p>
              <h3 className="ww-situation">{title}</h3>
              <p className="ww-body">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="approach" className="dw" aria-labelledby="ab-how">
        <SheetHead no="Sheet 04" id="ab-how" title="How I work" note={`Steps 01–${pad(content.approach.length)}`} />
        <p className="pg-lead pg-lead-open">A question. Then a direction.</p>
        <ol className="pg-rows">
          {content.approach.map(({ title, body }, index) => (
            <li key={title}><span className="meta">{pad(index + 1)}</span><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
      </section>

      <section className="dw" aria-labelledby="ab-with">
        <SheetHead no="Sheet 05" id="ab-with" title="Working together" />
        <div className="pg-row">
          <p className="pg-lead pg-side">Serious about the work. Easy to work with.</p>
          <ul className="pg-main pg-lines">{content.relationship.map((line) => <li key={line}>{line}</li>)}</ul>
        </div>
        <MoreRow label="CV" href="/hire">Where I’ve worked and what I’ve done.</MoreRow>
      </section>
    </main>
  );
}
