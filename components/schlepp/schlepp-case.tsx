/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { schleppSizes } from '@/lib/schlepp-sizes';
import schleppAssets from '@/lib/project-assets/schlepp-updated.json';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { Loose } from '@/components/loose';
import { SchleppArms, SchleppConstruction, SchleppFamily, SchleppHeroLockup, SchleppLockup, SchleppReveal, type Arm } from '@/components/schlepp/schlepp-interactive';
import { SchleppEvolution } from '@/components/schlepp/schlepp-evolution';
import { schleppMark } from '@/lib/schlepp-marks';

const base = '/projects/schlepp/guide/';

/** The manual's own colours. */
const c = {
  evergreen: '#013E28', evergreen200: '#B4E4CB',
  midnight: '#111E57', midnight200: '#C6D6FF',
  brick: '#5B0808', brick200: '#FFC7C0',
  orange: '#F5411B', limestone: '#EFE4D2', cream: '#FFFAF3', ink: '#1D1F24',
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

function Chapter({ id, title, intro, at = 'left', tone = 'cream', label, children }: { id: string; title: string; intro?: ReactNode; at?: 'left' | 'middle' | 'right'; tone?: 'cream' | 'limestone'; label?: string; children: ReactNode }) {
  return (
    <section className={`sc-chapter sc-${tone}`} aria-labelledby={id}>
      <div data-at={at} className="sc-at">
        <SchleppReveal className="grid-12 sc-head">
          {label && <p className="sc-label meta">{label}</p>}
          <h2 id={id} className="sc-h2">{title}</h2>
          {intro && <p className="sc-intro">{intro}</p>}
        </SchleppReveal>
      </div>
      {children}
    </section>
  );
}

/** Pictures lying loosely on the page. Each is [file, alt text, how far it trails the scroll]; schlepp.css places them by order. */
function Scatter({ items, className }: { items: [string, string, number][]; className: string }) {
  return (
    <div className={`grid-12 sc-loose ${className}`}>
      {items.map(([name, alt, drift]) => (
        <div key={name} className="sc-loose-item" data-drift={drift}>
          <SchleppReveal as="figure" threshold={0.12} className="sc-plate"><Pic name={name} alt={alt} sizes="(max-width: 900px) 100vw, 60vw" /></SchleppReveal>
        </div>
      ))}
    </div>
  );
}

function Mark({ name, alt = '', className }: { name: string; alt?: string; className?: string }) {
  return <img className={className} src={`/projects/schlepp/marks/${name}.svg`} alt={alt} loading="lazy" decoding="async" />;
}

const arms: Arm[] = [
  { id: 'schlepp', name: 'Schlepp', field: 'Property', gives: 'A lifetime.', body: 'Homes to own and stay in, with the hard part of building them already done.', tagline: 'Focus on Life', ground: c.evergreen, text: c.cream, muted: c.evergreen200, lockup: { name: 'schlepp', mark: c.cream, word: c.cream } },
  { id: 'nook', name: 'The Nook', field: 'Hospitality', gives: 'Your time away.', body: 'A place to stay where everything is sorted before you arrive.', tagline: 'Focus on why you are here', ground: c.limestone, text: c.ink, muted: '#655c50', lockup: { name: 'nook', mark: c.orange, word: c.ink } },
  { id: 'loadways', name: 'Loadways', field: 'Building management', gives: 'The joy of owning it.', body: 'The building is looked after, so owning a home doesn’t turn into a second job.', tagline: 'Focus on what’s yours', ground: c.midnight, text: c.cream, muted: c.midnight200, lockup: { name: 'loadways', mark: c.cream, word: c.cream } },
  { id: 'dwelling', name: 'Dwelling', field: 'For residents', gives: 'Your day.', body: 'Still on its way. It has a colour and a line, and the logo will come with the product.', tagline: 'Focus on living', ground: c.brick, text: c.cream, muted: c.brick200 },
];

const palette: { name: string; hex: string; role: string; light?: boolean; ink?: boolean; share: number }[] = [
  { name: 'Evergreen', hex: '#013E28', role: 'Schlepp', share: 34 },
  { name: 'Cream', hex: '#FFFAF3', role: 'Pages', light: true, share: 24 },
  { name: 'Ink', hex: '#1D1F24', role: 'Text', share: 16 },
  { name: 'Clay', hex: '#D68C11', role: 'Warmth', ink: true, share: 12 },
  { name: 'Orange', hex: '#F5411B', role: 'Buttons', ink: true, share: 10 },
];

/** The family, at one height: Schlepp's mountain, then the two extensions it grew. */
const family: { name: string; role: string; ground: string; mark: string; text: string; kind: 'schlepp' | 'nook' | 'loadways' }[] = [
  { name: 'Schlepp', role: 'Property', ground: c.evergreen, mark: c.cream, text: c.cream, kind: 'schlepp' },
  { name: 'The Nook', role: 'Hospitality', ground: c.limestone, mark: c.orange, text: c.ink, kind: 'nook' },
  { name: 'Loadways', role: 'Building management', ground: c.midnight, mark: c.orange, text: c.cream, kind: 'loadways' },
];

export function SchleppCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="sc">
      <Loose />
      <div className="sc-progress" aria-hidden="true" />

      <section className="sc-hero" aria-labelledby="sc-title">
        <div className="grid-12 sc-hero-top">
          <p className="meta sc-hero-label"><a href="/work" className="sc-back"><span aria-hidden="true" className="sc-back-arrow"><LinkArrow /></span>All work</a></p>
          <h1 id="sc-title" className="sc-title"><SchleppHeroLockup /></h1>
          <div className="sc-hero-copy">
            <p className="sc-deck"><strong>Focus on Life.</strong> A Lagos property company that grew into hospitality and building management, and needed one identity to hold it all.</p>
            <dl className="sc-block meta">
              <div><dt>My part</dt><dd>Visual identity and guidelines</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>With</dt><dd>Boxless Studio</dd></div>
            </dl>
          </div>
        </div>
        <div className="sc-hero-image"><div className="sc-hero-frame">
          <img src={schleppAssets.header.src} alt="Wide Schlepp site hoarding reading Life Looks Better Here beside a warmly lit pool." width={schleppAssets.header.width} height={schleppAssets.header.height} loading="eager" fetchPriority="high" decoding="async" />
        </div></div>
      </section>

      <section className="sc-chapter sc-evergreen sc-name" aria-labelledby="sc-name">
        <SchleppReveal className="grid-12 sc-head">
          <h2 id="sc-name" className="sc-say">To schlepp is to carry something heavy, a long way.</h2>
          <p className="sc-intro">The founders named the company after the weight, then set out to take it off people. Building a home, waiting for it and keeping it running is a lot to carry. Schlepp carries it, so the people who live there can get on with living.</p>
        </SchleppReveal>
        <div className="sc-haul" aria-hidden="true"><span data-slide="-420"><svg viewBox={schleppMark.viewBox}><path d={schleppMark.d} /></svg></span></div>
        <SchleppReveal className="grid-12 sc-promise">
          <p className="sc-promise-note">Boxless Studio put the promise into three words.</p>
          <p className="sc-statement"><span>Focus</span> <span>on</span> <span>Life.</span></p>
        </SchleppReveal>
      </section>

      <Chapter id="sc-mark" title="From a roof to a mountain." at="right" intro="The first logo was made in 2023 for a brand that has now evolved from only developing homes to hosting guests and looking after buildings too. The logo no longer looked like the business. People knew the small roof above the letters, so I kept it and built the new mark from it.">
        <SchleppEvolution />
        <div className="grid-12 sc-mark"><SchleppConstruction /></div>
        <SchleppReveal className="grid-12 sc-meaning">
          <div><p className="sc-meaning-big">A mountain,</p><p>because it feels solid and lasting, the way people want a building to feel.</p></div>
          <div><p className="sc-meaning-big">and a path through it,</p><p>because that is what a property company does: opening up land so people can live on it.</p></div>
        </SchleppReveal>
        <div className="grid-12 sc-lockups">
          <div data-drift="-30"><Mark name="logo" alt="The Schlepp logo in cream on Evergreen." /></div>
          <div data-drift="50"><Mark name="logo-boxed" alt="The Schlepp logo with the mountain in a box, on limestone." /></div>
          <div data-drift="30"><Mark name="mark" alt="The mountain alone, in ink on orange." /></div>
          <div data-drift="-40"><Mark name="logo-accent" alt="The Schlepp name with a small mountain sitting on the e, on Midnight." /></div>
          <div data-drift="60"><Mark name="mark-boxed" alt="The mountain in a box, on brick red." /></div>
          <p>It works at any size, down to the small mountain on the e, close to where the old roof used to be.</p>
        </div>
      </Chapter>

      <Chapter id="sc-family" title="Each brand gives something back." tone="limestone" intro="Schlepp also runs The Nook and Loadways, and Dwelling is on its way. Each one takes a different load off, and says so in its own version of the same line.">
        <div className="grid-12 sc-family-arms"><SchleppArms arms={arms} /></div>
        <SchleppReveal className="grid-12 sc-family-copy">
          <p>The Nook and Loadways logos were first drawn with thin lines. Beside Schlepp’s solid mountain, they looked like they belonged to another company. I redrew them as solid shapes with the same weight.</p>
        </SchleppReveal>
        <div className="grid-12"><SchleppFamily items={family} /></div>
      </Chapter>

      <section className="sc-chapter sc-orange sc-nook" aria-labelledby="sc-nook">
        <SchleppReveal className="grid-12 sc-head">
          <h2 id="sc-nook" className="sc-arm-title"><SchleppLockup name="nook" mark={c.cream} word={c.cream} label="The Nook" /></h2>
          <p className="sc-intro">The arch is a doorway, and also a person standing in it. The Nook is the friendliest of the four, so it is the only one allowed this much orange.</p>
        </SchleppReveal>
        <Scatter className="sc-nook-shots" items={[
          ['nook-keycard', 'Two hands holding an orange Nook key card in its sleeve, in a hotel room.', -40],
          ['nook-poster', 'A Nook poster reading Room for one more in orange.', 60],
          ['nook-room', 'A guest room with a small Nook card on the bed.', -30],
          ['nook-sticker', 'An orange Nook sticker reading quietly yours on a kitchen cabinet.', 50],
          ['nook-badges', 'Six Nook badges, among them quietly yours, stay a while and welcome to The Nook.', -30],
          ['nook-hangers', 'Two door hangers reading Please do not disturb and Ready to be cleaned.', 40],
          ['nook-pin', 'A small orange Nook pin on a pale collar.', -50],
        ]} />
      </section>

      <section className="sc-chapter sc-midnight sc-loadways" aria-labelledby="sc-loadways">
        <SchleppReveal className="grid-12 sc-head">
          <h2 id="sc-loadways" className="sc-arm-title"><SchleppLockup name="loadways" mark={c.orange} word={c.cream} label="Loadways" /></h2>
          <p className="sc-intro">The ring is the daily round of running a building. The line through it is the standard it is kept to. On midnight blue the orange is easy to find, which helps when something needs fixing.</p>
        </SchleppReveal>
        <Scatter className="sc-loadways-shots" items={[
          ['loadways-sign', 'A Midnight Loadways wayfinding sign for the plant room, beside a dark door.', -40],
          ['loadways-plate', 'A Midnight Loadways asset tag with a QR code, fixed to a piece of plant equipment.', 60],
        ]} />
      </section>

      <Chapter id="sc-colour" title="Told apart by colour." at="middle" intro="You know which brand you are with by its background. Orange does the same job on all of them: it marks what you can press or act on. The rest is in a 94-page guide, from type and layout to buttons and badges.">
        <SchleppReveal className="sc-palette-wrap">
          <ul className="sc-bar">
            {palette.map((colour, index) => (
              <li key={colour.name} style={{ '--c': colour.hex, '--share': colour.share, '--i': index } as CSSProperties} className={colour.light ? 'is-light' : colour.ink ? 'is-ink' : undefined}>
                <span className="sc-bar-name">{colour.name}</span>
                <span className="sc-bar-hex meta">{colour.role}<br />{colour.hex}</span>
              </li>
            ))}
          </ul>
        </SchleppReveal>
        <div className="grid-12 sc-sheets">
          <div data-drift="-30"><Pic name="sheet-18" alt="Guideline page: every approved logo and background combination." sizes="(max-width: 900px) 90vw, 58vw" /></div>
          <div data-drift="60"><Pic name="sheet-41" alt="Guideline page: stickers and badges." sizes="(max-width: 900px) 80vw, 50vw" /></div>
          <div data-drift="-20"><Pic name="sheet-28" alt="Guideline page: contrast scores for every colour pair." sizes="(max-width: 900px) 80vw, 42vw" /></div>
        </div>
      </Chapter>

      <Chapter id="sc-world" title="On the street." intro="Some of it has to be read from a moving car, so each one says a single thing and leaves the rest to the building.">
        <Scatter className="sc-world-shots" items={[
          ['development', 'A Midnight banner over a lit rooftop pool, reading Focus on Life.', -30],
          ['built-around-life', 'A Midnight poster reading Built around life. Everything else follows.', 50],
          ['environmental', 'A brick-red billboard by a street reading A place that feels ready for your next chapter.', -30],
          ['press-poster', 'An Evergreen poster reading Designed with everyday living in mind.', 40],
          ['signage', 'An Evergreen Schlepp sign on a black pole.', -40],
          ['wide-format', 'A brick-red banner beside a bright bedroom, reading Thoughtfully designed spaces and property experiences.', -30],
        ]} />
      </Chapter>

      <Chapter id="sc-photos" title="The home first, then the life in it." at="right" tone="limestone" intro="The photographs stay close to how a place feels: the light at the end of the day, water nobody has touched yet, a bed someone has just made. One line is usually enough.">
        <Scatter className="sc-photo-shots" items={[
          ['focus-life', 'A still pool under palm trees with the words Focus on Life.', -40],
          ['focus-family', 'A white apartment building against a clear sky with the words Focus on Family.', 70],
          ['tower', 'A curved apartment building in warm evening light, stamped with the Schlepp roundel.', -40],
          ['dusk', 'A white apartment building at dusk with the Focus on Life badge.', 60],
          ['story-bed', 'A made bed with the Focus on Life badge in Midnight.', -20],
          ['story-bath', 'A bathroom with the Live Well badge.', 50],
          ['story-games', 'A games room with a pool table and the Focus on Life badge in brick red.', -20],
        ]} />
      </Chapter>

      <Chapter id="sc-hand" title="In the hand, at the door." intro="An owner’s card, a welcome note, a wax seal. The small things people are handed should feel as considered as the home they come with.">
        <Scatter className="sc-hand-shots" items={[
          ['id-cards', 'Two staff cards hanging from lanyards, one Evergreen and one Midnight.', -30],
          ['staff', 'A staff card design with a portrait above an Evergreen panel.', 50],
          ['business-cards', 'A stack of Evergreen business cards on a dark surface.', -30],
          ['webinar-property', 'A cream webinar poster reading Why you should invest in Real Estate in Nigeria.', -20],
          ['webinar-hospitality', 'An Evergreen webinar poster reading Hospitality and everything you need to know.', 40],
          ['welcome-note', 'The Evergreen cover of a welcome note, with a photograph of a bedroom.', -50],
          ['brochure', 'A folded welcome note lying open, with the badges inside.', -30],
          ['property-card', 'A brick-red PropertyCard for a resident.', 60],
          ['seal', 'A red wax seal pressed with the Schlepp roundel on an envelope.', -30],
          ['letterhead', 'A Schlepp letterhead in a dark presentation box.', 50],
        ]} />
      </Chapter>

      <section className="sc-chapter sc-midnight" aria-labelledby="sc-keep">
        <SchleppReveal className="grid-12 sc-head">
          <h2 id="sc-keep" className="sc-h2">Small enough to keep.</h2>
          <p className="sc-intro">Where the logo would feel stiff, these step in: four badges for a key, a tee, the inside of a door. The script is the only place the name is drawn by hand.</p>
        </SchleppReveal>
        <SchleppReveal className="grid-12 sc-badges" threshold={0.15}>
          <div data-drift="-30"><Mark name="badge-script" alt="The Schlepp name drawn by hand in gold on brick red." /></div>
          <div data-drift="50"><Mark name="badge-focus" alt="An Evergreen arch badge reading Focus on Life above the mountain." /></div>
          <div data-drift="30"><Mark name="badge-live-well" alt="A waving cream ribbon badge reading Live Well." /></div>
          <div data-drift="-50" className="sc-badge-roundel"><Mark name="badge-roundel" alt="A gold roundel with Schlepp repeated around the mountain." /><Mark name="badge-roundel" /></div>
        </SchleppReveal>
        <Scatter className="sc-object-shots" items={[
          ['sweatshirt', 'A sweatshirt printed with Focus on Life on the back.', -40],
          ['tee', 'A cream tee with a small Schlepp script patch.', 50],
          ['keyring', 'Enamel keyrings reading Focus on Life and Live Well.', -20],
          ['pin-orange', 'The mark as a cream pin on orange fabric.', 40],
          ['tote-chair', 'A canvas Schlepp tote standing on a black leather chair.', -40],
          ['cap', 'An Evergreen cap with the mark.', 50],
          ['pin-lapel', 'The mark as a gold pin on a green lapel.', -30],
          ['tote-charm', 'A green tote with a mountain-shaped charm.', 40],
          ['pin-box', 'The mark as a pin in a blue box.', -40],
          ['roundel', 'A black enamel roundel pin reading Schlepp around the mark.', 30],
        ]} />
      </section>

      <section className="sc-chapter sc-evergreen sc-close" aria-labelledby="sc-close">
        <div className="grid-12 sc-credit">
          <h2 id="sc-close" className="sc-h2">The people behind it.</h2>
          <dl className="sc-people">
            {project.credits.map((credit) => { const [name, part] = credit.split(' · '); return <div key={credit}><dt>{name}</dt><dd>{part}</dd></div>; })}
          </dl>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} />}
    </main>
  );
}
