/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { LinkArrow } from '@/components/link-arrow';
import { ExplodedView } from '@/components/exploded-view';
import { RollColourways, RollDetent, RollLoop, RollParts, type RollPart } from '@/components/roll/roll-interactive';

const base = '/projects/roll/';

/** A still with its 960px variant when one exists. */
function Pic({ name, width, height, alt, sizes = '100vw', eager = false }: { name: string; width: number; height: number; alt: string; sizes?: string; eager?: boolean }) {
  const src = `${base}${name}.webp`;
  const small = width > 960 ? `${base}${name}-960.webp` : null;
  return (
    <img
      src={small ?? src}
      srcSet={small ? `${small} 960w, ${src} ${width}w` : undefined}
      sizes={small ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
    />
  );
}

function Fig({ children, caption, className = '' }: { children: ReactNode; caption?: string; className?: string }) {
  return (
    <figure className={`roll-fig ${className}`}>
      {children}
      {caption && <figcaption className="meta">{caption}</figcaption>}
    </figure>
  );
}

function Chapter({ no, title, children, id, tone = 'cloud', intro }: { no: string; title: string; children: ReactNode; id: string; tone?: 'cloud' | 'graphite'; intro?: string }) {
  return (
    <section className={`roll-chapter roll-${tone}`} aria-labelledby={id}>
      <header className="roll-chapter-head grid-12">
        <p className="meta roll-chapter-no">{no}</p>
        <h2 id={id} className="roll-h2">{title}</h2>
        {intro && <p className="roll-intro">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

const parts: RollPart[] = [
  { part: 'Roller', decision: '6063 aluminium, 16 mm radius, 24 flat lands, bead-blasted, polished chamfer ring', why: '24 lands, 24 detents a turn', image: { src: `${base}d-groove.webp`, alt: 'Grooves on the roller.' } },
  { part: 'Body', decision: 'Stadium-shaped PC/ABS in Cloud, soft-touch texture', why: 'A calm volume so the roller leads', image: { src: `${base}d-seam.webp`, alt: 'The body with the etched wordmark.' } },
  { part: 'Well', decision: '1.0 mm gap along the roller, 1.2 mm at the ends', why: 'One clean shadow line', image: { src: `${base}d-chamfer.webp`, alt: 'The roller end and chamfer in its well.' } },
  { part: 'Glow', decision: 'Opal light guide along the front lip; the lit length is the level', why: 'Feedback without a screen', image: { src: `${base}d-guide.webp`, alt: 'The opal light guide lit orange.' } },
  { part: 'Port', decision: 'Orange stadium USB-C insert with gold contacts', why: 'The one detail in colour', image: { src: `${base}d-port.webp`, alt: 'The orange USB-C port.' } },
  { part: 'Status', decision: 'Two 7-hole LED clusters on the deck', why: 'State at a glance', image: { src: `${base}d-led.webp`, alt: 'Two LED clusters on the deck.' } },
];

const scenes = [
  ['scene-morning', 'Morning'],
  ['scene-blinds', 'Blinds'],
  ['scene-low', 'Low angle'],
  ['scene-rake-ribs', 'Ribs'],
  ['scene-rake-end', 'Port end'],
  ['scene-night', 'Night'],
];

const colours = [
  { name: 'Graphite', hex: '#1C1C1E', share: 38 },
  { name: 'Cloud', hex: '#ECEBE6', share: 30 },
  { name: 'Fog', hex: '#D6D6D3', share: 12 },
  { name: 'Alu', hex: '#C8CACD', share: 10 },
  { name: 'Signal', hex: '#FF5A12', share: 10 },
];

const loops = [
  ['loop-sweep', 'Sweep'],
  ['loop-turn', 'Turn'],
  ['loop-glow', 'Glow'],
  ['loop-orbit', 'Orbit'],
  ['loop-push', 'Push'],
  ['loop-xray', 'X-ray'],
];

const gestures = [
  ['gesture-roll', 'Roll', 'Volume or brightness'],
  ['gesture-click', 'Click', 'Pause'],
  ['gesture-hold', 'Hold', 'Music or light'],
  ['gesture-flick', 'Flick', 'Skip'],
];

const brand = [
  { name: 'post-1', alt: 'ROLL on Graphite', width: 900, height: 1125 },
  { name: 'post-16', alt: 'The port end on burnt orange', width: 900, height: 1125 },
  { name: 'post-25', alt: 'The skeleton line', width: 900, height: 1125 },
  { name: 'post-37', alt: 'A macro crop on burnt orange', width: 900, height: 1125 },
  { name: 'post-39', alt: 'The front view in line', width: 900, height: 1125 },
  { name: 'pack-iso-dark', alt: 'The packaging taken apart', width: 1400, height: 1750 },
];

export function RollCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="roll">
      <div className="roll-progress" aria-hidden="true" />

      <section className="roll-hero roll-graphite" aria-labelledby="roll-title">
        <div className="grid-12 roll-hero-grid">
          <div className="roll-hero-copy">
            <p className="meta roll-hero-label"><a href="/work" className="roll-back"><span aria-hidden="true" className="roll-back-arrow"><LinkArrow /></span>All work</a></p>
            <div>
              <h1 id="roll-title" className="roll-title">ROLL</h1>
              <p className="roll-deck">A screenless desk controller for music and light. One aluminium roller, under your hand.</p>
            </div>
            <dl className="roll-block meta">
              <div><dt>Work</dt><dd>Product, brand, motion, website</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Status</dt><dd>Concept</dd></div>
            </dl>
          </div>
          <div className="roll-hero-frame"><Pic name="scene-night" width={1080} height={1350} alt={project.cover.alt} sizes="(max-width: 900px) 100vw, 50vw" eager /></div>
        </div>
      </section>

      <Chapter no="01" title="Roll, click, hold, flick." id="roll-object" intro="Roll for volume or brightness. Click to pause. Hold to switch between music and light. Flick to skip.">
        <div className="roll-object">
          <div className="roll-object-hero"><Pic name="cut-hero" width={2000} height={1032} alt="ROLL in three-quarter view: a ribbed aluminium roller in a pale stadium-shaped base with an orange glow line." /></div>
          <figure className="roll-ortho">
            <div className="roll-ortho-frame">
              <span className="roll-dim roll-dim-x meta" aria-hidden="true"><i>160</i></span>
              <Pic name="cut-front" width={1600} height={425} alt="ROLL from the front, drawn to scale: 160 mm long and 37 mm high." />
              <span className="roll-dim roll-dim-y meta" aria-hidden="true"><i>37</i></span>
            </div>
            <figcaption className="meta"><span>Front elevation</span><span>160 × 64 × 37 mm</span></figcaption>
          </figure>
        </div>
      </Chapter>

      <Chapter no="02" title="Read by a finger, or by light." id="roll-details">
        <RollParts parts={parts} />
        <div className="grid-12 roll-evolve">
          <RollColourways />
        </div>
      </Chapter>

      <Chapter no="03" title="Inside." id="roll-inside" tone="graphite">
        <div className="grid-12 roll-xv">
          <ExplodedView layers={[
            { label: 'Closed', sentence: 'One calm volume. The roller is the only part you touch.', media: { src: `${base}explode-closed.webp`, width: 1080, height: 1080, alt: 'ROLL closed.' } },
            { label: 'Apart', sentence: 'Top shell, bottom shell, internals, roller and glow.', media: { src: `${base}explode-open.webp`, width: 1080, height: 1080, alt: 'ROLL with its layers pulled apart.' } },
            { label: 'Clear', sentence: 'An encoder board and hall-effect sensor under the roller, the cell behind it, Bluetooth LE 5.3.', media: { src: `${base}cut-clear.webp`, width: 1600, height: 825, alt: 'ROLL with a clear shell showing the board and light strip.' } },
          ]} />
        </div>
        <figure className="grid-12 roll-skeleton">
          <img src={`${base}skel-exploded.svg`} alt="An exploded isometric line drawing of ROLL traced from the 3D model." width={1600} height={2000} loading="lazy" decoding="async" />
        </figure>
      </Chapter>

      <Chapter no="04" title="On the desk." id="roll-desk">
        <div className="grid-12 roll-scenes">
          {scenes.map(([name, caption]) => (
            <Fig key={name} caption={caption}><Pic name={name} width={1080} height={1350} alt={`ROLL on a desk: ${caption.toLowerCase()}.`} sizes="(max-width: 700px) 50vw, 33vw" /></Fig>
          ))}
        </div>
      </Chapter>

      <Chapter no="05" title="Stay in it." id="roll-brand" tone="graphite">
        <div className="grid-12 roll-palette">
          <p className="sr-only">Palette: Graphite #1C1C1E, Cloud #ECEBE6, Fog #D6D6D3, Alu #C8CACD and Signal #FF5A12.</p>
          <div className="roll-bar" aria-hidden="true">
            {colours.map((colour) => <span key={colour.name} style={{ '--share': colour.share, background: colour.hex } as CSSProperties} data-name={colour.name}><i className="meta">{colour.name}<br />{colour.hex}</i></span>)}
          </div>
          <img className="roll-wordmark" src={`${base}wordmark-white.svg`} alt="The ROLL wordmark, set vertically." width={46} height={175} />
        </div>
        <div className="grid-12 roll-posts">
          {brand.map((item) => (
            <Fig key={item.name}><Pic name={item.name} width={item.width} height={item.height} alt={`ROLL: ${item.alt.toLowerCase()}.`} sizes="(max-width: 700px) 50vw, 33vw" /></Fig>
          ))}
        </div>
        <figure className="grid-12 roll-wide"><Pic name="mock-billboard" width={2000} height={1500} alt="ROLL billboard with the line Ribs you can feel in the dark." /></figure>
        <div className="grid-12 roll-pack">
          {[['pack-drawer', 'Drawer open'], ['pack-flatlay', 'Sleeve, drawer and cradle'], ['pack-reveal', 'Reveal']].map(([name, caption]) => (
            <Fig key={name} caption={caption}><Pic name={name} width={1000} height={1250} alt={`ROLL packaging: ${caption.toLowerCase()}.`} sizes="(max-width: 700px) 100vw, 33vw" /></Fig>
          ))}
        </div>
      </Chapter>

      <Chapter no="06" title="Hold, snap, hold." id="roll-motion" tone="graphite" intro="Every move follows the detent: a 12-frame beat, with hard cuts on the beat.">
        <div className="grid-12 roll-loops">
          {loops.map(([name, label]) => <RollLoop key={name} name={name} label={label} />)}
        </div>
      </Chapter>

      <Chapter no="07" title="Your scroll is the roll." id="roll-web" intro="The landing page moves like the product. Scroll turns the roller, a line of orange light fills as you go, and the roller steps in 15° detents when you drag it.">
        <div className="grid-12 roll-web">
          <div className="roll-web-demo">
            <RollDetent />
          </div>
          <div className="roll-web-details">
            {[1, 2, 3, 4].map((index) => (
              <Fig key={index}><Pic name={`web-detail-${index}`} width={1200} height={1200} alt="A close-up from the ROLL landing page's detail viewer." sizes="(max-width: 700px) 50vw, 25vw" /></Fig>
            ))}
          </div>
        </div>
        <div className="grid-12 roll-gesture-clips">
          {gestures.map(([name, label, note]) => <RollLoop key={name} name={name} label={label} note={note} />)}
        </div>
      </Chapter>

      <section className="roll-close roll-cloud" aria-label="Credits">
        <div className="grid-12">
          <p className="meta roll-credit">{project.credits.join(' · ')}</p>
          <a className="text-link roll-talk" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <a className="next-project" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
