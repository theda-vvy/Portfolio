/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
/* oxlint-disable next/no-img-element -- Small pre-sized static assets inside the statement and exploded view. */
import type { CSSProperties } from 'react';
import { LinkArrow } from '@/components/link-arrow';
import homepageFrames from '@/lib/project-assets/homepage-frame.json';
import schlepp from '@/lib/project-assets/schlepp-updated.json';
import wattflex from '@/lib/project-assets/wattflex.json';
import evoque from '@/lib/project-assets/evoque-updated.json';
import afriforge from '@/lib/project-assets/afriforge-updated.json';
import { featuredProjects, displayCategory, categoryLabels, isPreviewBuild } from '@/lib/portfolio';
import { ProjectCover } from '@/components/project-cover';
import { founder, content } from '@/lib/site-content';
import { HomeShowcase } from '@/components/home-showcase';
import { HomeOffers, type OfferView } from '@/components/home/home-offers';

export const metadata = {
  alternates: { canonical: founder.siteUrl },
  openGraph: {
    title: `${founder.name} — ${founder.role}`,
    description: content.description,
    url: founder.siteUrl,
    type: 'website' as const,
  },
};

const delay = (i: number) => ({ '--i': i }) as CSSProperties;
const small = (src: string) => src.replace('.webp', '-960.webp');

// Placeholder imagery from published projects; swapped in the Stage 3 revisit.
const inline = {
  see: { src: small(schlepp.header.src), alt: 'Schlepp billboard.' },
  hold: { src: small(wattflex.hero.src), alt: 'A WATTFLEX blender on a kitchen counter.' },
};

// The exploded view: one finished identity, shown as its parts.
const layers = [
  { label: 'Application', src: schlepp.header, alt: 'Schlepp billboard reading Focus on Life above a lit rooftop pool.' },
  { label: 'Colour', src: schlepp['23-colour-palette'], alt: 'The Schlepp colour palette.' },
  { label: 'Lockups', src: schlepp['19-logo-on-grounds'], alt: 'The Schlepp logo on coloured grounds.' },
  { label: 'Mark', src: schlepp['17-logo-lockups'], alt: 'The Schlepp roof mark and wordmark lockups.' },
];

