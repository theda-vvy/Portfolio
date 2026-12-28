/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { schleppSizes } from '@/lib/schlepp-sizes';
import schleppAssets from '@/lib/project-assets/schlepp-updated.json';
import schleppProcess from '@/lib/project-assets/schlepp-process.json';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { SchleppArms, SchleppConstruction, SchleppDrift, SchleppFamily, SchleppGallery, SchleppGuideRail, SchleppHeroImage, SchleppHeroLockup, SchleppMarkStates, SchleppReveal, type Arm, type GalleryImage } from '@/components/schlepp/schlepp-interactive';

const base = '/projects/schlepp/guide/';

/** The manual's own colours. */
const c = {
  evergreen: '#013E28', evergreen200: '#B4E4CB',
  midnight: '#111E57', midnight200: '#C6D6FF',
  brick: '#5B0808', brick200: '#FFC7C0',
  clay: '#D68C11', clay700: '#805100',
  orange: '#F5411B', lime: '#C7EA46',
  limestone: '#EFE4D2', cream: '#FFFAF3', ink: '#1D1F24',
};

function source(name: string) {
  const [width, height, small] = schleppSizes[name] ?? [1600, 1000, 0];
  const src = `${base}${name}.webp`;
  return { src, srcSet: small ? `${base}${name}-s.webp ${small}w, ${src} ${width}w` : undefined, width, height };
}

function Pic({ name, alt, sizes = '100vw', className }: { name: string; alt: string; sizes?: string; className?: string }) {
  const item = source(name);
  return <img className={className} src={item.src} srcSet={item.srcSet} sizes={item.srcSet ? sizes : undefined} alt={alt} width={item.width} height={item.height} loading="lazy" decoding="async" />;
}

function Chapter({ id, title, intro, tone = 'cream', label, children }: { id: string; title: string; intro?: ReactNode; tone?: 'cream' | 'evergreen' | 'limestone' | 'midnight'; label?: string; children: ReactNode }) {
  return (
    <section className={`sc-chapter sc-${tone}`} aria-labelledby={id}>
      <SchleppReveal className="grid-12 sc-head">
        {label && <p className="sc-label meta">{label}</p>}
        <h2 id={id} className="sc-h2">{title}</h2>
        {intro && <p className="sc-intro">{intro}</p>}
      </SchleppReveal>
      {children}
    </section>
  );
}

/** Resolves [file, alt, caption] triples into gallery images. */
function shots(...items: [string, string, string][]): GalleryImage[] {
  return items.map(([name, alt, caption]) => ({ ...source(name), alt, caption }));
}

function Decision({ children }: { children: ReactNode }) {
  return <SchleppReveal as="p" className="grid-12 sc-decision"><span>{children}</span></SchleppReveal>;
}

const arms: Arm[] = [
  { id: 'schlepp', name: 'Schlepp', role: 'The main brand. Homes people own for life.', line: 'Focus on Life', horizon: 'A lifetime', ground: c.evergreen, groundName: 'Evergreen 900', text: c.cream, muted: c.evergreen200, alt: c.clay, altName: 'Clay 400', lockup: { name: 'schlepp', mark: c.cream, word: c.cream } },
  { id: 'nook', name: 'The Nook', role: 'Hospitality. The only brand on a light background.', line: 'Focus on why you are here', horizon: 'Days', ground: c.limestone, groundName: 'Limestone 300', text: c.ink, muted: '#6b6255', alt: c.clay700, altName: 'Clay 700', lockup: { name: 'nook', mark: c.orange, word: c.ink } },
  { id: 'loadways', name: 'Loadways', role: 'Building management.', line: 'Focus on what’s yours', horizon: 'Years', ground: c.midnight, groundName: 'Midnight 900', text: c.cream, muted: c.midnight200, alt: c.lime, altName: 'Lime 200', lockup: { name: 'loadways', mark: c.cream, word: c.cream } },
  { id: 'dwelling', name: 'Dwelling', role: 'Coming later. It has its colour and shades. The logo comes once there’s a product.', line: 'Focus on living', horizon: 'Every day', ground: c.brick, groundName: 'Brick 900', text: c.cream, muted: c.brick200, alt: c.lime, altName: 'Lime 200' },
];

