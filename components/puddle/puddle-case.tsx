/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { pcWordmark } from '@/lib/puddle-vectors';
import { LinkArrow } from '@/components/link-arrow';
import { ClipDefs, ForecastBoard, Grounds, Land, MaskWindow, OpenSign, PatternBoard, Pic, PoseBook, Wordmark } from '@/components/puddle/puddle-interactive';

/**
 * Each chapter is two columns: a short note that stays put on the left, and one thing to look at or play with on the right.
 * Only the approved artwork is shown. The bright library sits on light grounds and the on-blue library on cobalt.
 */
function Chapter({ id, num, title, note, tone, children }: { id: string; num: string; title: string; note: ReactNode; tone?: 'cobalt' | 'paper'; children: ReactNode }) {
  return (
    <section className={`pc-chapter${tone ? ` pc-${tone}` : ''}`} aria-labelledby={id}>
      <Land className="grid-12 pc-chapter-grid">
        <header className="pc-side">
          <p className="pc-num meta pc-in">{num}</p>
          <h2 id={id} className="pc-h2 pc-in">{title}</h2>
          <div className="pc-note pc-in">{note}</div>
        </header>
        <div className="pc-main pc-in">{children}</div>
      </Land>
    </section>
  );
}

const blue = (group: string, name: string) => `il-blue/${group}/${name}`;

const forecasts = [
  { weather: 'Drizzle', line: 'Rain again? Brilliant.', art: blue('01-everyday', '03-brolly-weather'), alt: 'Puddle under a big orange brolly in the rain.' },
  { weather: 'Downpour', line: '90% chance of biscuits.', art: blue('01-everyday', '04-puddle-in-a-puddle'), alt: 'Puddle sitting happily in a puddle.' },
  { weather: 'Sea fret', line: 'Kettle’s on. Come in.', art: blue('01-everyday', '01-brew-break'), alt: 'Puddle sitting down with a hot drink.' },
  { weather: 'Grey all day', line: 'Proper butter. Slow bakes.', art: blue('01-everyday', '08-by-the-oven'), alt: 'Puddle dozing beside a warm oven.' },
];

const pose = (group: string, file: string, name: string, alt: string) => ({ file: `il/${group}/${file}`, name, alt });
const poseSets = [
  { name: 'Everyday', poses: [
    pose('01-everyday', '01-brew-break', 'Brew break', 'Puddle sitting with a takeaway cup.'),
    pose('01-everyday', '03-brolly-weather', 'Brolly weather', 'Puddle under an orange brolly in the rain.'),
    pose('01-everyday', '04-puddle-in-a-puddle', 'Puddle in a puddle', 'Puddle sitting in a blue puddle.'),
    pose('01-everyday', '05-big-hug', 'Big hug', 'Puddle hugging a croissant, with hearts.'),
    pose('01-everyday', '07-edies-recipes', 'Edie’s recipes', 'Puddle reading a recipe card.'),
    pose('01-everyday', '08-by-the-oven', 'By the oven', 'Puddle dozing by a warm oven.'),
  ] },
  { name: 'Signature', poses: [
    pose('02-signature', '01-squeeze', 'Squeeze', 'Puddle squeezing a croissant under her wing, with a heart.'),
    pose('02-signature', '02-spotted', 'Spotted', 'Puddle running towards a croissant on the floor.'),
    pose('02-signature', '03-dunk', 'Dunk', 'Puddle dunking a pastry into a cup on a stool.'),
    pose('02-signature', '04-stomp', 'Stomp', 'Puddle stomping in the rain with a croissant tucked under her wing.'),
    pose('02-signature', '05-outcold', 'Out cold', 'Puddle asleep, her wellies kicked off.'),
    pose('02-signature', '06-notsharing', 'Not sharing', 'Puddle walking off with a bag marked Mine.'),
  ] },
  { name: 'Expressions', poses: [
    pose('03-character', '08-expr-hello', 'Hello', 'Puddle waving hello.'),
    pose('03-character', '09-expr-quack', 'Quack', 'Puddle quacking.'),
    pose('03-character', '10-expr-delighted', 'Delighted', 'Puddle delighted.'),
    pose('03-character', '11-expr-shy', 'Shy', 'Puddle being shy.'),
    pose('03-character', '12-expr-snoozing', 'Snoozing', 'Puddle snoozing.'),
    pose('03-character', '14-expr-curious', 'Curious', 'Puddle curious.'),
  ] },
];

