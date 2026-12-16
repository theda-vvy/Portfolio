/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import Image from 'next/image';
import { publishedProjects, categoryLabels, displayCategory, type Project } from '@/lib/portfolio';
import { founder, content } from '@/lib/site-content';
import { HeroName } from '@/components/home/hero-name';
import { heroStack } from '@/lib/hero-stack';
import { LagosClock } from '@/components/lagos-clock';

export const metadata = {
  alternates: { canonical: founder.siteUrl },
  openGraph: {
    title: `${founder.name} — ${founder.role}`,
    description: content.description,
    url: founder.siteUrl,
    type: 'website' as const,
  },
};

// Lead with the three strongest stories, then the rest in published order.
const lead = ['schlepp', 'evoque', 'punchin'];
const ordered: Project[] = [
  ...lead.map((slug) => publishedProjects.find((project) => project.slug === slug)).filter((project): project is Project => !!project),
  ...publishedProjects.filter((project) => !lead.includes(project.slug)),
];
const pad = (value: number) => String(value).padStart(2, '0');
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

      {/* The name in the centre, held by a fixed frame of small details. */}
      <section className="hx-hero" aria-labelledby="hx-title">
        <h1 id="hx-title" className="sr-only">{founder.name}, designer and creative director</h1>
        <p className="meta meta-upper hx-tl">Designer &amp; creative director</p>
        <p className="meta meta-upper hx-tr"><LagosClock /></p>
        <HeroName name={founder.name} images={heroStack} />
        <p className="hx-line">I design brands, objects and experiences.</p>
        <p className="meta meta-upper hx-bl">Brand · Object · Experience</p>
        <a className="meta meta-upper hx-br" href="#work">{pad(ordered.length)} projects <span aria-hidden="true">↓</span></a>
      </section>

      {/* Each project: a part number, one line of credit, one sentence, one image. */}
      <ol id="work" className="hx-projects" aria-label="Selected work">
        {ordered.map((project, index) => (
          <li key={project.slug} className="hx-project">
            <a href={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}>
              <div className="grid-12 hx-meta meta meta-upper">
                <span className="hx-no">{pad(index + 1)}</span>
                <span className="hx-client">{project.title}</span>
                <span className="hx-kind">{categoryLabels[displayCategory(project)]} · {project.role}</span>
                <span className="hx-with">{project.collaboration || 'Independent'}</span>
              </div>
              <p className="grid-12 hx-sentence"><span>{project.question ?? project.summary}</span></p>
              <figure className="hx-media" data-part={`Fig. ${pad(index + 1)}`}>
                <div className="hx-frame">
                  <Image unoptimized src={poster(project).src} alt={poster(project).alt} width={poster(project).width} height={poster(project).height} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" sizes="100vw" />
                </div>
              </figure>
            </a>
          </li>
        ))}
      </ol>

    </main>
  );
}
