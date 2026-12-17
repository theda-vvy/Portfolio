/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { schleppSizes } from '@/lib/schlepp-sizes';
import schleppAssets from '@/lib/project-assets/schlepp-updated.json';
import schleppProcess from '@/lib/project-assets/schlepp-process.json';
import { LinkArrow } from '@/components/link-arrow';
import { SchleppArms, SchleppConstruction, SchleppDrift, SchleppGuideRail, SchleppHeroImage, SchleppHeroLockup, SchleppMarkStates, SchleppPointer, SchleppReveal, type Arm } from '@/components/schlepp/schlepp-interactive';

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

/**
 * A row of images whose widths follow their proportions, so every image in the row is the same height.
 * Each image wipes up into place as the row arrives, and drifts a few pixels against the pointer.
 */
function Row({ items, caption }: { items: [string, string][]; caption?: string }) {
  return (
    <SchleppReveal className="sc-row-wrap" threshold={0.15}>
      <SchleppPointer className="sc-row" style={{ gridTemplateColumns: items.map(([name]) => { const [w, h] = schleppSizes[name] ?? [1, 1]; return `${(w / h).toFixed(3)}fr`; }).join(' ') }}>
        {items.map(([name, alt], index) => (
          <figure key={name} style={{ '--i': index } as CSSProperties}>
            <div className="sc-plate"><Pic name={name} alt={alt} sizes={`(max-width: 700px) 100vw, ${Math.round(100 / items.length)}vw`} /></div>
          </figure>
        ))}
      </SchleppPointer>
      {caption && <p className="sc-row-caption meta">{caption}</p>}
    </SchleppReveal>
  );
}

function Decision({ children }: { children: ReactNode }) {
  return <SchleppReveal as="p" className="grid-12 sc-decision"><span>{children}</span></SchleppReveal>;
}

const focusLines: [string, string, string][] = [
  ['Schlepp', 'Focus on Life', 'A lifetime'],
  ['The Nook', 'Focus on why you are here', 'Days'],
  ['Loadways', 'Focus on what’s yours', 'Years'],
  ['Dwelling', 'Focus on living', 'Every day'],
];

const arms: Arm[] = [
  { id: 'schlepp', name: 'Schlepp', role: 'The master brand. Property, owned for a lifetime.', line: 'Focus on Life', horizon: 'A lifetime', ground: c.evergreen, groundName: 'Evergreen 900', text: c.cream, muted: c.evergreen200, alt: c.clay, altName: 'Clay 400', lockup: { name: 'schlepp', mark: c.cream, word: c.cream } },
  { id: 'nook', name: 'The Nook', role: 'Hospitality. The one arm that runs light where the others run dark.', line: 'Focus on why you are here', horizon: 'Days', ground: c.limestone, groundName: 'Limestone 300', text: c.ink, muted: '#6b6255', alt: c.clay700, altName: 'Clay 700', lockup: { name: 'nook', mark: c.orange, word: c.ink } },
  { id: 'loadways', name: 'Loadways', role: 'Building management. Precision and control.', line: 'Focus on what’s yours', horizon: 'Years', ground: c.midnight, groundName: 'Midnight 900', text: c.cream, muted: c.midnight200, alt: c.lime, altName: 'Lime 200', lockup: { name: 'loadways', mark: c.cream, word: c.cream } },
  { id: 'dwelling', name: 'Dwelling', role: 'Reserved. It has a ground and a colour ramp already. Its mark waits until there is a product to earn one.', line: 'Focus on living', horizon: 'Every day', ground: c.brick, groundName: 'Brick 900', text: c.cream, muted: c.brick200, alt: c.lime, altName: 'Lime 200' },
];

const palette: { name: string; hex: string; role: string; light?: boolean; share: number }[] = [
  { name: 'Evergreen', hex: '#013E28', role: 'Schlepp', share: 22 },
  { name: 'Midnight', hex: '#111E57', role: 'Loadways', share: 14 },
  { name: 'Brick', hex: '#5B0808', role: 'Dwelling', share: 10 },
  { name: 'Limestone', hex: '#EFE4D2', role: 'The Nook', light: true, share: 14 },
  { name: 'Cream', hex: '#FFFAF3', role: 'Page and paper', light: true, share: 16 },
  { name: 'Ink', hex: '#1D1F24', role: 'Type', share: 10 },
  { name: 'Clay', hex: '#D68C11', role: 'Warmth', share: 6 },
  { name: 'Orange', hex: '#F5411B', role: 'The action', share: 8 },
];

const ramps: [string, string[]][] = [
  ['Evergreen', ['#EAFBF1', '#D7F2E3', '#B4E4CB', '#8ED1AF', '#68BB93', '#45A279', '#2A8962', '#126D4B', '#005236', '#013E28']],
  ['Midnight', ['#F2F6FF', '#E2EAFF', '#C6D6FF', '#A5BEFF', '#82A2FF', '#6486F0', '#4F6DD3', '#3A54AE', '#283C87', '#111E57']],
  ['Brick', ['#FFF2F1', '#FFE3DF', '#FFC7C0', '#FFA498', '#FD786B', '#E6584D', '#C83F37', '#A42823', '#7E1513', '#5B0808']],
  ['Orange', ['#FFF3F0', '#FFE3DD', '#FFC8BB', '#FFA591', '#FF785C', '#F5411B', '#D42C00', '#A92100', '#7F1600', '#580C00']],
];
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
  ['sheet-49', 'The Nook on every ground'],
];