const swatches = [
  { name: 'Cobalt', hex: '#031494', role: 'Anchor', ink: '#FFF7E6', blue: true },
  { name: 'Cream', hex: '#FFF7E6', role: 'Support', ink: '#031494' },
  { name: 'Marmalade', hex: '#F26A2E', role: 'Her beak', ink: '#FFF7E6' },
  { name: 'Welly Yellow', hex: '#F5C330', role: 'Her boots', ink: '#031494' },
  { name: 'Mint', hex: '#E6F4D4', role: 'Soft ground', ink: '#031494' },
  { name: 'Pink', hex: '#FDE1DA', role: 'Soft ground', ink: '#031494' },
  { name: 'Sky', hex: '#DCE7FC', role: 'Soft ground', ink: '#031494' },
];

const patterns = [
  { key: 'lamination', name: 'Lamination' },
  { key: 'crumb-field', name: 'Crumb Field' },
  { key: 'tea-towel', name: 'Tea Towel' },
  { key: 'plait', name: 'Plait' },
];
const colourways = [
  { key: 'cobalt-on-cream', name: 'Cobalt on cream' },
  { key: 'cream-on-cobalt', name: 'Cream on cobalt' },
  { key: 'cobalt-on-mint', name: 'Cobalt on mint' },
  { key: 'marmalade-on-pink', name: 'Marmalade on pink' },
];

const masks = [
  { key: 'croissant', name: 'Croissant', ratio: 1.845 },
  { key: 'cinnamon-swirl', name: 'Cinnamon swirl', ratio: 1.001 },
  { key: 'victoria-sponge', name: 'Victoria sponge', ratio: 1.889 },
  { key: 'pain-au-chocolat', name: 'Pain au chocolat', ratio: 2.413 },
  { key: 'lemon-drizzle-loaf', name: 'Lemon drizzle loaf', ratio: 1.373 },
  { key: 'ginger-parkin', name: 'Ginger parkin', ratio: 1.155 },
  { key: 'sea-salt-cookie', name: 'Sea salt cookie', ratio: 1.013 },
  { key: 'flat-white', name: 'Flat white', ratio: 2.121 },
];

const phones = [
  { name: 'web/m-hero', alt: 'Mobile hero: Rain again? Brilliant., with Puddle on Welly Yellow.' },
  { name: 'web/m-counter-added', alt: 'Mobile counter with three items in the bag.' },
  { name: 'web/m-done', alt: 'Mobile confirmation: See you soon, Edie.' },
];

/* The close: mockups only, in a calm three-column rhythm. */
const uses: { name: string; alt: string; caption: string; wide?: boolean }[] = [
  { name: 'mock/billboard-mockup-12-final', alt: 'Cobalt billboard on a street wall: Waiting in the rain? We’d have brought biscuits.', caption: 'Billboard', wide: true },
  { name: 'mock/instagram-post-17', alt: 'Two printed menus, cream and pink, with Puddle by the oven and on her swing.', caption: 'Menus' },
  { name: 'mock/frame-33', alt: 'A croissant cropped in a pastry mask on cobalt.', caption: 'Pastry mask' },
  { name: 'mock/frame-34', alt: 'A shop window reading 90% chance of biscuits, with a man walking past.', caption: 'Shop window' },
  { name: 'mock/03-oversize-t-shirt', alt: 'A cobalt T-shirt printed with a cream baguette shape.', caption: 'Tee' },
  { name: 'mock/instagram-post-18', alt: 'Milk poured into coffee with the wordmark and a cream plait border.', caption: 'Plait pattern' },
  { name: 'mock/frame-35', alt: 'Sky blue post reading Cookies for bad weather, with a cream and cobalt pastry box.', caption: 'Pastry box' },
];