const palette: { name: string; hex: string; role: string; light?: boolean; ink?: boolean; share: number }[] = [
  { name: 'Evergreen', hex: '#013E28', role: 'Schlepp', share: 34 },
  { name: 'Cream', hex: '#FFFAF3', role: 'Pages', light: true, share: 24 },
  { name: 'Ink', hex: '#1D1F24', role: 'Text', share: 16 },
  { name: 'Clay', hex: '#D68C11', role: 'Warmth', ink: true, share: 12 },
  { name: 'Orange', hex: '#F5411B', role: 'Buttons', ink: true, share: 10 },
];

const ramp: Record<string, string[]> = {
  Evergreen: ['#EAFBF1', '#D7F2E3', '#B4E4CB', '#8ED1AF', '#68BB93', '#45A279', '#2A8962', '#126D4B', '#005236', '#013E28'],
  Midnight: ['#F2F6FF', '#E2EAFF', '#C6D6FF', '#A5BEFF', '#82A2FF', '#6486F0', '#4F6DD3', '#3A54AE', '#283C87', '#111E57'],
  Brick: ['#FFF2F1', '#FFE3DF', '#FFC7C0', '#FFA498', '#FD786B', '#E6584D', '#C83F37', '#A42823', '#7E1513', '#5B0808'],
  Orange: ['#FFF3F0', '#FFE3DD', '#FFC8BB', '#FFA591', '#FF785C', '#F5411B', '#D42C00', '#A92100', '#7F1600', '#580C00'],
};
const steps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];

const sheets: [string, string][] = [
  ['sheet-32', 'Two typefaces'],
  ['sheet-17', 'The lockups'],
  ['sheet-18', 'Every approved combination'],
  ['sheet-28', 'Contrast, scored'],
  ['sheet-35', 'Colour by role'],
  ['sheet-37', 'Layout'],
  ['sheet-38', 'Buttons'],
  ['sheet-40', 'The pattern'],
  ['sheet-41', 'Stickers and badges'],
];

const objects = shots(
  ['pin-orange', 'The mark as a cream pin on orange fabric.', 'Pin'],
  ['cap', 'An Evergreen cap with the mark.', 'Cap'],
  ['keyring', 'Enamel keyrings reading Focus on Life and Live Well.', 'Keyrings'],
  ['pin-lapel', 'The mark as a gold pin on a green lapel.', 'Lapel pin'],
  ['sweatshirt', 'A sweatshirt printed with Focus on Life on the back.', 'Sweatshirt'],
  ['tote-charm', 'A green tote with a mountain-shaped charm.', 'Charm'],
  ['roundel', 'A black enamel roundel pin reading Schlepp around the mark.', 'Roundel'],
  ['tee', 'A cream tee with a small Schlepp script patch.', 'Tee'],
  ['pin-box', 'The mark as a pin in a blue box.', 'Boxed pin'],
);

function Ramp({ name }: { name: string }) {
  return (
    <SchleppReveal className="sc-ramp">
      <p className="meta">{name}</p>
      <ol aria-label={`${name} ramp, 50 to 900`}>
        {ramp[name].map((hex, index) => <li key={hex} style={{ '--c': hex, '--i': index } as CSSProperties} className={index >= 5 ? 'is-dark' : undefined}><span>{steps[index]}</span><span className="sc-hex">{hex}</span></li>)}
      </ol>
    </SchleppReveal>
  );
}

/** The family, at one height: Schlepp's mountain, then the two extensions it grew. */
const family: { name: string; role: string; ground: string; mark: string; text: string; kind: 'schlepp' | 'nook' | 'loadways' }[] = [
  { name: 'Schlepp', role: 'Property', ground: c.evergreen, mark: c.cream, text: c.cream, kind: 'schlepp' },
  { name: 'The Nook', role: 'Hospitality', ground: c.limestone, mark: c.orange, text: c.ink, kind: 'nook' },
  { name: 'Loadways', role: 'Building management', ground: c.midnight, mark: c.orange, text: c.cream, kind: 'loadways' },
];

