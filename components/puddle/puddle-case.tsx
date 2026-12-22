/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Each inline drawing is one labelled image. */
import type { ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { pcWordmark } from '@/lib/puddle-vectors';
import { puddleArt, puddleDefs } from '@/lib/puddle-art';
import { LinkArrow } from '@/components/link-arrow';
import { ClipDefs, Drip, ForecastBoard, Grounds, Land, Live, MaskWindow, OpenSign, PatternStage, PasteUp, PhoneStory, Pic, PoseBook, Street, WeatherMain, Wordmark } from '@/components/puddle/puddle-interactive';
import type { Weather } from '@/components/puddle/puddle-interactive';

/** One of the original crayon drawings, inline, so its parts can move. */
function Art({ k, label }: { k: string; label: string }) {
  const art = puddleArt[k];
  return <svg className="pc-art" viewBox={art.vb} role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: art.svg }} />;
}

/**
 * Each chapter is two columns: a short note that stays put on the left, and one thing to look at or play with on the right.
 * Only the approved artwork is shown. The bright library sits on light grounds and the on-blue library on cobalt.
 */
function Chapter({ id, num, title, note, tone, children }: { id: string; num: string; title: string; note: ReactNode; tone?: 'cobalt' | 'paper'; children: ReactNode }) {
  return (
    <section className={`pc-chapter${tone ? ` pc-${tone}` : ''}`} aria-labelledby={id}>
      <Drip />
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

const forecasts: { weather: Weather; label: string; line: string; art: string; alt: string }[] = [
  { weather: 'drizzle', label: 'Drizzle', line: 'Rain again? Brilliant.', art: 'blue/03-brolly-weather', alt: 'Puddle under a big orange brolly, rain running off it.' },
  { weather: 'downpour', label: 'Downpour', line: '90% chance of biscuits.', art: 'blue/04-puddle-in-a-puddle', alt: 'Puddle sitting happily in a puddle as it ripples.' },
  { weather: 'fret', label: 'Sea fret', line: 'Kettle’s on. Come in.', art: 'blue/01-brew-break', alt: 'Puddle sitting down with a steaming drink.' },
  { weather: 'grey', label: 'Grey all day', line: 'Proper butter. Slow bakes.', art: 'blue/08-by-the-oven', alt: 'Puddle dozing beside a warm oven.' },
];

const pose = (file: string, name: string, alt: string) => ({ file: `light/${file}`, name, alt });
const poseSets = [
  { name: 'Everyday', poses: [
    pose('01-brew-break', 'Brew break', 'Puddle with a steaming takeaway cup.'),
    pose('03-brolly-weather', 'Brolly weather', 'Puddle under an orange brolly in the rain.'),
    pose('04-puddle-in-a-puddle', 'Puddle in a puddle', 'Puddle sitting in a rippling puddle.'),
    pose('05-big-hug', 'Big hug', 'Puddle hugging a croissant, with hearts.'),
    pose('07-edies-recipes', 'Edie’s recipes', 'Puddle reading a recipe card.'),
    pose('08-by-the-oven', 'By the oven', 'Puddle dozing by a flickering oven.'),
  ] },
  { name: 'Signature', poses: [
    pose('01-squeeze', 'Squeeze', 'Puddle squeezing a croissant under her wing, with hearts.'),
    pose('02-spotted', 'Spotted', 'Puddle running towards a croissant on the floor.'),
    pose('03-dunk', 'Dunk', 'Puddle dunking a pastry into a steaming cup.'),
    pose('04-stomp', 'Stomp', 'Puddle stomping in the rain with a croissant tucked under her wing.'),
    pose('05-outcold', 'Out cold', 'Puddle asleep, her wellies kicked off.'),
    pose('06-notsharing', 'Not sharing', 'Puddle walking off with a bag marked Mine.'),
  ] },
  { name: 'Expressions', poses: [
    pose('08-expr-hello', 'Hello', 'Puddle saying hello.'),
    pose('09-expr-quack', 'Quack', 'Puddle quacking.'),
    pose('10-expr-delighted', 'Delighted', 'Puddle delighted, with a heart.'),
    pose('11-expr-shy', 'Shy', 'Puddle being shy.'),
    pose('12-expr-snoozing', 'Snoozing', 'Puddle snoozing.'),
    pose('14-expr-curious', 'Curious', 'Puddle curious.'),
  ] },
];

const swatches = [
  { name: 'Cobalt', hex: '#031494', ink: '#FFF7E6', blue: true },
  { name: 'Cream', hex: '#FFF7E6', ink: '#031494' },
  { name: 'Marmalade', hex: '#F26A2E', ink: '#FFF7E6' },
  { name: 'Welly Yellow', hex: '#F5C330', ink: '#031494' },
  { name: 'Mint', hex: '#E6F4D4', ink: '#031494' },
  { name: 'Pink', hex: '#FDE1DA', ink: '#031494' },
  { name: 'Sky', hex: '#DCE7FC', ink: '#031494' },
];

const patterns = [
  { key: 'lamination', name: 'Lamination', note: 'Folded like croissant dough.' },
  { key: 'crumb-field', name: 'Crumb Field', note: 'Move through the crumbs.' },
  { key: 'tea-towel', name: 'Tea Towel', note: 'Woven, then shaken out.' },
  { key: 'plait', name: 'Plait', note: 'Braided strand by strand.' },
];
const colourways = [
  { key: 'cobalt-on-cream', name: 'Cobalt on cream', ground: '#FFF7E6', ink: '#031494' },
  { key: 'cream-on-cobalt', name: 'Cream on cobalt', ground: '#031494', ink: '#FFF7E6' },
  { key: 'cobalt-on-mint', name: 'Cobalt on mint', ground: '#E6F4D4', ink: '#031494' },
  { key: 'marmalade-on-pink', name: 'Marmalade on pink', ground: '#FDE1DA', ink: '#F26A2E' },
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

/* The close: the mockups, passed one by one. */
const uses: { name: string; alt: string; caption: string; shape: 'wide' | 'tall' | 'square'; kind?: 'billboard' | 'tee' | 'box' | 'window' | 'post' }[] = [
  { name: 'mock/billboard-mockup-12-final', alt: 'Cobalt billboard on a street wall: Waiting in the rain? We’d have brought biscuits.', caption: 'Billboard', shape: 'wide', kind: 'billboard' },
  { name: 'mock/frame-34', alt: 'A shop window reading 90% chance of biscuits, with a man walking past.', caption: 'Shop window', shape: 'tall', kind: 'window' },
  { name: 'mock/instagram-post-17', alt: 'Two printed menus, cream and pink, with Puddle by the oven and on her swing.', caption: 'Menus', shape: 'tall', kind: 'post' },
  { name: 'mock/frame-33', alt: 'A croissant cropped in a pastry mask on cobalt.', caption: 'Pastry mask', shape: 'tall', kind: 'post' },
  { name: 'mock/03-oversize-t-shirt', alt: 'A cobalt T-shirt printed with a cream baguette shape.', caption: 'Tee', shape: 'square', kind: 'tee' },
  { name: 'mock/instagram-post-18', alt: 'Milk poured into coffee with the wordmark and a cream plait border.', caption: 'Plait pattern', shape: 'tall', kind: 'post' },
  { name: 'mock/frame-35', alt: 'Sky blue post reading Cookies for bad weather, with a cream and cobalt pastry box.', caption: 'Pastry box', shape: 'tall', kind: 'box' },
];

export function PuddleCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <WeatherMain>
      <ClipDefs filters={puddleDefs} />
      <section className="pc-hero" aria-labelledby="pc-title">
        <div className="grid-12 pc-hero-grid">
          <p className="meta pc-hero-back"><a href="/work" className="pc-back"><span aria-hidden="true" className="pc-back-arrow"><LinkArrow /></span>All work</a></p>
          <div className="pc-hero-text">
            <p className="pc-tags meta"><span className="pc-tag">Concept</span>Self-initiated brand identity</p>
            <h1 id="pc-title" className="pc-title"><span role="img" aria-label="Puddle & Crumb"><Wordmark vectors={pcWordmark} className="pc-wordmark" /></span></h1>
            <p className="pc-hero-line">Rain again? Brilliant.</p>
            <p className="pc-lede">An identity for a family bakery in Whitby, where it rains a lot. The idea: bad weather is the best reason to go out for a pastry.</p>
          </div>
          <Live className="pc-hero-art">
            <span className="pc-fog" aria-hidden="true" />
            <Art k="web/hero-dash" label="Puddle dashing through the rain in her yellow wellies, a croissant tucked under her wing." />
          </Live>
          <dl className="pc-facts">
            <div><dt className="meta">Type</dt><dd>Self-initiated concept</dd></div>
            <div><dt className="meta">Scope</dt><dd>Strategy, identity, mascot, patterns, website</dd></div>
            <div><dt className="meta">Idea</dt><dd>Biscuit Weather</dd></div>
          </dl>
        </div>
      </section>

      <Chapter id="pc-idea" num="01" title="Biscuit Weather" tone="cobalt" note={<p>Wet days empty a seaside high street. I turned the forecast into the invitation. Pick the weather; it follows you down the page.</p>}>
        <ForecastBoard items={forecasts.map(item => ({ weather: item.weather, label: item.label, line: item.line, art: <Art k={item.art} label={item.alt} /> }))} />
      </Chapter>

      <Chapter id="pc-puddle" num="02" title="Puddle" note={<p>A duck in yellow wellies who loves the rain. Wings, never hands, and nearly always a pastry. Hover one to see her act.</p>}>
        <PoseBook sets={poseSets.map(set => ({ name: set.name, poses: set.poses.map(item => ({ name: item.name, art: <Art k={item.file} label={item.alt} /> })) }))} />
      </Chapter>

      <Chapter id="pc-colour" num="03" title="Colour" tone="paper" note={<p>Cobalt and cream, with the accents taken from her beak and boots. On cobalt, she switches to her on-blue artwork.</p>}>
        <Grounds swatches={swatches} light={<Art k="light/05-big-hug" label="Puddle hugging a croissant." />} blue={<Art k="blue/05-big-hug" label="Puddle hugging a croissant, on-blue artwork." />} />
      </Chapter>

      <Chapter id="pc-patterns" num="04" title="Patterns" note={<p>Four patterns from the craft of baking, each in four colourways. Puddle never appears in them.</p>}>
        <PatternStage patterns={patterns} colourways={colourways} />
      </Chapter>

      <Chapter id="pc-masks" num="05" title="Pastry masks" tone="paper" note={<p>Eight bake shapes for cropping photography.</p>}>
        <MaskWindow masks={masks} fill="/projects/puddle-and-crumb/web/placeholder-croissant.webp" />
      </Chapter>

      <Chapter id="pc-site" num="06" title="Website" note={<p>Order ahead, collect by the yellow wellies. The hut opens and closes with the clock.</p>}>
        <OpenSign />
        <PhoneStory />
      </Chapter>

      <section className="pc-uses" aria-labelledby="pc-use">
        <Drip />
        <Land className="grid-12">
          <header className="pc-uses-head pc-in">
            <p className="pc-num meta">07</p>
            <h2 id="pc-use" className="pc-h2">Out in Whitby</h2>
            <p className="meta">Mockups. The photography is placeholder.</p>
          </header>
        </Land>
        <Street>
          {uses.map(item => (
            <figure key={item.name} className="pc-use" data-shape={item.shape} data-kind={item.kind}>
              <div className="pc-use-frame"><Pic name={item.name} alt={item.alt} sizes={item.shape === 'wide' ? '(max-width: 1000px) 92vw, 70vw' : '(max-width: 1000px) 92vw, 32vw'} />{item.kind === 'billboard' && <PasteUp />}</div>
              <figcaption className="meta">{item.caption}</figcaption>
            </figure>
          ))}
        </Street>
        <Land className="grid-12 pc-end">
          <p className="pc-in">{project.projectStatus}</p>
          <a className="pc-cta pc-in" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </Land>
      </section>

      {next && next.slug !== project.slug && <a className="next-project pc-next" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </WeatherMain>
  );
}