const objects: [string, string, string][] = [
  ['pin-orange', 'The mark as a cream pin on orange fabric.', 'Pin'],
  ['cap', 'An Evergreen cap with the mark.', 'Cap'],
  ['keyring', 'Enamel keyrings reading Focus on Life and Live Well.', 'Keyrings'],
  ['pin-lapel', 'The mark as a gold pin on a green lapel.', 'Lapel pin'],
  ['sweatshirt', 'A sweatshirt printed with Focus on Life on the back.', 'Sweatshirt'],
  ['tote-charm', 'A green tote with a mountain-shaped charm.', 'Charm'],
  ['roundel', 'A black enamel roundel pin reading Schlepp around the mark.', 'Roundel'],
  ['tee', 'A cream tee with a small Schlepp script patch.', 'Tee'],
  ['pin-box', 'The mark as a pin in a blue box.', 'Boxed pin'],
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
            <p>As Schlepp’s audience shifted, the client wanted a more premium-looking brand. The business also reached past real estate, into hospitality and the care of a building.</p>
            <p>Boxless Studio wrote the verbal identity around one line: Focus on Life. Schlepp carries what property demands, so people can focus on what matters. I turned that idea into the visual identity and the guidelines.</p>
          </SchleppReveal>
          <SchleppReveal as="div" className="sc-lines-wrap">
            <dl className="sc-lines">
              {focusLines.map(([arm, line, horizon], index) => (
                <div key={arm} style={{ '--i': index } as CSSProperties}><dt className="meta">{arm} · {horizon}</dt><dd>{line}</dd></div>
              ))}
            </dl>
            <p className="sc-lines-note meta">One line that bends for each part of the business. Verbal identity by Boxless Studio.</p>
          </SchleppReveal>
        </div>
      </section>

      <Chapter id="sc-mark" title="A mountain, opened." intro="The old wordmark had a small roof over its letters. It was the one piece customers already knew, so I lifted it out and let it become the symbol.">
        <SchleppReveal className="grid-12 sc-evolve">
          <figure><img src={schleppProcess['previous-logo'].src} alt="Previous Schlepp identity: a bold lowercase wordmark with a black and orange roof accent." width={schleppProcess['previous-logo'].width} height={schleppProcess['previous-logo'].height} loading="lazy" decoding="async" /><figcaption className="meta">Before · the roof sat inside the name</figcaption></figure>
          <span className="sc-evolve-arrow" aria-hidden="true"><LinkArrow /></span>
          <figure><img src={schleppProcess['roof-exploration'].src} alt="Proposal exploration showing the roof accent developed into a standalone two-part symbol with bevelled edges." width={schleppProcess['roof-exploration'].width} height={schleppProcess['roof-exploration'].height} loading="lazy" decoding="async" /><figcaption className="meta">Proposal · the roof as a symbol of its own</figcaption></figure>
        </SchleppReveal>
        <div className="grid-12 sc-mark">
          <SchleppConstruction />
          <dl className="sc-specs">
            <div><dt className="meta">Unit</dt><dd>One square, x. Every proportion is a multiple of it</dd></div>
            <div><dt className="meta">Ratio</dt><dd>2.45 : 1, width to height</dd></div>
            <div><dt className="meta">Cut</dt><dd>The same 45° as the outer slope, mirrored</dd></div>
            <div><dt className="meta">Corners</dt><dd>Mitred, never rounded. The base always sits level</dd></div>
          </dl>
        </div>
        <SchleppReveal className="grid-12 sc-meaning">
          <div><p className="meta">The mass</p><p className="sc-meaning-big">Permanence, shelter, weight.</p><p>A mountain was here before you and will be here after. It’s what people want a building to feel like.</p></div>
          <div><p className="meta">The cut</p><p className="sc-meaning-big">The way through.</p><p>The developer’s work: a path opened through raw ground so a place becomes livable. The business, drawn in one stroke.</p></div>
        </SchleppReveal>
      </Chapter>

      <Chapter id="sc-arms" title="Four arms, one house." tone="limestone" intro="Schlepp builds homes, runs a hospitality brand and manages buildings, with room reserved for a fourth. Each arm owns a ground colour. Orange belongs to all of them and always does one job: the action.">
        <div className="grid-12"><SchleppArms arms={arms} /></div>
        <Decision>An arm is never known by its accent, only by the ground it sits on. That’s what keeps four businesses reading as one company.</Decision>
      </Chapter>

      <Chapter id="sc-nook" title="The Nook: a circle, and a door." label="Hospitality" intro="The arch reads as a doorway, and as a person standing in it. It’s the one arm where Orange runs across whole surfaces instead of single actions.">
        <div className="grid-12">
          <SchleppMarkStates name="nook" steps={[
            { label: 'A shape', ground: c.limestone, ink: '#b9ab94', body: 'Before it is anything, it is a shape.' },
            { label: 'One colour', ground: c.cream, ink: c.ink, body: 'It has to work in one colour first.' },
            { label: 'Its colour', ground: c.limestone, ink: c.orange, body: 'Then Orange, the Nook’s voice.' },
          ]} />
        </div>
        <div className="sc-plates">
          <Row items={[['nook-keycard', 'Two hands holding an orange Nook key card in its sleeve, in a hotel room.']]} caption="Key card and sleeve" />
          <Row items={[['nook-poster', 'A Nook poster reading Room for one more in orange.'], ['nook-room', 'A guest room with a small Nook card on the bed.'], ['nook-sticker', 'An orange Nook sticker reading quietly yours on a kitchen cabinet.']]} caption="Poster, room card and sticker" />
          <Row items={[['nook-badges', 'Six Nook die-cut badges: The Nook, quietly yours, stay a while, focus on why you are here, welcome to the Nook.'], ['nook-hangers', 'Two Nook door hangers: Please do not disturb, and Ready to be cleaned.']]} caption="Badges and door hangers" />
        </div>
      </Chapter>

      <Chapter id="sc-loadways" title="Loadways: a route, held by a fixed point." tone="midnight" label="Building management" intro="The ring is the loop of daily operation. The post through it is the standard a building is held to, year after year. Orange on Midnight is the action colour at its highest contrast, because Loadways is who you call when something needs doing.">
        <div className="grid-12">
          <SchleppMarkStates name="loadways" steps={[
            { label: 'A shape', ground: '#0c1640', ink: '#5a6aa6', body: 'Before it is anything, it is a shape.' },
            { label: 'One colour', ground: c.cream, ink: c.ink, body: 'It has to work in one colour first.' },
            { label: 'Its colour', ground: c.midnight, ink: c.orange, body: 'Then Orange on Midnight.' },
          ]} />
        </div>
        <div className="sc-plates">
          <Row items={[['loadways-plate', 'A Midnight Loadways asset tag with a QR code, fixed to a piece of plant equipment.'], ['loadways-sign', 'A Midnight Loadways wayfinding sign for the plant room, beside a dark door.']]} caption="Asset tag and wayfinding" />
        </div>
      </Chapter>

      <Chapter id="sc-colour" title="Colour, measured." intro="Every ground carries the same ten-step ramp, so an arm can build a whole interface without leaving its family. Every pairing was scored for contrast before it was allowed.">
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
        <div className="grid-12 sc-ramps">
          {ramps.map(([name, hexes]) => (
            <SchleppReveal key={name} className="sc-ramp">
              <p className="meta">{name}</p>
              <ol aria-label={`${name} ramp, 50 to 900`}>
                {hexes.map((hex, index) => <li key={hex} style={{ '--c': hex, '--i': index } as CSSProperties} className={index >= 5 ? 'is-dark' : undefined}><span>{steps[index]}</span><span className="sc-hex">{hex}</span></li>)}
              </ol>
            </SchleppReveal>
          ))}
        </div>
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

      <Chapter id="sc-world" title="In the world." intro="Campaigns, paper and objects. These are design presentations of how the system is meant to be used, not a record of a live rollout.">
        <div className="sc-plates">
          <Row items={[['development', 'A Midnight banner over a lit rooftop pool, reading Focus on Life.']]} caption="Development marketing" />
          <Row items={[['built-around-life', 'A Midnight poster reading Built around life. Everything else follows.'], ['press-poster', 'An Evergreen poster reading Designed with everyday living in mind.'], ['suite-cream', 'A cream panel reading For the way you live.']]} caption="Posters" />
          <Row items={[['wide-format', 'A brick-red wide-format panel reading Thoughtfully designed spaces and property experiences, beside a bedroom.']]} caption="Wide format" />
          <Row items={[['letterhead', 'A Schlepp letterhead in a dark presentation box.'], ['business-cards', 'A stack of Evergreen business cards on a dark surface.']]} caption="Letterhead and business cards" />
          <Row items={[['property-card', 'A brick-red PropertyCard for a resident.'], ['property-card-sleeve', 'The cream PropertyCard sleeve reading Your Property Card.'], ['seal', 'A red wax seal pressed with the Schlepp roundel on an envelope.']]} caption="PropertyCard, sleeve and seal" />
          <Row items={[['environmental', 'A brick-red billboard by a street reading A place that feels ready for your next chapter.'], ['signage', 'An Evergreen Schlepp sign on a black pole.']]} caption="Billboard and signage" />
        </div>
        <SchleppReveal className="sc-objects">
          <p className="grid-12 sc-objects-head"><span className="sc-h3">Things people keep.</span><span className="meta">The mark is simple enough to cast, stitch and print at a few millimetres.</span></p>
          <SchleppDrift items={objects.map(([name, alt, caption]) => ({ ...source(name), alt, caption }))} />
        </SchleppReveal>
      </Chapter>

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
      {next && next.slug !== project.slug && <a className="next-project" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