export function PuddleCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="pc">
      <ClipDefs />
      <section className="pc-hero" aria-labelledby="pc-title">
        <div className="grid-12 pc-hero-grid">
          <p className="meta pc-hero-back"><a href="/work" className="pc-back"><span aria-hidden="true" className="pc-back-arrow"><LinkArrow /></span>All work</a></p>
          <div className="pc-hero-text">
            <p className="pc-tags meta"><span className="pc-tag">Concept</span>Self-initiated brand identity</p>
            {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Inline vector wordmark labelled as one image. */}
            <h1 id="pc-title" className="pc-title"><span role="img" aria-label="Puddle & Crumb"><Wordmark vectors={pcWordmark} className="pc-wordmark" /></span></h1>
            <p className="pc-hero-line">Rain again? Brilliant.</p>
            <p className="pc-lede">An identity for a family bakery in Whitby, where it rains a lot. The idea: bad weather is the best reason to go out for a pastry.</p>
          </div>
          <figure className="pc-hero-art">
            <Pic name="il/04-website/hero-stomp" alt="Puddle stomping through a puddle in her yellow wellies, a croissant tucked under her wing." sizes="(max-width: 900px) 50vw, 22vw" loading="eager" />
          </figure>
          <dl className="pc-facts">
            <div><dt className="meta">Type</dt><dd>Self-initiated concept</dd></div>
            <div><dt className="meta">Scope</dt><dd>Strategy, identity, mascot, patterns, website</dd></div>
            <div><dt className="meta">Idea</dt><dd>Biscuit Weather</dd></div>
          </dl>
        </div>
      </section>

      <Chapter id="pc-idea" num="01" title="Biscuit Weather" tone="cobalt" note={<p>Wet days empty a seaside high street. I turned the forecast into the invitation. Pick the weather.</p>}>
        <ForecastBoard items={forecasts} />
      </Chapter>

      <Chapter id="pc-puddle" num="02" title="Puddle" note={<p>A duck in yellow wellies who loves the rain. Crayon line, wings never hands, and there’s nearly always a pastry.</p>}>
        <PoseBook sets={poseSets} />
      </Chapter>

      <Chapter id="pc-colour" num="03" title="Colour" tone="paper" note={<p>Cobalt and cream, with the accents taken from her beak and boots. On cobalt, she switches to her on-blue artwork.</p>}>
        <Grounds swatches={swatches} art={{ light: 'il/01-everyday/05-big-hug', blue: blue('01-everyday', '05-big-hug'), alt: 'Puddle hugging a croissant.' }} />
      </Chapter>

      <Chapter id="pc-patterns" num="04" title="Patterns" note={<p>Four patterns from the craft of baking, each in four colourways. Puddle never appears in them.</p>}>
        <PatternBoard patterns={patterns} colourways={colourways} />
      </Chapter>

      <Chapter id="pc-masks" num="05" title="Pastry masks" tone="paper" note={<p>Eight bake shapes for cropping photography.</p>}>
        <MaskWindow masks={masks} fill="/projects/puddle-and-crumb/web/placeholder-croissant.webp" />
      </Chapter>

      <Chapter id="pc-site" num="06" title="Website" note={<p>Order ahead, collect by the yellow wellies. The hut opens and closes with the clock.</p>}>
        <OpenSign />
        <ul className="pc-phones">
          {phones.map(item => <li key={item.name}><div className="pc-phone"><Pic name={item.name} alt={item.alt} sizes="(max-width: 700px) 30vw, 16vw" /></div></li>)}
        </ul>
      </Chapter>

      <section className="pc-uses" aria-labelledby="pc-use">
        <Land className="grid-12">
          <header className="pc-uses-head pc-in">
            <p className="pc-num meta">07</p>
            <h2 id="pc-use" className="pc-h2">Out in Whitby</h2>
            <p className="meta">Mockups. The photography is placeholder.</p>
          </header>
        </Land>
        <Land as="ul" className="grid-12 pc-uses-grid">
          {uses.map(item => (
            <li key={item.name} className="pc-in" data-wide={item.wide || undefined}>
              <figure>
                <Pic name={item.name} alt={item.alt} sizes={item.wide ? '(max-width: 700px) 92vw, 90vw' : '(max-width: 700px) 92vw, 30vw'} />
                <figcaption className="meta">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </Land>
        <Land className="grid-12 pc-end">
          <p className="pc-in">{project.projectStatus}</p>
          <a className="pc-cta pc-in" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </Land>
      </section>

      {next && next.slug !== project.slug && <a className="next-project pc-next" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