export function SchleppCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="sc">
      <div className="sc-progress" aria-hidden="true" />

      <section className="sc-hero" aria-labelledby="sc-title">
        <div className="grid-12 sc-hero-top">
          <p className="meta sc-hero-label"><a href="/work" className="sc-back"><span aria-hidden="true" className="sc-back-arrow"><LinkArrow /></span>All work</a></p>
          <h1 id="sc-title" className="sc-title"><SchleppHeroLockup /></h1>
          <div className="sc-hero-copy">
            <p className="sc-deck"><strong>Focus on Life.</strong> A property company that grew into hospitality and building management. I gave it one identity that covers all three.</p>
            <dl className="sc-block meta">
              <div><dt>Work</dt><dd>Visual identity and guidelines</dd></div>
              <div><dt>Verbal identity</dt><dd>Boxless Studio</dd></div>
              <div><dt>Status</dt><dd>Commissioned rebrand</dd></div>
            </dl>
          </div>
        </div>
        <SchleppHeroImage>
          <img src={schleppAssets.header.src} alt="Wide Schlepp site hoarding reading Life Looks Better Here beside a warmly lit pool." width={schleppAssets.header.width} height={schleppAssets.header.height} loading="eager" fetchPriority="high" decoding="async" />
        </SchleppHeroImage>
      </section>

      <section className="sc-chapter sc-evergreen sc-story" aria-labelledby="sc-story">
        <div className="grid-12">
          <SchleppReveal className="sc-statement-wrap"><h2 id="sc-story" className="sc-statement"><span>Focus</span> <span>on</span> <span>Life.</span></h2></SchleppReveal>
          <SchleppReveal className="sc-story-copy">
            <p>Schlepp builds homes across Lagos. Its customers were changing, and the client wanted the brand to look more premium.</p>
            <p>Boxless Studio wrote the brand’s words around one line: Focus on Life. Schlepp handles the hard parts of owning property, so people can get on with their lives. I designed the visual identity and the guidelines.</p>
            <p className="meta">Verbal identity by Boxless Studio</p>
          </SchleppReveal>
        </div>
      </section>

      <Chapter id="sc-mark" title="From a roof to a mountain." intro="The old logo had a small roof above the letters. It was the part customers already knew, so I kept it and made it the symbol.">
        <SchleppReveal className="grid-12 sc-evolve">
          <figure><img src={schleppProcess['previous-logo'].src} alt="Previous Schlepp identity: a bold lowercase wordmark with a black and orange roof accent." width={schleppProcess['previous-logo'].width} height={schleppProcess['previous-logo'].height} loading="lazy" decoding="async" /><figcaption className="meta">Before: the roof sat on the name</figcaption></figure>
          <span className="sc-evolve-arrow" aria-hidden="true"><LinkArrow /></span>
          <figure><img src={schleppProcess['roof-exploration'].src} alt="Proposal exploration showing the roof accent developed into a standalone two-part symbol with bevelled edges." width={schleppProcess['roof-exploration'].width} height={schleppProcess['roof-exploration'].height} loading="lazy" decoding="async" /><figcaption className="meta">Proposal: the roof becomes the symbol</figcaption></figure>
        </SchleppReveal>
        <div className="grid-12 sc-mark"><SchleppConstruction /></div>
        <SchleppReveal className="grid-12 sc-meaning">
          <div><p className="meta">The shape</p><p className="sc-meaning-big">A mountain.</p><p>It feels solid and lasting, which is how people want a building to feel.</p></div>
          <div><p className="meta">The cut</p><p className="sc-meaning-big">A path through it.</p><p>The gap stands for what a developer does: opening up land so people can live on it.</p></div>
        </SchleppReveal>
      </Chapter>

      <Chapter id="sc-colour" title="Colour." intro="Schlepp is green. Cream is for pages, Ink for text, and Clay adds warmth. Orange is only used for things you can click or act on. Each colour has ten shades, and every pair was checked so text stays easy to read.">
        <SchleppReveal className="grid-12 sc-palette-wrap">
          <ul className="sc-bar">
            {palette.map((colour, index) => (
              <li key={colour.name} style={{ '--c': colour.hex, '--share': colour.share, '--i': index } as CSSProperties} className={colour.light ? 'is-light' : colour.ink ? 'is-ink' : undefined}>
                <span className="sc-bar-name">{colour.name}</span>
                <span className="sc-bar-hex meta">{colour.role}<br />{colour.hex}</span>
              </li>
            ))}
          </ul>
        </SchleppReveal>
        <div className="grid-12 sc-ramps"><Ramp name="Evergreen" /><Ramp name="Orange" /></div>
      </Chapter>

      <section className="sc-guide sc-cream" aria-labelledby="sc-guide">
        <SchleppGuideRail count={sheets.length}>
          <header className="grid-12 sc-head sc-rail-head">
            <h2 id="sc-guide" className="sc-h2">A 94-page guide.</h2>
            <p className="sc-intro">Beyond the logo and colours, it covers type, layout, buttons and badges, so the website and the signs follow the same rules.</p>
          </header>
          <ol className="sc-rail-track">
            {sheets.map(([name, title], index) => (
              <li key={name}><Pic name={name} alt={`Guideline page: ${title}.`} sizes="(max-width: 700px) 85vw, 46vw" /><span className="meta">{String(index + 1).padStart(2, '0')} · {title}</span></li>
            ))}
          </ol>
        </SchleppGuideRail>
      </section>

      <Chapter id="sc-world" title="In use." intro="Campaigns, print and merchandise. Click any image to see it bigger. These are design mockups, not photos of a live rollout.">
        <SchleppGallery label="Schlepp in the world" rows={[
          { caption: 'Development marketing', items: shots(['development', 'A Midnight banner over a lit rooftop pool, reading Focus on Life.', 'Development marketing']) },
          { caption: 'Posters', items: shots(['built-around-life', 'A Midnight poster reading Built around life. Everything else follows.', 'Built around life'], ['press-poster', 'An Evergreen poster reading Designed with everyday living in mind.', 'Designed with everyday living in mind'], ['suite-cream', 'A cream panel reading For the way you live.', 'For the way you live']) },
          { caption: 'Wide format', items: shots(['wide-format', 'A brick-red wide-format panel reading Thoughtfully designed spaces and property experiences, beside a bedroom.', 'Wide format']) },
          { caption: 'Letterhead and business cards', items: shots(['letterhead', 'A Schlepp letterhead in a dark presentation box.', 'Letterhead'], ['business-cards', 'A stack of Evergreen business cards on a dark surface.', 'Business cards']) },
          { caption: 'PropertyCard, sleeve and seal', items: shots(['property-card', 'A brick-red PropertyCard for a resident.', 'PropertyCard'], ['property-card-sleeve', 'The cream PropertyCard sleeve reading Your Property Card.', 'PropertyCard sleeve'], ['seal', 'A red wax seal pressed with the Schlepp roundel on an envelope.', 'Wax seal']) },
          { caption: 'Billboard and signage', items: shots(['environmental', 'A brick-red billboard by a street reading A place that feels ready for your next chapter.', 'Billboard'], ['signage', 'An Evergreen Schlepp sign on a black pole.', 'Signage']) },
        ]} />
        <SchleppReveal className="sc-objects">
          <p className="grid-12 sc-objects-head"><span className="sc-h3">Merchandise.</span><span className="meta">The mark is simple enough to work as a pin, a stitch or a tiny print.</span></p>
          <SchleppDrift items={objects} />
        </SchleppReveal>
      </Chapter>

      <Chapter id="sc-family" title="The other brands." label="Part of Schlepp" intro="Schlepp also runs The Nook, a hospitality brand, and Loadways, which manages buildings. Their logos needed to look like they come from the same company.">
        <SchleppReveal className="grid-12 sc-family-copy">
          <p>The first versions of both logos were drawn with thin lines. Next to Schlepp’s solid mountain, they looked like they belonged to another company. I redrew them as solid shapes, as heavy as the mountain, so all three look like one family.</p>
        </SchleppReveal>
        <div className="grid-12"><SchleppFamily items={family} /></div>
        <div className="grid-12 sc-family-arms"><SchleppArms arms={arms} /></div>
        <Decision>You tell the brands apart by their background colour. Orange means the same thing on all of them: this is something you can act on.</Decision>
      </Chapter>

      <Chapter id="sc-nook" title="The Nook." label="Hospitality" intro="The logo is a circle with an arch inside. The arch is a doorway, and it also looks like a person standing in it. Its background is Limestone, the only light one in the family. It’s also the only brand that uses Orange on large areas, not just on buttons.">
        <SchleppReveal as="p" className="grid-12 sc-arm-line"><span className="meta">Tagline</span><span>Focus on why you are here.</span></SchleppReveal>
        <div className="grid-12">
          <SchleppMarkStates name="nook" steps={[
            { label: 'A shape', ground: c.limestone, ink: '#b9ab94', body: 'First, the bare shape.' },
            { label: 'One colour', ground: c.cream, ink: c.ink, body: 'It has to work in a single colour.' },
            { label: 'Its colour', ground: c.limestone, ink: c.orange, body: 'Then in Orange, the Nook’s colour.' },
          ]} />
        </div>
        <SchleppGallery label="The Nook" rows={[
          { caption: 'On every ground', items: shots(['sheet-49', 'Guideline page: The Nook lockup on Limestone, Cream, Evergreen and Orange.', 'The Nook on every ground']) },
          { caption: 'Key card and sleeve', items: shots(['nook-keycard', 'Two hands holding an orange Nook key card in its sleeve, in a hotel room.', 'Key card and sleeve']) },
          { caption: 'Poster, room card and sticker', items: shots(['nook-poster', 'A Nook poster reading Room for one more in orange.', 'Room for one more'], ['nook-room', 'A guest room with a small Nook card on the bed.', 'Room card'], ['nook-sticker', 'An orange Nook sticker reading quietly yours on a kitchen cabinet.', 'Sticker']) },
          { caption: 'Badges and door hangers', items: shots(['nook-badges', 'Six Nook die-cut badges: The Nook, quietly yours, stay a while, focus on why you are here, welcome to the Nook.', 'Badges'], ['nook-hangers', 'Two Nook door hangers: Please do not disturb, and Ready to be cleaned.', 'Door hangers']) },
        ]} />
      </Chapter>

      <Chapter id="sc-loadways" title="Loadways." tone="midnight" label="Building management" intro="The ring stands for the daily routine of running a building. The line through it stands for the standard the building is kept to. Its background is Midnight. Orange stands out most on Midnight, which suits the brand you call when something needs fixing.">
        <SchleppReveal as="p" className="grid-12 sc-arm-line"><span className="meta">Tagline</span><span>Focus on what’s yours.</span></SchleppReveal>
        <div className="grid-12">
          <SchleppMarkStates name="loadways" steps={[
            { label: 'A shape', ground: '#0c1640', ink: '#5a6aa6', body: 'First, the bare shape.' },
            { label: 'One colour', ground: c.cream, ink: c.ink, body: 'It has to work in a single colour.' },
            { label: 'Its colour', ground: c.midnight, ink: c.orange, body: 'Then Orange on Midnight.' },
          ]} />
        </div>
        <div className="grid-12 sc-ramps sc-arm-ramp"><Ramp name="Midnight" /></div>
        <SchleppGallery label="Loadways" rows={[
          { caption: 'Asset tag and wayfinding', items: shots(['loadways-plate', 'A Midnight Loadways asset tag with a QR code, fixed to a piece of plant equipment.', 'Asset tag'], ['loadways-sign', 'A Midnight Loadways wayfinding sign for the plant room, beside a dark door.', 'Wayfinding']) },
        ]} />
      </Chapter>

      <section className="sc-chapter sc-brick sc-dwelling" aria-labelledby="sc-dwelling">
        <SchleppReveal className="grid-12 sc-head">
          <p className="sc-label meta">Coming later</p>
          <h2 id="sc-dwelling" className="sc-h2">Dwelling.</h2>
          <p className="sc-intro">The fourth brand already has its colour, Brick, and its tagline, Focus on living. It doesn’t have a logo yet. That comes once there’s a product, and the system has room for it.</p>
        </SchleppReveal>
        <div className="grid-12 sc-ramps"><Ramp name="Brick" /></div>
      </section>

      <section className="sc-chapter sc-evergreen sc-close" aria-labelledby="sc-close">
        <SchleppReveal className="grid-12 sc-head">
          <h2 id="sc-close" className="sc-h2">One company, four brands.</h2>
        </SchleppReveal>
        <div className="grid-12 sc-credit">
          <p className="meta">{project.credits.join(' · ')}</p>
          <p className="meta">The applications shown are design mockups, not a live rollout.</p>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} />}
    </main>
  );
}
