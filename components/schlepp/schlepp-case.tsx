/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { schleppSizes } from '@/lib/schlepp-sizes';
import schleppAssets from '@/lib/project-assets/schlepp-updated.json';
import schleppProcess from '@/lib/project-assets/schlepp-process.json';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { SchleppArms, SchleppConstruction, SchleppDrift, SchleppGallery, SchleppGuideRail, SchleppHeroImage, SchleppHeroLockup, SchleppMarkStates, SchleppReveal, type Arm, type GalleryImage } from '@/components/schlepp/schlepp-interactive';
import { loadwaysMark, nookMark, schleppMark } from '@/lib/schlepp-marks';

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
  { id: 'schlepp', name: 'Schlepp', role: 'The master brand. Property, owned for a lifetime.', line: 'Focus on Life', horizon: 'A lifetime', ground: c.evergreen, groundName: 'Evergreen 900', text: c.cream, muted: c.evergreen200, alt: c.clay, altName: 'Clay 400', lockup: { name: 'schlepp', mark: c.cream, word: c.cream } },
  { id: 'nook', name: 'The Nook', role: 'Hospitality. The one arm that runs light where the others run dark.', line: 'Focus on why you are here', horizon: 'Days', ground: c.limestone, groundName: 'Limestone 300', text: c.ink, muted: '#6b6255', alt: c.clay700, altName: 'Clay 700', lockup: { name: 'nook', mark: c.orange, word: c.ink } },
  { id: 'loadways', name: 'Loadways', role: 'Building management. Precision and control.', line: 'Focus on what’s yours', horizon: 'Years', ground: c.midnight, groundName: 'Midnight 900', text: c.cream, muted: c.midnight200, alt: c.lime, altName: 'Lime 200', lockup: { name: 'loadways', mark: c.cream, word: c.cream } },
  { id: 'dwelling', name: 'Dwelling', role: 'Reserved. It has a ground and a colour ramp already. Its mark waits until there is a product to earn one.', line: 'Focus on living', horizon: 'Every day', ground: c.brick, groundName: 'Brick 900', text: c.cream, muted: c.brick200, alt: c.lime, altName: 'Lime 200' },
];

