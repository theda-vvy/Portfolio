/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import Image from 'next/image';
import { publishedProjects, categoryLabels, displayCategory, type Project } from '@/lib/portfolio';
import { founder, content } from '@/lib/site-content';
import { HeroName } from '@/components/home/hero-name';
import { LinkArrow } from '@/components/link-arrow';
import { LagosClock } from '@/components/lagos-clock';
import { RollFilm } from '@/components/roll/roll-interactive';

export const metadata = {
  alternates: { canonical: founder.siteUrl },
  openGraph: {
    title: `${founder.name} — ${founder.role}`,
    description: content.description,
    url: founder.siteUrl,
    type: 'website' as const,
  },
};

// Tiva leads, then four more. Everything else lives on /work.
const featured = ['tiva', 'aplomb', 'roll', 'schlepp', 'umoja'];
const sheets: Project[] = featured
  .map((slug) => publishedProjects.find((project) => project.slug === slug))
  .filter((project): project is Project => !!project);
const pad = (value: number) => String(value).padStart(2, '0');

// Landscape frames that show each piece whole, so nothing is cropped on the sheet.
type Poster = { src: string; width: number; height: number; alt: string; video?: string };
const posters: Record<string, Poster> = {
  tiva: { src: '/projects/tiva/home.webp', video: '/projects/tiva/home.mp4', width: 1600, height: 900, alt: 'Four translucent Tiva cards on pale blue shift slowly as light passes through them.' },
  aplomb: { src: '/projects/aplomb/motion/aplomb400-podcycle-f0001-shell.jpg', video: '/projects/aplomb/motion/aplomb400-podcycle.mp4', width: 1280, height: 720, alt: 'The APLOMB 400 hovering, lowering its cargo pod on two lines and taking it back.' },
  roll: { src: '/projects/roll/v3/ae-g1-poster.jpg', video: '/projects/roll/v3/ae-g1.mp4', width: 1600, height: 900, alt: 'ROLL drawn as a line, built from its parts and finished, in one film.' },
  schlepp: { src: '/projects/schlepp/updated/application-2.webp', width: 2560, height: 1440, alt: 'Schlepp billboard with a brick-red message panel and a warm architectural photograph.' },
  umoja: { src: '/projects/umoja/poster-series.webp', width: 2000, height: 1100, alt: 'Three Umoja posters on a ribbed wall: two on the care standard and one on everyday delivery.' },
};
const poster = (project: Project): Poster => posters[project.slug] ?? project.cover;

export default function Home() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: founder.name,
    url: founder.siteUrl,
    email: founder.email,
    jobTitle: founder.role,
    address: { '@type': 'PostalAddress', addressLocality: founder.city, addressCountry: 'NG' },
    knowsAbout: content.capabilities.map((item) => item.title),
  };
  return (
    <main id="main" className="hx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />

      {/* The name is the brand. It comes apart into dots, and the dots draw the work. */}
      <section className="hx-hero" aria-labelledby="hx-title">
        <div className="grid-12 hx-hero-row">
          <p className="hx-line">I design brands, products and experiences, and help businesses decide what to keep when they change.</p>
          <p className="meta hx-where"><LagosClock /></p>
          <a className="meta hx-count" href="#work">{pad(sheets.length)} projects <span className="hx-down" aria-hidden="true"><LinkArrow /></span></a>
        </div>
        <h1 id="hx-title" className="sr-only">{founder.name}, designer</h1>
        <HeroName name={founder.name} projects={sheets.map(({ slug, title }) => ({ slug, title }))} />
      </section>

      {/* Selected work as a drawing set: one sheet per project. */}
      <section id="work" className="dw" aria-labelledby="dw-title">
        <div className="dw-head meta meta-upper">
          <span>Sheet 02</span>
          <h2 id="dw-title" className="dw-title">Selected work</h2>
          <span className="dw-head-count">Drawings 01–{pad(sheets.length)}</span>
          <a className="dw-head-scale dw-all" href="/work">All work <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
        <ol className="dw-sheets">
          {sheets.map((project, index) => {
            const image = poster(project);
            return (
              <li key={project.slug} className="dw-sheet">
                <a href={`/work/${project.slug}`} className="dw-link" aria-label={`View ${project.title} case study`}>
                  <dl className="dw-block meta">
                    <div><dt>No.</dt><dd>{pad(index + 1)}</dd></div>
                    <div><dt>Project</dt><dd className="dw-block-title">{project.title}</dd></div>
                    <div><dt>Discipline</dt><dd>{categoryLabels[displayCategory(project)]}</dd></div>
                    <div><dt>Role</dt><dd>{project.role}</dd></div>
                    <div><dt>With</dt><dd>{project.collaboration || 'Independent'}</dd></div>
                    <div className="dw-block-open"><dt>Open</dt><dd>Case study <span aria-hidden="true"><LinkArrow /></span></dd></div>
                  </dl>
                  <div className="dw-body">
                    <p className="dw-sentence">{project.question ?? project.summary}</p>
                    <figure className="dw-fig">
                      <span className="dw-dim dw-dim-x meta" aria-hidden="true"><i>{image.width} px</i></span>
                      <div className={`dw-frame dw-frame-${project.slug}`} data-carry>
                        {image.video
                          ? <RollFilm src={image.video} poster={image.src} width={image.width} height={image.height} label={image.alt} eager={index === 0} />
                          : <Image unoptimized src={image.src} alt={image.alt} width={image.width} height={image.height} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" sizes="(max-width: 900px) 100vw, 75vw" />}
                      </div>
                      <span className="dw-dim dw-dim-y meta" aria-hidden="true"><i>{image.height} px</i></span>
                      <figcaption className="meta dw-figno">Fig. {pad(index + 1)}</figcaption>
                    </figure>
                  </div>
                </a>
              </li>
            );
          })}
        </ol>
        <a className="dw-more" href="/work">
          <span className="meta dw-more-label">More work</span>
          <span className="dw-more-line">{publishedProjects.length - sheets.length} more projects, including EVOQUE and earlier identities, are on the work page.</span>
          <span className="dw-more-go" aria-hidden="true"><LinkArrow /></span>
        </a>
      </section>

      {/* Three ways to work together, written as the situations founders arrive with. */}
      <section className="ww" aria-labelledby="ww-title">
        <div className="dw-head meta meta-upper">
          <span>Sheet 03</span>
          <h2 id="ww-title" className="dw-title">Ways to work together</h2>
          <span className="dw-head-count">Situations 01–{pad(content.offers.length)}</span>
          <a className="dw-head-scale dw-all" href="/about#approach">How I work <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
        <div className="ww-intro grid-12">
          <p className="ww-lead">Where you might be starting from.</p>
          <p className="ww-note">{content.capabilityNote}</p>
        </div>
        <ol className="ww-list">
          {content.offers.map((offer, index) => (
            <li key={offer.id} id={offer.id} className="ww-item">
              <p className="meta meta-upper ww-service"><span>{pad(index + 1)}</span>{offer.title}</p>
              <h3 className="ww-situation">“{offer.situation}”</h3>
              <p className="ww-body">{offer.body}</p>
              <a className="text-link ww-link" href={offer.example.href}>{offer.example.label} <span aria-hidden="true"><LinkArrow /></span></a>
            </li>
          ))}
        </ol>
      </section>

    </main>
  );
}