const offerImages: Record<string, OfferView['image']> = {
  'brand-development': { ...afriforge['18638'], alt: 'Afriforge campaign: Shape Tomorrow beside textured building blocks.' },
  'product-storytelling': { ...wattflex.cover, alt: 'WATTFLEX campaign artwork.' },
  'creative-partnership': { ...evoque['18660'], alt: 'Purple EVOQUE billboard campaign.' },
};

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
  const offers: OfferView[] = content.offers.map((offer) => ({ ...offer, image: offerImages[offer.id] }));
  return (
    <main id="main" className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />

      {/* 2.1 Opening. Motion idea: from idea to thing. */}
      <section className="hm-opening grid-12" aria-labelledby="hm-title">
        <p className="meta meta-upper span-full hm-kicker">Brand · Object · Experience</p>
        <h1 id="hm-title" className="hm-statement span-1-9" data-motion="opening">
          <span className="hm-word" style={delay(0)}>From what a business </span>
          <span className="hm-word" style={delay(1)}>stands for </span>
          <span className="hm-word" style={delay(2)}>to what people </span>
          <span className="hm-nowrap"><span className="hm-word" style={delay(3)}>see</span><span className="hm-inline hm-inline-see" aria-hidden="true"><img src={inline.see.src} alt="" /></span><span className="hm-word" style={delay(3)}>, </span></span>
          <span className="hm-nowrap"><span className="hm-word" style={delay(4)}>hold</span><span className="hm-inline hm-inline-hold" aria-hidden="true"><img src={inline.hold.src} alt="" /></span></span>
          <span className="hm-word" style={delay(5)}> and <em>experience.</em></span>
        </h1>
        <div className="hm-opening-foot span-full">
          <p className="hm-lede">I work across brand strategy, identity, product visualisation and digital design to help businesses bring their ideas into the world.</p>
          <p className="meta">Based in Lagos. Working worldwide.</p>
          <div className="hm-actions">
            <a className="text-link" href="#work">Selected work <span aria-hidden="true"><LinkArrow /></span></a>
            <a className="pill-link" href="/contact">Start a project <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
        </div>
        <div className="hm-filmstrip span-full">
          <HomeShowcase slides={homepageFrames} startDelay={1800} />
        </div>
      </section>

      {/* 2.2 Selected work. Motion idea: one continuous line. */}
      <section id="work" className="hm-work" aria-labelledby="hm-work-title">
        <div className="hm-section-head grid-12">
          <h2 id="hm-work-title" className="span-1-9">Selected work</h2>
          <p className="meta meta-upper hm-section-meta">Brand, object and experience</p>
        </div>
        <div className="hm-work-grid">
          <span className="hm-spine" aria-hidden="true" />
          {featuredProjects.map((project, index) => {
            const category = displayCategory(project);
            const placeholder = isPreviewBuild && !!project.placeholder;
            return (
              <a key={project.slug} href={`/work/${project.slug}`} className={`hm-card hm-card-${index % 2 ? 'right' : 'left'}`} aria-label={`View ${project.title} case study`}>
                <span className="hm-card-branch" data-motion="hairline" aria-hidden="true" />
                <div className="hm-card-cover" data-motion="wipe"><ProjectCover project={project} /></div>
                <div className="hm-card-caption">
                  <h3>{project.title}</h3>
                  <p className="hm-card-summary">{project.summary}</p>
                  <p className="meta meta-upper hm-card-meta">
                    <span className="hm-card-label">{categoryLabels[category]}{project.year ? ` · ${project.year}` : ''}</span>
                    <span className="hm-card-label-hover">View case study</span>
                  </p>
                  {(project.concept || placeholder) && (
                    <p className="card-tags">
                      {project.concept && <span className="tag">Concept</span>}
                      {placeholder && <span className="tag tag-placeholder">Placeholder</span>}
                    </p>
                  )}
                </div>
              </a>
            );
          })}
        </div>
        <div className="hm-work-action grid-12"><a href="/work" className="text-link span-full">See all work <span aria-hidden="true"><LinkArrow /></span></a></div>
      </section>

      {/* 2.3 Perspective. Motion idea: the exploded view. */}
      <section className="hm-perspective grid-12" aria-labelledby="hm-perspective-title">
        <div className="hm-perspective-copy" data-motion="rise">
          <p className="meta meta-upper" style={delay(0)}>Perspective</p>
          <h2 id="hm-perspective-title" style={delay(1)}>Good design begins with <em>understanding.</em></h2>
          <p style={delay(2)}>I studied marine and offshore engineering. It taught me to take things apart, ask how they work and how they could work better. Design gave me another way to ask the same questions.</p>
          <p style={delay(3)}>Today I work with businesses to understand what makes them valuable, then turn that into identities, objects and experiences people recognise, use and remember.</p>
          <a className="text-link" href="/about" style={delay(4)}>More about my practice <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
        <figure className="hm-exploded" aria-label="Schlepp identity shown as its parts: mark, lockups, colour and application.">
          <div className="hm-exploded-stage">
            {layers.map((layer, index) => (
              <div key={layer.label} className="hm-layer" style={{ '--layer': layers.length - 1 - index } as CSSProperties}>
                <img src={small(layer.src.src)} alt={layer.alt} width={layer.src.width} height={layer.src.height} loading="lazy" decoding="async" />
                <span className="meta meta-upper hm-layer-label"><span className="hm-leader" aria-hidden="true" />0{layers.length - index} {layer.label}</span>
              </div>
            ))}
          </div>
          <figcaption className="meta">Schlepp identity, taken apart.</figcaption>
        </figure>
      </section>

      {/* 2.4 How I can help. Motion idea: opening a drawer. */}
      <section className="hm-help grid-12" aria-labelledby="hm-help-title">
        <div className="hm-section-head span-full">
          <p className="meta meta-upper">How I can help</p>
          <h2 id="hm-help-title">Three ways to <em>work together.</em></h2>
        </div>
        <div className="span-full"><HomeOffers offers={offers} /></div>
      </section>
    </main>
  );
}