const palette: { name: string; hex: string; role: string; light?: boolean; share: number }[] = [
  { name: 'Evergreen', hex: '#013E28', role: 'Schlepp’s ground', share: 34 },
  { name: 'Cream', hex: '#FFFAF3', role: 'Page and paper', light: true, share: 24 },
  { name: 'Ink', hex: '#1D1F24', role: 'Type', share: 16 },
  { name: 'Clay', hex: '#D68C11', role: 'Warmth', share: 12 },
  { name: 'Orange', hex: '#F5411B', role: 'The action', share: 10 },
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

/** The marks side by side at one height, on one baseline. Hover or focus one and it steps onto its own ground. */
const family = [
  { name: 'Schlepp', role: 'The house', mark: schleppMark, ground: c.evergreen, ink: c.cream, rule: 'nonzero' as const },
  { name: 'The Nook', role: 'Hospitality', mark: nookMark, ground: c.limestone, ink: c.orange, rule: 'evenodd' as const },
  { name: 'Loadways', role: 'Building management', mark: loadwaysMark, ground: c.midnight, ink: c.orange, rule: 'nonzero' as const },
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
            <p className="sc-deck"><strong>Focus on Life.</strong> A property brand that grew into hospitality and building care, given one identity that holds all of it.</p>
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
            <p>Schlepp builds homes across Lagos. As its audience shifted, the client wanted a more premium-looking brand.</p>
            <p>Boxless Studio wrote the verbal identity around one line: Focus on Life. Schlepp carries what property demands, so people can focus on what matters. I turned that idea into the visual identity and the guidelines.</p>
            <p className="meta">Verbal identity by Boxless Studio</p>
          </SchleppReveal>
        </div>
      </section>

      <Chapter id="sc-mark" title="A mountain, opened." intro="The old wordmark had a small roof over its letters. It was the one piece customers already knew, so I lifted it out and let it become the symbol.">
        <SchleppReveal className="grid-12 sc-evolve">
          <figure><img src={schleppProcess['previous-logo'].src} alt="Previous Schlepp identity: a bold lowercase wordmark with a black and orange roof accent." width={schleppProcess['previous-logo'].width} height={schleppProcess['previous-logo'].height} loading="lazy" decoding="async" /><figcaption className="meta">Before · the roof sat inside the name</figcaption></figure>
          <span className="sc-evolve-arrow" aria-hidden="true"><LinkArrow /></span>
          <figure><img src={schleppProcess['roof-exploration'].src} alt="Proposal exploration showing the roof accent developed into a standalone two-part symbol with bevelled edges." width={schleppProcess['roof-exploration'].width} height={schleppProcess['roof-exploration'].height} loading="lazy" decoding="async" /><figcaption className="meta">Proposal · the roof as a symbol of its own</figcaption></figure>
        </SchleppReveal>
        <div className="grid-12 sc-mark"><SchleppConstruction /></div>
        <SchleppReveal className="grid-12 sc-meaning">
          <div><p className="meta">The mass</p><p className="sc-meaning-big">Permanence, shelter, weight.</p><p>A mountain was here before you and will be here after. It’s what people want a building to feel like.</p></div>
          <div><p className="meta">The cut</p><p className="sc-meaning-big">The way through.</p><p>The developer’s work: a path opened through raw ground so a place becomes livable. The business, drawn in one stroke.</p></div>
        </SchleppReveal>
      </Chapter>

      <Chapter id="sc-colour" title="Evergreen, and one Orange." intro="Evergreen is Schlepp’s ground. Cream is the page, Ink is the type, Clay adds warmth. Orange only ever marks the action. Each colour carries a ten-step ramp, and every pairing was scored for contrast before it was allowed.">
        <SchleppReveal className="grid-12 sc-palette-wrap">
          <ul className="sc-bar">
            {palette.map((colour, index) => (
              <li key={colour.name} style={{ '--c': colour.hex, '--share': colour.share, '--i': index } as CSSProperties} className={colour.light ? 'is-light' : undefined}>
                <span className="sc-bar-name">{colour.name}</span>
                <span className="sc-bar-hex meta">{colour.hex} · {colour.role}</span>
              </li>
            ))}
          </ul>
        </SchleppReveal>
        <div className="grid-12 sc-ramps"><Ramp name="Evergreen" /><Ramp name="Orange" /></div>
      </Chapter>

      <section className="sc-guide sc-cream" aria-labelledby="sc-guide">
        <SchleppGuideRail count={sheets.length}>
          <header className="grid-12 sc-head sc-rail-head">
            <h2 id="sc-guide" className="sc-h2">Built for screens as well as signs.</h2>
            <p className="sc-intro">94 pages. Past the logo and colour, they define the type, tokens, layout, buttons and badges a developer needs, so the website follows the same rules as the hoarding.</p>
          </header>
          <ol className="sc-rail-track">
            {sheets.map(([name, title], index) => (
              <li key={name}><Pic name={name} alt={`Guideline page: ${title}.`} sizes="(max-width: 700px) 85vw, 46vw" /><span className="meta">{String(index + 1).padStart(2, '0')} · {title}</span></li>
            ))}
          </ol>
        </SchleppGuideRail>
      </section>

      <Chapter id="sc-world" title="In the world." intro="Campaigns, paper and objects. Open any of them to see it full size. These are design presentations of how the system is meant to be used, not a record of a live rollout.">
        <SchleppGallery label="Schlepp in the world" rows={[
          { caption: 'Development marketing', items: shots(['development', 'A Midnight banner over a lit rooftop pool, reading Focus on Life.', 'Development marketing']) },
          { caption: 'Posters', items: shots(['built-around-life', 'A Midnight poster reading Built around life. Everything else follows.', 'Built around life'], ['press-poster', 'An Evergreen poster reading Designed with everyday living in mind.', 'Designed with everyday living in mind'], ['suite-cream', 'A cream panel reading For the way you live.', 'For the way you live']) },
          { caption: 'Wide format', items: shots(['wide-format', 'A brick-red wide-format panel reading Thoughtfully designed spaces and property experiences, beside a bedroom.', 'Wide format']) },
          { caption: 'Letterhead and business cards', items: shots(['letterhead', 'A Schlepp letterhead in a dark presentation box.', 'Letterhead'], ['business-cards', 'A stack of Evergreen business cards on a dark surface.', 'Business cards']) },
          { caption: 'PropertyCard, sleeve and seal', items: shots(['property-card', 'A brick-red PropertyCard for a resident.', 'PropertyCard'], ['property-card-sleeve', 'The cream PropertyCard sleeve reading Your Property Card.', 'PropertyCard sleeve'], ['seal', 'A red wax seal pressed with the Schlepp roundel on an envelope.', 'Wax seal']) },
          { caption: 'Billboard and signage', items: shots(['environmental', 'A brick-red billboard by a street reading A place that feels ready for your next chapter.', 'Billboard'], ['signage', 'An Evergreen Schlepp sign on a black pole.', 'Signage']) },
        ]} />
        <SchleppReveal className="sc-objects">
          <p className="grid-12 sc-objects-head"><span className="sc-h3">Things people keep.</span><span className="meta">The mark is simple enough to cast, stitch and print at a few millimetres.</span></p>
          <SchleppDrift items={objects} />
        </SchleppReveal>
      </Chapter>

      <Chapter id="sc-family" title="One house, several doors." label="The extensions" intro="Schlepp came first. The Nook and Loadways grew out of it, so their marks had to read as Schlepp’s family before they read as anything else.">
        <SchleppReveal className="grid-12 sc-family-copy">
          <p>Their earlier versions were drawn in strokes. Beside Schlepp’s solid mountain they looked like different companies. I rebuilt both as solid block shapes, with the same weight as the mountain, so the three marks sit together at any size.</p>
        </SchleppReveal>
        <SchleppReveal className="grid-12 sc-family-wrap">
          <ul className="sc-family" aria-label="The family of marks">
            {family.map((item, index) => (
              <li key={item.name} style={{ '--ground': item.ground, '--mk': item.ink, '--i': index } as CSSProperties}>
                <svg viewBox={item.mark.viewBox} aria-hidden="true"><path d={item.mark.d} fillRule={item.rule} /></svg>
                <span className="sc-family-name">{item.name}</span>
                <span className="meta">{item.role}</span>
              </li>
            ))}
          </ul>
        </SchleppReveal>
        <div className="grid-12 sc-family-arms"><SchleppArms arms={arms} /></div>
        <Decision>An extension is never known by its accent, only by the ground it sits on. Orange does the same job on every one. That’s what keeps them reading as one company.</Decision>
      </Chapter>

      <Chapter id="sc-nook" title="The Nook: a circle, and a door." label="Extension 01 · Hospitality" intro="The arch reads as a doorway, and as a person standing in it. Limestone is its ground, the one light ground in the family, and it’s the one extension where Orange runs across whole surfaces instead of single actions.">
        <SchleppReveal as="p" className="grid-12 sc-arm-line"><span className="meta">Its line</span><span>Focus on why you are here.</span></SchleppReveal>
        <div className="grid-12">
          <SchleppMarkStates name="nook" steps={[
            { label: 'A shape', ground: c.limestone, ink: '#b9ab94', body: 'Before it is anything, it is a shape.' },
            { label: 'One colour', ground: c.cream, ink: c.ink, body: 'It has to work in one colour first.' },
            { label: 'Its colour', ground: c.limestone, ink: c.orange, body: 'Then Orange, the Nook’s voice.' },
          ]} />
        </div>
        <SchleppGallery label="The Nook" rows={[
          { caption: 'On every ground', items: shots(['sheet-49', 'Guideline page: The Nook lockup on Limestone, Cream, Evergreen and Orange.', 'The Nook on every ground']) },
          { caption: 'Key card and sleeve', items: shots(['nook-keycard', 'Two hands holding an orange Nook key card in its sleeve, in a hotel room.', 'Key card and sleeve']) },
          { caption: 'Poster, room card and sticker', items: shots(['nook-poster', 'A Nook poster reading Room for one more in orange.', 'Room for one more'], ['nook-room', 'A guest room with a small Nook card on the bed.', 'Room card'], ['nook-sticker', 'An orange Nook sticker reading quietly yours on a kitchen cabinet.', 'Sticker']) },
          { caption: 'Badges and door hangers', items: shots(['nook-badges', 'Six Nook die-cut badges: The Nook, quietly yours, stay a while, focus on why you are here, welcome to the Nook.', 'Badges'], ['nook-hangers', 'Two Nook door hangers: Please do not disturb, and Ready to be cleaned.', 'Door hangers']) },
        ]} />
      </Chapter>

      <Chapter id="sc-loadways" title="Loadways: a route, held by a fixed point." tone="midnight" label="Extension 02 · Building management" intro="The ring is the loop of daily operation. The post through it is the standard a building is held to, year after year. Midnight is its ground. Orange on Midnight is the action colour at its highest contrast, because Loadways is who you call when something needs doing.">
        <SchleppReveal as="p" className="grid-12 sc-arm-line"><span className="meta">Its line</span><span>Focus on what’s yours.</span></SchleppReveal>
        <div className="grid-12">
          <SchleppMarkStates name="loadways" steps={[
            { label: 'A shape', ground: '#0c1640', ink: '#5a6aa6', body: 'Before it is anything, it is a shape.' },
            { label: 'One colour', ground: c.cream, ink: c.ink, body: 'It has to work in one colour first.' },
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
          <p className="sc-label meta">Extension 03 · Reserved</p>
          <h2 id="sc-dwelling" className="sc-h2">Dwelling: a door left open.</h2>
          <p className="sc-intro">The fourth extension has a ground, Brick, and a ramp already. Its line is Focus on living. Its mark waits until there is a product to earn one, and the system was built to take it without changing.</p>
        </SchleppReveal>
        <div className="grid-12 sc-ramps"><Ramp name="Brick" /></div>
      </section>

      <section className="sc-chapter sc-evergreen sc-close" aria-labelledby="sc-close">
        <SchleppReveal className="grid-12 sc-head">
          <h2 id="sc-close" className="sc-h2">One shape, four grounds, one action.</h2>
        </SchleppReveal>
        <div className="grid-12 sc-credit">
          <p className="meta">{project.credits.join(' · ')}</p>
          <p className="meta">Applications are design presentations, not evidence of a live rollout.</p>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} />}
    </main>
  );
}
