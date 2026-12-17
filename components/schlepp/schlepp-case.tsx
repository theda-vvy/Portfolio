/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { schleppSizes } from '@/lib/schlepp-sizes';
import schleppAssets from '@/lib/project-assets/schlepp-updated.json';
import schleppProcess from '@/lib/project-assets/schlepp-process.json';
import { LinkArrow } from '@/components/link-arrow';
import { SchleppArms, SchleppConstruction, SchleppLockup, SchleppMarkIcon, SchleppReveal, type Arm } from '@/components/schlepp/schlepp-interactive';

const base = '/projects/schlepp/guide/';

/** The manual's own colours. */
const c = {
  evergreen: '#013E28', evergreen800: '#005236', evergreen200: '#B4E4CB',
  midnight: '#111E57', midnight200: '#C6D6FF',
  brick: '#5B0808', brick200: '#FFC7C0',
  clay: '#D68C11', clay700: '#805100',
  orange: '#F5411B', lime: '#C7EA46',
  limestone: '#EFE4D2', cream: '#FFFAF3', ink: '#1D1F24',
};

function Pic({ name, alt, sizes = '100vw', className, eager = false }: { name: string; alt: string; sizes?: string; className?: string; eager?: boolean }) {
  const [width, height, small] = schleppSizes[name] ?? [1600, 1000, 0];
  const src = `${base}${name}.webp`;
  return <img className={className} src={src} srcSet={small ? `${base}${name}-s.webp ${small}w, ${src} ${width}w` : undefined} sizes={small ? sizes : undefined} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

function Asset({ asset, alt, className, eager = false }: { asset: { src: string; width: number; height: number }; alt: string; className?: string; eager?: boolean }) {
  return <img className={className} src={asset.src} alt={alt} width={asset.width} height={asset.height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

function Chapter({ id, title, intro, tone = 'cream', label, children }: { id: string; title: string; intro?: ReactNode; tone?: 'cream' | 'evergreen' | 'limestone' | 'midnight'; label?: string; children: ReactNode }) {
  return (
    <section className={`sc-chapter sc-${tone}`} aria-labelledby={id}>
      <header className="grid-12 sc-head">
        {label && <p className="sc-label meta">{label}</p>}
        <h2 id={id} className="sc-h2">{title}</h2>
        {intro && <p className="sc-intro">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

/** A row of images whose widths follow their proportions, so every image in the row is the same height. */
function Row({ items, className = '' }: { items: [string, string, string?][]; className?: string }) {
  return (
    <div className={`sc-row ${className}`} style={{ gridTemplateColumns: items.map(([name]) => { const [w, h] = schleppSizes[name] ?? [1, 1]; return `${(w / h).toFixed(3)}fr`; }).join(' ') }}>
      {items.map(([name, alt, caption]) => (
        <figure key={name}>
          <Pic name={name} alt={alt} sizes={`(max-width: 700px) 100vw, ${Math.round(100 / items.length)}vw`} />
          {caption && <figcaption className="meta">{caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

function Decision({ children }: { children: ReactNode }) {
  return <p className="grid-12 sc-decision"><span>{children}</span></p>;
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
  { id: 'dwelling', name: 'Dwelling', role: 'Reserved. A ground and a colour ramp, with no mark until the product earns one.', line: 'Focus on living', horizon: 'Every day', ground: c.brick, groundName: 'Brick 900', text: c.cream, muted: c.brick200, alt: c.lime, altName: 'Lime 200' },
];

const palette: { name: string; hex: string; role: string; light?: boolean }[] = [
  { name: 'Evergreen', hex: '#013E28', role: 'Grounds the master brand' },
  { name: 'Midnight Slate', hex: '#111E57', role: 'Loadways' },
  { name: 'Brick', hex: '#5B0808', role: 'Dwelling' },
  { name: 'Limestone', hex: '#EFE4D2', role: 'The Nook', light: true },
  { name: 'Orange', hex: '#F5411B', role: 'The action, on every arm' },
  { name: 'Clay', hex: '#D68C11', role: 'Warmth and emphasis' },
  { name: 'Cream', hex: '#FFFAF3', role: 'Page and paper', light: true },
  { name: 'Ink', hex: '#1D1F24', role: 'Type on light grounds' },
];

const ramps: [string, string, string[]][] = [
  ['Evergreen', 'Schlepp', ['#EAFBF1', '#D7F2E3', '#B4E4CB', '#8ED1AF', '#68BB93', '#45A279', '#2A8962', '#126D4B', '#005236', '#013E28']],
  ['Midnight', 'Loadways', ['#F2F6FF', '#E2EAFF', '#C6D6FF', '#A5BEFF', '#82A2FF', '#6486F0', '#4F6DD3', '#3A54AE', '#283C87', '#111E57']],
  ['Brick', 'Dwelling', ['#FFF2F1', '#FFE3DF', '#FFC7C0', '#FFA498', '#FD786B', '#E6584D', '#C83F37', '#A42823', '#7E1513', '#5B0808']],
  ['Orange', 'Every arm', ['#FFF3F0', '#FFE3DD', '#FFC8BB', '#FFA591', '#FF785C', '#F5411B', '#D42C00', '#A92100', '#7F1600', '#580C00']],
];
const steps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];

const sheets: [string, string][] = [
  ['sheet-17', 'The lockups'],
  ['sheet-18', 'Every approved combination'],
  ['sheet-20', 'Clear space and minimum size'],
  ['sheet-21', 'Handled with care'],
  ['sheet-27', 'The shared accents'],
  ['sheet-28', 'Contrast, scored'],
  ['sheet-29', 'What you may actually use'],
  ['sheet-30', 'Colour in practice'],
  ['sheet-33', 'The type scale'],
  ['sheet-35', 'Colour by role'],
  ['sheet-36', 'Spacing and radius'],
  ['sheet-37', 'Layout'],
  ['sheet-38', 'Buttons'],
  ['sheet-39', 'Status tags'],
  ['sheet-40', 'The pattern'],
  ['sheet-41', 'Stickers and badges'],
  ['sheet-49', 'The Nook on every ground'],
  ['sheet-59', 'Loadways, three treatments'],
  ['sheet-61', 'Loadways masks'],
  ['sheet-63', 'Loadways, evidence of work'],
];

const threads: [string, string][] = [
  ['A mountain, opened', 'One shape carries the whole argument: permanence, and the work of making a place livable.'],
  ['Ground, not accent', 'Each arm is known by the colour it stands on. Orange always means the same thing.'],
  ['Built to take a fourth', 'Dwelling has its colour and its rules already. Its mark waits until there is a product.'],
  ['Measured, not guessed', 'Every colour pairing was scored for contrast before it was allowed.'],
];

export function SchleppCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="sc">
      <div className="sc-progress" aria-hidden="true" />

      <section className="sc-hero" aria-labelledby="sc-title">
        <div className="grid-12 sc-hero-top">
          <p className="meta sc-hero-label"><a href="/work" className="sc-back"><span aria-hidden="true" className="sc-back-arrow"><LinkArrow /></span>All work</a></p>
          <h1 id="sc-title" className="sc-title"><SchleppLockup name="schlepp" mark={c.evergreen} word={c.evergreen} label="Schlepp" /></h1>
          <div className="sc-hero-copy">
            <p className="sc-deck"><strong>Focus on Life.</strong> A property brand that grew into hospitality and building care, given one identity that holds all of it.</p>
            <dl className="sc-block meta">
              <div><dt>Work</dt><dd>Visual identity and guidelines</dd></div>
              <div><dt>Verbal identity</dt><dd>Boxless Studio</dd></div>
              <div><dt>Status</dt><dd>Commissioned rebrand</dd></div>
            </dl>
          </div>
        </div>
        <figure className="sc-hero-image">
          <Asset asset={schleppAssets.header} alt="Wide Schlepp site hoarding reading Life Looks Better Here beside a warmly lit pool." eager />
        </figure>
      </section>

      <section className="sc-chapter sc-evergreen sc-story" aria-labelledby="sc-story">
        <div className="grid-12">
          <h2 id="sc-story" className="sc-statement">Focus on Life.</h2>
          <div className="sc-story-copy">
            <p>As Schlepp’s audience shifted, the client wanted a more premium-looking brand. The business also reached past real estate, into hospitality, the care of a building and everything in between.</p>
            <p>Boxless Studio wrote the verbal identity around one line: Focus on Life. Schlepp carries what property demands, so people can focus on what matters. I translated that idea into the visual identity and the guidelines.</p>
          </div>
          <dl className="sc-lines">
            {focusLines.map(([arm, line, horizon]) => (
              <div key={arm}><dt className="meta">{arm} · {horizon}</dt><dd>{line}</dd></div>
            ))}
          </dl>
          <p className="sc-lines-note meta">The line bends for each part of the business. Verbal identity by Boxless Studio.</p>
        </div>
        <div className="grid-12 sc-focus">
          <figure><Pic name="focus-life" alt="A resort-style pool and terrace, captioned Focus on Life." sizes="(max-width: 700px) 100vw, 50vw" /></figure>
          <figure><Pic name="focus-family" alt="A white apartment building against a blue sky, captioned Focus on Family." sizes="(max-width: 700px) 100vw, 50vw" /></figure>
        </div>
      </section>

      <Chapter id="sc-familiar" title="Start with something familiar." intro="The old wordmark had a small roof over its letters. It was the one piece customers already knew, so it became the thread into the new identity.">
        <ol className="grid-12 sc-evolve">
          <li>
            <Asset asset={schleppProcess['previous-logo']} alt="Previous Schlepp identity: a bold lowercase wordmark with a black and orange roof accent." />
            <p><span className="meta">01 · Before</span>The roof sat inside the name.</p>
          </li>
          <li>
            <Asset asset={schleppProcess['roof-exploration']} alt="Proposal exploration showing the roof accent developed into a standalone two-part symbol with bevelled edges." />
            <p><span className="meta">02 · Proposal</span>One route lifted it out and tested it as a symbol of its own.</p>
          </li>
          <li className="sc-evolve-final">
            <div className="sc-evolve-mark"><SchleppMarkIcon name="schlepp" fill={c.cream} /></div>
            <p><span className="meta">03 · Final</span>A mountain, opened: it stands alone or beside the name.</p>
          </li>
        </ol>
      </Chapter>

      <Chapter id="sc-mark" title="A mountain, opened." intro="The mark is drawn on one square unit. Every proportion is a multiple of that unit, which is what lets it hold together from a pin to a billboard.">
        <div className="grid-12 sc-mark">
          <SchleppConstruction />
          <dl className="sc-specs">
            <div><dt className="meta">Ratio</dt><dd>2.45 : 1, width to height</dd></div>
            <div><dt className="meta">Cut</dt><dd>The same 45° as the outer slope, mirrored</dd></div>
            <div><dt className="meta">Base</dt><dd>Flat. The mark always sits level</dd></div>
            <div><dt className="meta">Corners</dt><dd>Mitred, never rounded</dd></div>
          </dl>
        </div>
        <div className="grid-12 sc-meaning">
          <div><p className="meta">The mass</p><p className="sc-meaning-big">Permanence, shelter, weight.</p><p>A mountain is the oldest shorthand for something that was here before you and will be here after. It is what people want a building to feel like.</p></div>
          <div><p className="meta">The cut</p><p className="sc-meaning-big">The way through.</p><p>The cut is the developer’s work: a path opened through raw ground so a place becomes livable. It isn’t decoration. It is the business, drawn in one stroke.</p></div>
        </div>
        <div className="grid-12 sc-grounds">
          {[
            [c.evergreen, c.cream, c.cream, 'On Evergreen'],
            [c.midnight, c.cream, c.cream, 'On Midnight'],
            [c.brick, c.cream, c.cream, 'On Brick'],
            [c.evergreen, c.clay, c.cream, 'Two-tone, for warmth'],
            [c.cream, c.ink, c.ink, 'On light grounds, in Ink'],
            [c.limestone, c.evergreen, c.evergreen, 'Evergreen, where the green should carry it'],
          ].map(([ground, mark, word, label]) => (
            <figure key={label} style={{ '--g': ground } as CSSProperties}>
              <div className="sc-ground"><SchleppLockup name="schlepp" mark={mark} word={word} /></div>
              <figcaption className="meta">{label}</figcaption>
            </figure>
          ))}
        </div>
        <Decision>Knock it out in Cream on anything dark, set it in Ink on anything light. The two-tone version exists for warm moments, never as the default.</Decision>
      </Chapter>

      <Chapter id="sc-arms" title="Four arms, one house." tone="limestone" intro="Schlepp builds homes, runs a hospitality brand and manages buildings, with room reserved for a fourth. Each arm owns a ground colour. Orange belongs to all of them and always does one job: the action. Pick an arm to see it.">
        <div className="grid-12"><SchleppArms arms={arms} /></div>
        <Decision>An arm is never identified by its accent, only by the ground it sits on. That is what keeps four businesses reading as one company.</Decision>
      </Chapter>

      <Chapter id="sc-nook" title="The Nook: a circle, and a door." label="The arms · Hospitality" intro="Openness and welcome are what hospitality lives or dies on. The arch reads as a doorway, and as a person standing in it.">
        <SchleppReveal className="grid-12 sc-sequence sc-seq-nook">
          <figure><div className="sc-seq-panel" style={{ '--g': c.limestone } as CSSProperties}><SchleppMarkIcon name="nook" fill="#b9ab94" outline /></div><figcaption><span className="meta">01</span> Before it is anything, it is a shape.</figcaption></figure>
          <figure><div className="sc-seq-panel" style={{ '--g': c.cream } as CSSProperties}><SchleppMarkIcon name="nook" fill={c.ink} /></div><figcaption><span className="meta">02</span> It has to work in one colour first.</figcaption></figure>
          <figure><div className="sc-seq-panel" style={{ '--g': c.limestone } as CSSProperties}><SchleppMarkIcon name="nook" fill={c.orange} /></div><figcaption><span className="meta">03</span> Then it takes its colour. The Nook lets Orange run across whole surfaces.</figcaption></figure>
        </SchleppReveal>
        <div className="sc-plates">
          <Row items={[['nook-keycard', 'Two hands holding an orange Nook key card in its sleeve, in a hotel room.', 'Key card and sleeve']]} />
          <Row items={[['nook-poster', 'A Nook poster reading Room for one more in orange.', 'Campaign poster'], ['nook-room', 'A guest room with a small Nook card on the bed.', 'In the room'], ['nook-sticker', 'An orange Nook sticker reading quietly yours on a kitchen cabinet.', 'Sticker']]} />
          <Row items={[['nook-hanger', 'An orange door hanger reading Ready to be cleaned on a door handle.', 'Door hanger'], ['nook-wifi', 'A Nook Wi-Fi card on a marble table beside a vase.', 'Wi-Fi card']]} />
          <Row items={[['nook-badges', 'Six Nook die-cut badges: The Nook, quietly yours, stay a while, focus on why you are here, welcome to the Nook.', 'Badges'], ['nook-hangers', 'Two Nook door hangers: Please do not disturb, and Ready to be cleaned.', 'Door hangers'], ['nook-pin', 'A small orange Nook pin on a white collar.', 'Staff pin']]} />
        </div>
      </Chapter>

      <Chapter id="sc-loadways" title="Loadways: a route, held by a fixed point." tone="midnight" label="The arms · Building management" intro="The ring is the loop of daily operation, the rounds that never stop. The post through it is what doesn’t move: the standard a building is held to, year after year.">
        <SchleppReveal className="grid-12 sc-sequence sc-seq-loadways">
          <figure><div className="sc-seq-panel" style={{ '--g': '#0c1640' } as CSSProperties}><SchleppMarkIcon name="loadways" fill="#5a6aa6" outline /></div><figcaption><span className="meta">01</span> Before it is anything, it is a shape.</figcaption></figure>
          <figure><div className="sc-seq-panel" style={{ '--g': c.cream } as CSSProperties}><SchleppMarkIcon name="loadways" fill={c.ink} /></div><figcaption><span className="meta">02</span> It has to work in one colour first.</figcaption></figure>
          <figure><div className="sc-seq-panel" style={{ '--g': c.midnight } as CSSProperties}><SchleppMarkIcon name="loadways" fill={c.orange} /></div><figcaption><span className="meta">03</span> Orange on Midnight: the action colour at its highest contrast, because Loadways is who you call when something needs doing.</figcaption></figure>
        </SchleppReveal>
        <div className="sc-plates">
          <Row items={[['loadways-plate', 'A Midnight Loadways asset tag with a QR code, fixed to a piece of plant equipment.', 'Asset tag'], ['loadways-sign', 'A Midnight Loadways wayfinding sign for the plant room, beside a dark door.', 'Wayfinding']]} />
          <Row items={[['loadways-mask-arch', 'A family at a table, framed in a soft-cornered Loadways mask.', 'Photography in a mask'], ['loadways-mask-poster', 'A family photo in an arch mask on a brick-red poster reading Focus on family time.', 'Campaign poster']]} />
        </div>
      </Chapter>

      <Chapter id="sc-fourth" title="Built to take a fourth." intro="Nothing in the system assumes three arms. A new arm brings one thing, a ground colour with a full ramp behind it, and inherits everything else on day one.">
        <div className="grid-12 sc-fourth">
          <div className="sc-fourth-card"><span aria-hidden="true">?</span><p className="sc-fourth-name">Dwelling</p><p className="meta">Brick · #5B0808</p></div>
          <dl className="sc-specs">
            <div><dt className="meta">Inherits</dt><dd>Orange as the action, the type, the spacing and the five lockups, recoloured</dd></div>
            <div><dt className="meta">Brings</dt><dd>A ground colour built as a full 50 to 900 ramp, and a reason to exist</dd></div>
            <div><dt className="meta">Waits for</dt><dd>Its mark. It shouldn’t be drawn until the product is real enough to earn one</dd></div>
          </dl>
        </div>
      </Chapter>

      <Chapter id="sc-colour" title="Colour, measured." intro="Eight colours, and every ground carries the same ten-step ramp, so an arm can build a whole interface without leaving its family. Every pairing was scored for contrast before it was allowed.">
        <ul className="grid-12 sc-palette">
          {palette.map((colour) => (
            <li key={colour.name} style={{ '--c': colour.hex } as CSSProperties} className={colour.light ? 'is-light' : undefined}>
              <span className="sc-swatch" aria-hidden="true" />
              <span><strong>{colour.name}</strong> <span className="meta">{colour.hex}</span></span>
              <span className="sc-role">{colour.role}</span>
            </li>
          ))}
        </ul>
        <div className="grid-12 sc-ramps">
          {ramps.map(([name, arm, hexes]) => (
            <div key={name} className="sc-ramp">
              <p className="meta"><strong>{name}</strong> · {arm}</p>
              <ol aria-label={`${name} ramp, 50 to 900`}>
                {hexes.map((hex, index) => <li key={hex} style={{ '--c': hex } as CSSProperties} className={index >= 5 ? 'is-dark' : undefined}><span>{steps[index]}</span><span className="sc-hex">{hex}</span></li>)}
              </ol>
            </div>
          ))}
        </div>
        <Decision>On dark grounds Orange 500 holds. On light grounds, text steps down to Orange 700. Lime is a highlight, never a ground.</Decision>
      </Chapter>

      <Chapter id="sc-type" title="Two typefaces, one rule." intro="Canela carries the voice: headlines and statements. Manrope carries the information. Where Canela isn’t available, the guide asks for Manrope Light rather than another serif. This page follows that rule.">
        <div className="grid-12 sc-type">
          <figure className="sc-type-sheet"><Pic name="sheet-32" alt="The typography page of the guide: Focus on Life set in Canela Light above Manrope body text." sizes="(max-width: 700px) 100vw, 66vw" /><figcaption className="meta">Canela Light for display, Manrope for everything else</figcaption></figure>
          <div className="sc-type-live" aria-label="Manrope at three weights">
            <p className="sc-type-big">Every home starts here</p>
            <p className="sc-type-mid">Thoughtfully designed spaces and property experiences.</p>
            <p className="meta">Manrope Light, Regular and SemiBold, live on this page</p>
          </div>
        </div>
      </Chapter>

      <section className="sc-chapter sc-cream sc-guide" aria-labelledby="sc-guide">
        <header className="grid-12 sc-head">
          <h2 id="sc-guide" className="sc-h2">Built for screens as well as signs.</h2>
          <p className="sc-intro">The guidelines run to 94 pages. Past the logo and colour, they define the tokens, spacing, layout, buttons and status tags a developer needs, so the website follows the same rules as the hoarding. Scroll across.</p>
        </header>
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role, jsx-a11y/no-noninteractive-tabindex -- A scrollable region must take keyboard focus so it can be scrolled with the arrow keys. */}
        <div className="sc-strip" role="region" aria-label="Pages from the Schlepp guidelines" tabIndex={0}>
          <ol>
            {sheets.map(([name, title]) => (
              <li key={name}><Pic name={name} alt={`Guideline page: ${title}.`} sizes="(max-width: 700px) 85vw, 44vw" /><span className="meta">{title}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <Chapter id="sc-world" title="In the world." tone="cream" intro="Photography, print, campaigns and objects. These are design presentations of how the system is meant to be used, not a record of a live rollout.">
        <div className="sc-plates">
          <h3 className="sc-h3">Photography</h3>
          <Row items={[['photo-building', 'A white residential building against a deep blue sky.']]} />
          <Row items={[['photo-interior', 'A warm bedroom with a carved headboard and natural light.'], ['photo-exterior', 'A white building with a palm and a clear sky.']]} />
          <p className="sc-note">Architecture for openness and light. Lifestyle for the everyday rituals of living, unstyled, with no arranged props.</p>

          <h3 className="sc-h3">Campaign</h3>
          <Row items={[['suite-green', 'An Evergreen panel with the Schlepp lockup and the brand pattern.'], ['suite-building', 'A curved residential building in warm light with the Schlepp lockup.'], ['suite-cream', 'A cream panel reading For the way you live.', 'Campaign suite']]} />
          <Row items={[['press-poster', 'An Evergreen poster reading Designed with everyday living in mind.'], ['press-building', 'A building photo with the Schlepp roundel in the sky.'], ['built-around-life', 'A Midnight poster reading Built around life. Everything else follows.'], ['built-building', 'A white building at dusk with the roundel in the corner.', 'Posters']]} />
          <Row items={[['wide-format', 'A brick-red wide-format panel reading Thoughtfully designed spaces and property experiences, beside a bedroom.', 'Wide format']]} />
          <Row items={[['environmental', 'A brick-red billboard by a street reading A place that feels ready for your next chapter.', 'Billboard'], ['development', 'A Midnight banner over a lit rooftop pool, reading Focus on Life.', 'Development marketing']]} />
          <Row items={[['logo-in-context', 'A building at dusk beside a Midnight panel reading Focus on Life.', 'Logo in context'], ['digital', 'Schlepp on an app icon, a browser tab and a social profile.', 'Digital surfaces']]} />
          <Row items={[['social-1', 'A sunny room with a large abstract painting and a Focus on Life badge.'], ['social-2', 'A dark bathroom with a Live Well sticker.'], ['social-3', 'A bedroom with a textured stone wall and a Focus on Life badge.', 'Social']]} />

          <h3 className="sc-h3">Print and paper</h3>
          <Row items={[['letterhead', 'A Schlepp letterhead in a dark presentation box.', 'Letterhead'], ['business-cards', 'A stack of Evergreen business cards on a dark surface.', 'Business cards']]} />
          <Row items={[['card-front', 'The front of the business card: the lockup on Evergreen with the pattern.'], ['letterhead-flat', 'The letterhead, flat, on cream with the roundel at the foot.', 'Stationery, flat']]} />
          <Row items={[['property-card', 'A brick-red PropertyCard for a resident.'], ['property-card-sleeve', 'The cream PropertyCard sleeve reading Your Property Card.'], ['welcome-note', 'An Evergreen welcome note with a bedroom photograph.', 'PropertyCard and welcome note']]} />
          <Row items={[['identification', 'Two staff identification cards on lanyards, in Evergreen and Midnight.', 'Identification'], ['seal', 'A red wax seal pressed with the Schlepp roundel on an envelope.', 'The seal']]} />
          <Row items={[['poster-hospitality', 'An Evergreen event poster with a portrait, for a webinar on hospitality.'], ['poster-invest', 'A cream event poster with a portrait, for a webinar on investing in real estate.', 'Event posters'], ['brochure', 'An open Schlepp brochure with a green welcome panel.', 'Brochure']]} />

          <h3 className="sc-h3">Signs and objects</h3>
          <Row items={[['signage', 'An Evergreen Schlepp sign on a black pole.', 'Signage'], ['roundel', 'A black enamel roundel pin reading Schlepp around the mark.', 'Roundel pin']]} />
          <Row items={[['pin-box', 'The mark as a pin in a blue box.'], ['pin-lapel', 'The mark as a gold pin on a green lapel.'], ['pin-orange', 'The mark as a cream pin on orange fabric.', 'Pins']]} />
          <Row items={[['cap', 'An Evergreen cap with the mark.'], ['tote-charm', 'A green tote with a mountain-shaped charm.'], ['keyring', 'Enamel keyrings reading Focus on Life and Live Well.', 'Everyday carry']]} />
          <Row items={[['tee', 'A cream tee with a small Schlepp script patch.'], ['shirt', 'A blue shirt with the roundel printed at the hem.'], ['sweatshirt', 'A sweatshirt printed with Focus on Life on the back.', 'Apparel']]} />
          <Row items={[['tote', 'A canvas Schlepp tote bag on a chrome chair.', 'Tote']]} />
        </div>
      </Chapter>

      <section className="sc-chapter sc-evergreen sc-close" aria-labelledby="sc-close">
        <header className="grid-12 sc-head">
          <h2 id="sc-close" className="sc-h2">One shape, four grounds, one action.</h2>
        </header>
        <ol className="grid-12 sc-threads">
          {threads.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}
        </ol>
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
