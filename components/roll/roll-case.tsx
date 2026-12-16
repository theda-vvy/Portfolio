/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { LinkArrow } from '@/components/link-arrow';
import { RollColourways, RollDetent, RollFilm, RollLoop, RollParts, type RollPart } from '@/components/roll/roll-interactive';

const base = '/projects/roll/';
const v3 = `${base}v3/`;

/** A still with a smaller variant for narrow screens. */
function Pic({ name, width, height, alt, sizes = '100vw', small = 960, eager = false }: { name: string; width: number; height: number; alt: string; sizes?: string; small?: number | null; eager?: boolean }) {
  const src = `${base}${name}.webp`;
  const lite = small && width > small ? `${base}${name}-${small}.webp` : null;
  return (
    <img
      src={lite ?? src}
      srcSet={lite ? `${lite} ${small}w, ${src} ${width}w` : undefined}
      sizes={lite ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
    />
  );
}

/** One of the After Effects films or transparent loops, exported for the web. */
function Film({ name, label, width = 720, height = 900, className, eager }: { name: string; label: string; width?: number; height?: number; className?: string; eager?: boolean }) {
  return <RollFilm src={`${v3}${name}.mp4`} poster={`${v3}${name}-poster.jpg`} width={width} height={height} label={label} className={className} eager={eager} />;
}

function Section({ title, children, id, tone = 'cloud', intro }: { title: string; children: ReactNode; id: string; tone?: 'cloud' | 'graphite'; intro?: ReactNode }) {
  return (
    <section className={`roll-chapter roll-${tone}`} aria-labelledby={id}>
      <header className="roll-chapter-head grid-12">
        <h2 id={id} className="roll-h2">{title}</h2>
        {intro && <p className="roll-intro">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

const films = [
  ['ae-m01-punch', 'The roller punching in close'],
  ['ae-m03-same-angle-three-states', 'One angle in three states: line, clear and finished'],
  ['ae-m07-drift', 'The clear shell drifting apart'],
  ['ae-m08-click-count', 'Turning through the detents'],
  ['ae-m10-dive-through', 'A dive between the ribs'],
  ['ae-m09-cascade', 'The line drawing cascading into the product'],
  ['ae-p2-details-4x5', 'From line drawing to finished detail'],
  ['ae-p3-dark-4x5', 'The parts coming together in the dark'],
  ['ae-p1-click-4x5', 'From the roller down to the mark'],
  ['ae-m02-light-to-ground', 'The glow flooding the ground orange'],
  ['ae-m04-roll-wipe', 'A roll wiping one frame into the next'],
  ['ae-m12-ground-cuts', 'Hard cuts between grounds on the beat'],
  ['ae-m05-wordmark-slide', 'The wordmark sliding in under the glow line'],
  ['ae-m06-type-on', 'The line “The details stay with you” typing on'],
  ['ae-m11-shrink-to-mark', 'The product shrinking to an orange dot'],
];

const colours = [
  { name: 'Graphite', hex: '#1C1C1E', share: 38 },
  { name: 'Cloud', hex: '#ECEBE6', share: 30 },
  { name: 'Fog', hex: '#D6D6D3', share: 12 },
  { name: 'Alu', hex: '#C8CACD', share: 10 },
  { name: 'Signal', hex: '#FF5A12', share: 10 },
];

const posts: [number, string][] = [
  [1, 'ROLL from above on Graphite'],
  [16, 'The port end on orange'],
  [17, 'The front of ROLL on orange'],
  [30, 'The port end on Graphite'],
  [25, 'The line drawing on Graphite'],
  [27, 'The line drawing on orange and white'],
  [32, 'The line drawing taken apart'],
  [40, 'ROLL from above, in line, on orange'],
  [37, 'A close crop of the roller on orange'],
  [28, 'The roller end with its orange dot'],
  [26, 'ROLL in Graphite with its cable'],
  [39, 'The front view in line on Graphite'],
];

const packs: [string, string][] = [
  ['pack-04-iso-dark', 'The box taken apart: sleeve, drawer, cradle and ROLL'],
  ['pack-03-drawer-open', 'The drawer open with ROLL in its cradle'],
  ['pack-09-reveal', 'ROLL lifted out on its orange ribbon'],
  ['pack-05-lid-deboss', 'The lid with ROLL debossed at full size'],
  ['pack-06-skeleton-side', 'The line drawing along the side of the box'],
  ['pack-07-flatlay', 'Sleeve, drawer and cradle laid flat'],
  ['pack-01-stack-black', 'Boxes stacked in black'],
  ['pack-02-pair-surface', 'Two boxes on a surface'],
  ['pack-08-duo-stack', 'Two boxes stacked'],
];

const gestures = [
  ['gesture-roll', 'Roll', 'Volume or brightness'],
  ['gesture-click', 'Click', 'Pause'],
  ['gesture-hold', 'Hold', 'Switch between music and light'],
  ['gesture-flick', 'Flick', 'Skip'],
];

const parts: RollPart[] = [
  { part: 'Roller', decision: '6063 aluminium, 16 mm radius, 24 flat lands, bead-blasted, with a polished chamfer ring', why: '24 lands give 24 detents a turn', image: { src: `${v3}macro-ribs-960.webp`, alt: 'The ribs of the roller.' } },
  { part: 'Body', decision: 'Stadium-shaped PC/ABS in Cloud with a soft-touch texture', why: 'A calm volume so the roller leads', image: { src: `${v3}macro-seam-960.webp`, alt: 'The body and its seam.' } },
  { part: 'Well', decision: '1.0 mm gap along the roller, 1.2 mm at the ends', why: 'One clean shadow line', image: { src: `${base}d-chamfer.webp`, alt: 'The roller end and chamfer in its well.' } },
  { part: 'Glow', decision: 'An opal light guide along the front lip. The lit length is the level', why: 'Feedback without a screen', image: { src: `${base}d-guide.webp`, alt: 'The opal light guide lit orange.' } },
  { part: 'Port', decision: 'An orange USB-C insert with gold contacts', why: 'The one detail in colour', image: { src: `${v3}macro-port-960.webp`, alt: 'The orange USB-C port.' } },
  { part: 'Status', decision: 'Two small LED clusters on the deck', why: 'State at a glance', image: { src: `${base}d-led.webp`, alt: 'Two LED clusters on the deck.' } },
];

const fixes = [
  {
    title: 'The roller would have gone through the desk.',
    body: 'My sketches drew a 20 mm-radius roller in an 18 mm base. It looked right on paper, but the roller reached below the bottom of the base, which means through the desk. I moved to a 22 mm base and a 16 mm-radius roller on an axis 21 mm up. Every other proportion follows from that.',
    image: { name: 'cut-end', width: 1200, height: 719, alt: 'ROLL from the end: the roller sits above the base on its raised axis.' },
  },
  {
    title: 'The ribs read as plastic.',
    body: 'The first renders looked like grooved plastic, not machined metal. I made the ribs shallower and the glow line wider, and the roller started to read as aluminium.',
    image: { name: 'v3/macro-ribs', width: 1600, height: 1200, alt: 'A close view of the shallow ribs and the glow line along the roller.' },
  },
  {
    title: 'You couldn’t see it turn.',
    body: 'In the first motion test a turning roller looked still, because every land is the same. I added an orange dot to each end face so a turn always reads.',
    image: { name: 'v3/macro-end', width: 1600, height: 1200, alt: 'The end face of the roller with its orange index dot.' },
  },
];

const gallery: [string, number, number, string][][] = [
  [['scene-night', 1600, 2000, 'ROLL at night, lit only by its glow.'], ['macro-seam', 1600, 1200, 'The body, its seam and the etched wordmark.'], ['scene-blinds', 1600, 2000, 'ROLL in light falling through blinds.']],
  [['mock-banner', 1600, 722, 'A wide ROLL banner with the product taken apart in line.'], ['scene-low', 1600, 2000, 'ROLL from a low angle at desk height.']],
  [['scene-rake-ribs', 1600, 2000, 'Raking light across the ribs.'], ['float-under', 1600, 1200, 'The underside, with its stadium-shaped foot.'], ['scene-morning', 1600, 2000, 'ROLL on a desk in hard morning light through a plant.']],
  [['studio-hero', 1600, 1200, 'ROLL in the studio.'], ['scene-rake-end', 1600, 2000, 'Raking light on the port end.'], ['float-clear', 1600, 1200, 'ROLL in a clear shell, floating.']],
];


const pillars = ['One gesture', 'Made to be touched', 'Light, not screens', 'Quietly connected'];

export function RollCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="roll">
      <div className="roll-progress" aria-hidden="true" />

      <section className="roll-hero roll-graphite" aria-labelledby="roll-title">
        <div className="grid-12 roll-hero-top">
          <p className="meta roll-hero-label"><a href="/work" className="roll-back"><span aria-hidden="true" className="roll-back-arrow"><LinkArrow /></span>All work</a></p>
          <h1 id="roll-title" className="roll-title">ROLL</h1>
          <div className="roll-hero-copy">
            <p className="roll-deck">A desk controller for music and light, with no screen. One aluminium roller you can find without looking.</p>
            <dl className="roll-block meta">
              <div><dt>Work</dt><dd>Product, brand, motion, website</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Status</dt><dd>Self-initiated concept</dd></div>
            </dl>
          </div>
        </div>
        <div className="grid-12 roll-hero-film"><Film name="ae-g1" label="ROLL drawn as a line, built from its parts and finished, in one 31-second film." width={1600} height={900} eager /></div>
      </section>

      <Section title="One roller, four gestures." id="roll-object" intro="Music and light usually sit behind a phone app, a grid of buttons or a remote. ROLL puts them under one control you can use without looking away from your work.">
        <div className="grid-12 roll-gesture-clips">
          {gestures.map(([name, label, note]) => <RollLoop key={name} name={name} label={label} note={note} />)}
        </div>
        <div className="roll-object">
          <div className="roll-object-hero"><Pic name="cut-hero" width={2000} height={1032} alt="ROLL in three-quarter view: a ribbed aluminium roller in a pale stadium-shaped base with an orange glow line." /></div>
          <figure className="roll-ortho">
            <div className="roll-ortho-frame">
              <span className="roll-dim roll-dim-x meta" aria-hidden="true"><i>160</i></span>
              <Pic name="cut-front" width={1600} height={425} alt="ROLL from the front, drawn to scale: 160 mm long and 37 mm high." />
              <span className="roll-dim roll-dim-y meta" aria-hidden="true"><i>37</i></span>
            </div>
            <figcaption className="meta"><span>160 × 64 × 37 mm, about the size of a glasses case</span></figcaption>
          </figure>
        </div>
      </Section>

      <Section title="Read by a finger, or by light." id="roll-details" intro="Each part had one job. This is what I chose and why.">
        <RollParts parts={parts} />
        <figure className="grid-12 roll-drawing">
          <Pic name="v3/exploded-labelled" width={1584} height={1200} alt="An exploded line drawing of ROLL in five layers, labelled: top shell, aluminium roller, light line, main board and LED strip, 1200 mAh cell, magnet and sensor, bottom shell, USB-C port and two LED state dots." />
        </figure>
        <div className="grid-12 roll-evolve">
          <RollColourways />
        </div>
      </Section>

      <Section title="What changed along the way." id="roll-fixes" intro="Three problems I found by building the product rather than drawing it, and how I fixed each one.">
        <ol className="roll-fixes">
          {fixes.map((fix) => (
            <li key={fix.title} className="grid-12 roll-fix">
              <div className="roll-fix-img"><Pic name={fix.image.name} width={fix.image.width} height={fix.image.height} alt={fix.image.alt} sizes="(max-width: 900px) 100vw, 50vw" /></div>
              <div className="roll-fix-copy">
                <h3 className="roll-h3">{fix.title}</h3>
                <p>{fix.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Inside." id="roll-inside" tone="graphite" intro="An encoder board and a hall-effect sensor sit under the roller, with the battery behind it. The whole product is one scripted 3D model, so every image, film and drawing comes from the same source.">
        <div className="grid-12 roll-pair">
          <Pic name="v3/float-opaque" width={1600} height={1200} alt="ROLL closed, floating over a grey ground." sizes="(max-width: 700px) 100vw, 50vw" />
          <Pic name="v3/float-plan" width={1600} height={1200} alt="ROLL with a clear shell: the roller, board, battery and light strip inside." sizes="(max-width: 700px) 100vw, 50vw" />
        </div>
        <div className="grid-12 roll-inside">
          <Film name="tr-skeleton-draw" label="The line drawing of every part drawing itself in, pulled apart." width={1080} height={1080} />
          <Film name="tr-assemble" label="The parts stacking together: base, board, roller and top." width={1080} height={1080} />
          <Film name="tr-clear-orbit" label="ROLL in a clear shell, turning." width={1080} height={1080} />
          <Film name="cover-skeleton-xray" label="ROLL as a turning line drawing." width={1080} height={1350} />
        </div>
      </Section>

      <Section title="Stay in it." id="roll-brand" intro="Every small change at a desk now goes through glass. ROLL is for people who build their day at a desk they care about, and the brand answers them with one idea: everything ROLL does protects the moment you’re in.">
        <div className="grid-12 roll-strategy">
          <ul className="roll-pillars">
            {pillars.map((pillar) => <li key={pillar}>{pillar}</li>)}
          </ul>
          <p className="roll-strategy-note">The voice is calm and tactile. The four gestures are its verbs, and “Stay in” stretches into a system of lines: stay in the chorus, the glow, the edit, the room.</p>
        </div>
        <div className="grid-12 roll-palette">
          <p className="sr-only">Palette: Graphite #1C1C1E, Cloud #ECEBE6, Fog #D6D6D3, Alu #C8CACD and Signal #FF5A12.</p>
          <div className="roll-bar" aria-hidden="true">
            {colours.map((colour) => <span key={colour.name} style={{ '--share': colour.share, background: colour.hex } as CSSProperties} data-name={colour.name}><i className="meta">{colour.name}<br />{colour.hex}</i></span>)}
          </div>
          <img className="roll-wordmark" src={`${base}wordmark-black.svg`} alt="The ROLL wordmark, set vertically." width={46} height={175} />
        </div>
      </Section>

      <section className="roll-chapter roll-graphite roll-brandwork" aria-label="Brand applications">
        <div className="grid-12 roll-posts">
          {posts.map(([no, alt]) => <Pic key={no} name={`v3/post-${no}`} width={1080} height={1350} small={640} alt={`ROLL poster: ${alt.toLowerCase()}.`} sizes="(max-width: 700px) 50vw, 25vw" />)}
        </div>
        <div className="grid-12 roll-mocks">
          <div className="roll-mock-full"><Pic name="v3/mock-billboard-dark" width={1600} height={1200} alt="A billboard in a hedge: ROLL on Graphite with the line Ribs you can feel in the dark." /></div>
          <div className="roll-mock-half"><Pic name="v3/mock-billboard-orange" width={1600} height={1200} alt="A billboard: the line drawing on orange with The details stay with you." sizes="(max-width: 700px) 100vw, 50vw" /></div>
          <div className="roll-mock-half"><Pic name="v3/mock-roadside" width={1600} height={1200} alt="Roadside posters at a bus stop." sizes="(max-width: 700px) 100vw, 50vw" /></div>
          <div className="roll-mock-full"><Pic name="v3/mock-triptych" width={1600} height={900} alt="Three posters side by side on a street at night." /></div>
          <div className="roll-mock-half"><Pic name="v3/mock-lightbox" width={1600} height={1067} alt="A lit poster box at night with the line drawing." sizes="(max-width: 700px) 100vw, 50vw" /></div>
          <div className="roll-mock-half"><Pic name="v3/mock-street" width={1600} height={1067} alt="A street poster with ROLL taken apart in line." sizes="(max-width: 700px) 100vw, 50vw" /></div>
          <div className="roll-mock-full"><Pic name="v3/mock-manual" width={1600} height={1200} alt="The ROLL Manual booklet on a sofa." /></div>
        </div>
        <header className="grid-12 roll-sub">
          <h3 className="roll-h3">Packaging</h3>
          <p>A slim sleeve-and-drawer box where ROLL itself is the only artwork. The line drawing runs along the sides, the top view is debossed on the lid, and a thin orange line under the cradle keeps the glow when ROLL is lifted out.</p>
        </header>
        <div className="grid-12 roll-pack">
          {packs.map(([name, alt]) => <Pic key={name} name={`v3/${name}`} width={1600} height={2000} alt={`ROLL packaging: ${alt.toLowerCase()}.`} sizes="(max-width: 700px) 100vw, 33vw" />)}
        </div>
      </section>

      <Section title="Hold, snap, hold." id="roll-motion" tone="graphite" intro="The films move the way the roller does. One beat is 12 frames, the length of a detent, and every cut lands on the beat.">
        <div className="grid-12 roll-films">
          {films.map(([name, label]) => <Film key={name} name={name} label={label} />)}
        </div>
      </Section>

      <Section title="The landing page." id="roll-web" intro="The page moves like the product. Scroll turns the roller and a line of orange light fills as you go. Drag the roller and it steps in 15° detents, 24 to a turn.">
        <div className="grid-12 roll-site">
          {[
            ['01-hero', 'the hero, with the product set into the ROLL wordmark.'],
            ['02-statement', 'Stay in it, with the product between the words.'],
            ['03-gestures', 'the four gestures, one at a time beside the product.'],
            ['04-inside', 'charging, with the product taken apart.'],
            ['05-detail', 'a close view of the light strip.'],
            ['06-desk', 'desk scenes in a dark carousel.'],
          ].map(([name, alt]) => <Pic key={name} name={`v3/site-${name}`} width={1600} height={1000} alt={`ROLL landing page: ${alt}`} sizes="(max-width: 700px) 100vw, 50vw" />)}
        </div>
        <div className="grid-12 roll-web">
          <div className="roll-web-demo"><RollDetent /></div>
          <p className="roll-web-note">The drag moment, rebuilt here. On the page it is the one place you can touch the product before you own it.</p>
        </div>
      </Section>

      <Section title="More of ROLL." id="roll-gallery">
        <div className="roll-gallery">
          {gallery.map((row, index) => (
            <div key={index} className="roll-gallery-row" style={{ gridTemplateColumns: row.map(([, w, h]) => `${(w / h).toFixed(3)}fr`).join(' ') }}>
              {row.map(([name, w, h, alt]) => <Pic key={name} name={`v3/${name}`} width={w} height={h} alt={alt} sizes="(max-width: 700px) 100vw, 40vw" />)}
            </div>
          ))}
        </div>
      </Section>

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
