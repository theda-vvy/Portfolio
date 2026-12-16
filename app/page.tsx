/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { LinkArrow } from '@/components/link-arrow';
import homepageFrames from '@/lib/project-assets/homepage-frame.json';
import wattflex from '@/lib/project-assets/wattflex.json';
import evoque from '@/lib/project-assets/evoque-updated.json';
import schleppAssets from '@/lib/project-assets/schlepp-updated.json';
import { findProject, publishedProjects } from '@/lib/portfolio';
import { ProjectCover } from '@/components/project-cover';
import { founder, content } from '@/lib/site-content';
import { HomeShowcase } from '@/components/home-showcase';
import { HomeOffers, type OfferView } from '@/components/home/home-offers';
import { ExplodedView } from '@/components/exploded-view';
import { HomeOpening, openingStrip } from '@/components/home/home-opening';

export const metadata = {
  alternates: { canonical: founder.siteUrl },
  openGraph: {
    title: `${founder.name} — ${founder.role}`,
    description: content.description,
    url: founder.siteUrl,
    type: 'website' as const,
  },
};

const offerImages: Record<string, OfferView['image']> = {
  'brand-development': { ...schleppAssets['19-logo-on-grounds'], alt: 'The Schlepp logo on evergreen, midnight blue and brick.' },
  // Placeholder until a labelled ROLL study is ready.
  'product-launches': { ...wattflex.packaging, alt: 'WATTFLEX packaging.' },
  'creative-direction': { ...evoque['18660'], alt: 'Purple EVOQUE billboard campaign.' },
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
  const schlepp = findProject('schlepp');
  const selected = publishedProjects.filter((project) => !openingStrip.includes(project));
  return (
    <main id="main" className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />

      <HomeOpening variant="a" />

      {/* Selected work: image tops align, each project keeps its own proportions. */}
      <section className="hm-work" aria-labelledby="hm-work-title">
        <div className="hm-index grid-12">
          <h2 id="hm-work-title" className="meta meta-upper hm-label">Selected work</h2>
          <a href="/work" className="text-link hm-index-link">All work <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
        <div className="hm-grid grid-12">
          {selected.map((project, index) => (
            <a key={project.slug} href={`/work/${project.slug}`} className="hm-card" data-slot={index} aria-label={`View ${project.title} case study`}>
              <div className="hm-card-cover" data-motion="wipe"><ProjectCover project={project} natural /></div>
              <div className="hm-card-caption">
                <h3>{project.title}</h3>
                <p className="meta">{project.role}</p>
                <p className="meta">{project.collaboration || 'Independent work'}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="hm-reel grid-12">
          <div className="span-full"><HomeShowcase slides={homepageFrames} /></div>
        </div>
      </section>

      {/* Perspective: the exploded view, legible one layer at a time. */}
      <section className="hm-perspective" aria-labelledby="hm-perspective-title">
        <div className="grid-12 hm-perspective-head">
          <h2 className="meta meta-upper span-full hm-label">Perspective</h2>
          <p id="hm-perspective-title" className="hm-perspective-title">Good design begins with understanding.</p>
          <div className="hm-perspective-copy">
            <p>I studied marine and offshore engineering. It taught me to take things apart, ask how they work and how they could work better. Design gave me another way to ask the same questions.</p>
            <a className="text-link" href="/about">More about my practice <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
        </div>
        {schlepp?.breakdown && <div className="grid-12"><div className="span-full"><ExplodedView layers={schlepp.breakdown} caption="Schlepp identity, taken apart." /></div></div>}
      </section>

      {/* Offers, written as situations a founder recognises. */}
      <section className="hm-help grid-12" aria-labelledby="hm-help-title">
        <div className="hm-section-head span-full">
          <p className="meta meta-upper hm-label">How I can help</p>
          <h2 id="hm-help-title">What are you working on?</h2>
        </div>
        <div className="span-full"><HomeOffers offers={offers} /></div>
      </section>
    </main>
  );
}
