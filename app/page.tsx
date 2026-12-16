/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import Image from 'next/image';
import { publishedProjects, categoryLabels, displayCategory, type Project } from '@/lib/portfolio';
import { founder, content } from '@/lib/site-content';
import { HeroName } from '@/components/home/hero-name';
import { PartsList, type Part } from '@/components/home/parts-list';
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

// Lead with ROLL and the two strongest client stories, then the rest in published order.
const lead = ['roll', 'schlepp', 'evoque'];
const ordered: Project[] = [
  ...lead.map((slug) => publishedProjects.find((project) => project.slug === slug)).filter((project): project is Project => !!project),
  ...publishedProjects.filter((project) => !lead.includes(project.slug)),
];
const pad = (value: number) => String(value).padStart(2, '0');
const sheets = ordered.slice(0, lead.length);
const parts: Part[] = ordered.slice(lead.length).map((project, index) => ({
  no: pad(lead.length + index + 1),
  slug: project.slug,
  title: project.title,
  discipline: categoryLabels[displayCategory(project)],
  role: project.role,
  with: project.collaboration || 'Independent',
  image: { src: project.cover.src, alt: project.cover.alt },
}));
// Schlepp's billboard is its strongest single frame; the others lead with their cover.
const poster = (project: Project) => (project.slug === 'schlepp' ? project.hero : project.cover);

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

      {/* The name is the brand: quiet until the cursor finds it. */}
      <section className="hx-hero" aria-labelledby="hx-title">
        <div className="grid-12 hx-hero-row">
          <p className="hx-line">I design brands, products and experiences, and help businesses decide what to keep when they change.</p>
          <p className="meta hx-where"><LagosClock /></p>
          <a className="meta hx-count" href="#work">{pad(ordered.length)} projects <span className="hx-down" aria-hidden="true"><LinkArrow /></span></a>
        </div>
        <h1 id="hx-title" className="sr-only">{founder.name}, designer</h1>
        <HeroName name={founder.name} />
      </section>

      {/* Selected work as a drawing set: three sheets, then the parts list. */}
      <section id="work" className="dw" aria-labelledby="dw-title">
        <div className="dw-head meta meta-upper">
          <span>Sheet 02</span>
          <h2 id="dw-title" className="dw-title">Selected work</h2>
          <span className="dw-head-count">Drawings 01–{pad(lead.length)} of {pad(ordered.length)}</span>
          <span className="dw-head-scale">Scale 1:1</span>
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
                      <div className="dw-frame">
                        {project.coverVideo
                          ? <RollFilm src={project.coverVideo} poster={image.src} width={image.width} height={image.height} label={image.alt} eager={index === 0} />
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
        <div className="dw-parts">
          <div className="dw-head meta meta-upper">
            <span>Sheet 03</span>
            <h3 className="dw-title">Parts list</h3>
            <span className="dw-head-count">Items {pad(lead.length + 1)}–{pad(ordered.length)}</span>
            <a className="dw-head-scale dw-all" href="/work">All work <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
          <PartsList parts={parts} />
        </div>
      </section>

    </main>
  );
}
