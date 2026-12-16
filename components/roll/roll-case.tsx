/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { LinkArrow } from '@/components/link-arrow';
import { ExplodedView } from '@/components/exploded-view';
import { RollColourways, RollDetent, RollLoop, RollParts, type RollPart } from '@/components/roll/roll-interactive';

const base = '/projects/roll/';

/** A still with its 960px variant when one exists. */
function Pic({ name, width, height, alt, sizes = '100vw', eager = false, className }: { name: string; width: number; height: number; alt: string; sizes?: string; eager?: boolean; className?: string }) {
  const src = `${base}${name}.webp`;
  const small = width > 960 ? `${base}${name}-960.webp` : null;
  return (
    <img
      className={className}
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

function Fig({ children, no, caption, className = '' }: { children: ReactNode; no?: string; caption?: string; className?: string }) {
  return (
    <figure className={`roll-fig ${className}`}>
      {children}
      {(no || caption) && <figcaption className="meta">{no && <span>Fig. {no}</span>}{caption && <span>{caption}</span>}</figcaption>}
    </figure>
  );
}

function Chapter({ no, label, title, children, id, tone = 'cloud' }: { no: string; label: string; title: string; children: ReactNode; id: string; tone?: 'cloud' | 'graphite' }) {
  return (
    <section className={`roll-chapter roll-${tone}`} aria-labelledby={id}>
      <header className="roll-chapter-head grid-12">
        <p className="meta meta-upper roll-chapter-no"><span>{no}</span><span>{label}</span></p>
        <h2 id={id} className="roll-h2">{title}</h2>
      </header>
      {children}
    </section>
  );
}

const rules = [
  ['Soft monolith', 'One calm volume, corner radii of 10 to 16 mm, no visible screws.'],
  ['Base and insert', 'A tray holds the one part you touch, with a visible shadow gap.'],
  ['Texture is the hero', 'Ribs, perforation, knit or bead-blast on the surface your hand meets.'],
  ['90/10 colour', 'Neutrals (Cloud, Fog, Alu, Graphite) plus one accent.'],
  ['Honest micro-detail', 'An orange USB-C, pogo pins, LED dots, tiny etched type.'],
  ['Light as material', 'A warm glow from a seam, never a screen.'],
  ['Material contrast', 'Matte plastic against bead-blasted aluminium.'],
  ['Presentation', 'Pale seamless backdrop, soft top light, a 3/4 hero plus macro crops.'],
];

const ideas = [
  { name: 'ROLL', note: 'A roller controller', kept: true, chosen: true },
  { name: 'PUCK', note: 'A charging stack', kept: true },
  { name: 'NOTE', note: 'A key synth', kept: true },
  { name: 'HUSH', note: 'A sleep-sound object', kept: true },
  { name: 'GRAM', note: 'A scale. Too flat to carry texture.' },
  { name: 'POD', note: 'An earbud case. Too generic.' },
];

const gestures = [
  ['Roll', 'Volume or brightness'],
  ['Click', 'Pause'],
  ['Hold 2 s', 'Switch music and light'],
  ['Flick', 'Skip'],
];

const sheets = [
  ['00', 'Design DNA', 'The eight rules, drawn from the six references'],
  ['01', 'Ideation', 'The 16 ideas, roughed fast at the same scale'],
  ['02', 'Concept generation', 'The four picks pushed into real objects'],
  ['03', 'Concept development', 'ROLL’s stadium base, the roller well and the gestures'],
  ['04', 'Refinement', 'Proportions, the glow seam, the port end'],
];

const parts: RollPart[] = [
  { part: 'Roller', decision: '6063 aluminium, 16 mm radius × 116 mm, 24 flat lands between 0.55 mm grooves, bead-blasted, polished 1 mm chamfer ring', why: '24 lands = 24 detents per turn, felt in the fingertip', image: { src: `${base}d-groove.webp`, alt: 'Grooves on the roller.' } },
  { part: 'Body', decision: 'Stadium-shaped PC/ABS in Cloud #ECEBE6, spark-eroded soft-touch texture, 22 mm base', why: 'The calm volume that lets the roller be the hero', image: { src: `${base}d-seam.webp`, alt: 'The body with the etched wordmark.' } },
  { part: 'Well', decision: '1.0 mm gap along the roller, 1.2 mm at the ends', why: 'A clean shadow line: the base-and-insert rule', image: { src: `${base}d-chamfer.webp`, alt: 'The roller end and chamfer in its well.' } },
  { part: 'Glow', decision: 'Opal light guide forming the well’s front lip; the lit length is the level, fading over the last 8 mm', why: 'Feedback you notice without reading', image: { src: `${base}d-guide.webp`, alt: 'The opal light guide lit orange.' } },
  { part: 'Port end', decision: 'Signal-orange stadium USB-C insert (#F2651C) with gold contacts', why: 'The one honest detail in colour', image: { src: `${base}d-port.webp`, alt: 'The orange USB-C port.' } },
  { part: 'Status', decision: 'Two 7-hole LED clusters on the deck', why: 'State without a display', image: { src: `${base}d-led.webp`, alt: 'Two LED clusters on the deck.' } },
];

const scenes = [
  ['scene-blinds', 'Blinds'],
  ['scene-low', 'Low angle'],
  ['scene-morning', 'Window light through a plant'],
  ['scene-rake-ribs', 'Raking light on the ribs'],
  ['scene-rake-end', 'Raking light on the end'],
  ['scene-night', 'Night, lit only by the glow'],
];

const colours = [
  { name: 'Graphite', hex: '#1C1C1E', share: 38 },
  { name: 'Cloud', hex: '#ECEBE6', share: 30 },
  { name: 'Fog', hex: '#D6D6D3', share: 12 },
  { name: 'Alu', hex: '#C8CACD', share: 10 },
  { name: 'Signal', hex: '#FF5A12', share: 10 },
];

const loops = [
  ['loop-sweep', 'Sweep', 'A strip of light grazes along the ribs'],
  ['loop-turn', 'Turn', 'Four detents up, four down, index dot in view'],
  ['loop-glow', 'Glow', 'Only the light line and LEDs in the dark'],
  ['loop-orbit', 'Orbit', 'Highlights travel along the roller'],
  ['loop-push', 'Push', 'A slow dolly into the port'],
  ['loop-xray', 'X-ray', 'The shell clears to show the board, cell and light strip'],
];

const thread = {
  columns: ['Product', 'Motion', 'Brand', 'Packaging', 'Website'],
  rows: [
    { feature: 'The roll', cells: ['24 lands, 24 detents a turn', '12-frame beat: hold, snap, hold', 'The four gestures are the verbs', '', 'Scroll is the roll; drag in 15° detents'] },
    { feature: 'The glow', cells: ['Opal guide; lit length is the level', 'Glow loop, light line only', 'Signal, the only colour', 'An orange line under the seam', 'Progress line and the Reserve button'] },
    { feature: 'The line', cells: ['Traced from the model’s own edges', 'Skeleton and x-ray pieces', 'Posters and patterns', 'Skeleton on the sides, top view debossed 1:1', 'Skeleton explains what is inside'] },
  ],
};

export function RollCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="roll">
      <div className="roll-progress" aria-hidden="true" />

      {/* Opening: one cinematic frame, the title block beside it. */}
      <section className="roll-hero roll-graphite" aria-labelledby="roll-title">
        <div className="grid-12 roll-hero-grid">
          <div className="roll-hero-copy">
            <p className="meta meta-upper roll-hero-label"><a href="/work" className="roll-back"><span aria-hidden="true" className="roll-back-arrow"><LinkArrow /></span>All work</a><span>Case study / {project.number}</span></p>
            <h1 id="roll-title" className="roll-title">ROLL</h1>
            <p className="roll-deck">A screenless desk controller: one ribbed aluminium roller for music and light, built so you never leave your work to adjust the room.</p>
            <dl className="roll-block meta">
              <div><dt>Role</dt><dd>Concept, industrial design, CGI direction, brand, motion, UX</dd></div>
              <div><dt>Scope</dt><dd>Product concept and CMF · 3D build and look-dev · campaign imagery · brand · packaging · motion · website UX and build</dd></div>
              <div><dt>Tools</dt><dd>Blender 5 (Cycles), pipeline scripted in Python · After Effects · Figma · Claude as production partner</dd></div>
              <div><dt>Dates</dt><dd>16–22 Nov 2026</dd></div>
              <div><dt>Status</dt><dd>Self-initiated concept</dd></div>
            </dl>
          </div>
          <Fig no="01" caption="Night desk, lit only by the glow" className="roll-hero-fig">
            <div className="roll-hero-frame"><Pic name="scene-night" width={1080} height={1350} alt={project.cover.alt} sizes="(max-width: 900px) 100vw, 50vw" eager /></div>
          </Fig>
        </div>
        <p className="roll-tagline grid-12"><span>Stay in it.</span></p>
      </section>

      {/* At a glance: the output, counted. */}
      <section className="roll-glance roll-cloud" aria-labelledby="roll-glance-title">
        <div className="grid-12">
          <h2 id="roll-glance-title" className="meta meta-upper roll-kicker">At a glance · about a week</h2>
          <p className="roll-lead">I took ROLL from a page of reference objects to a fully rendered product, a brand, a motion system and a landing page in about a week. Every part grows from three things on the object itself: the roll, the glow and the line.</p>
          <dl className="roll-counts">
            {[['5', 'Sketch sheets'], ['4', 'Product builds'], ['70+', 'Transparent renders'], ['22', 'Scenes'], ['31', 'Brand posts'], ['11', 'Mockups'], ['9', 'Packaging finals'], ['6', 'Web loops'], ['16', 'After Effects pieces'], ['1', 'Landing page']].map(([value, label]) => (
              <div key={label}><dt className="meta">{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {/* The thread: three features of the object. */}
      <section className="roll-thread roll-graphite" aria-labelledby="roll-thread-title">
        <div className="grid-12">
          <p className="meta meta-upper roll-kicker">The thread</p>
          <h2 id="roll-thread-title" className="roll-h2 roll-thread-title">Three features of the object became the whole system.</h2>
        </div>
        <div className="grid-12 roll-thread-cols">
          <RollLoop name="loop-turn" label="The roll" note="24 lands you roll in detents" />
          <RollLoop name="loop-glow" label="The glow" note="A seam that glows signal orange" />
          <figure className="roll-loop">
            <img src={`${base}skel-top.svg`} alt="ROLL from above as a line drawing traced from the 3D model." width={1600} height={2000} loading="lazy" decoding="async" className="roll-skel" />
            <figcaption className="meta"><span>The line</span><span>A shape clean enough to draw as one line</span></figcaption>
          </figure>
        </div>
      </section>

      <Chapter no="01" label="The idea" title="The interaction is the form." id="roll-idea">
        <div className="grid-12 roll-text">
          <p>ROLL started as a family, <em>Tactile Objects</em>, not as a product. I collected six reference objects and decoded what they shared into eight rules.</p>
        </div>
        <ol className="grid-12 roll-rules">
          {rules.map(([title, body], index) => (
            <li key={title}><span className="meta">R{index + 1}</span><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
        <div className="grid-12 roll-funnel">
          <p className="meta meta-upper roll-funnel-label">16 ideas sketched → 4 kept → 1 chosen</p>
          <ul className="roll-ideas">
            {ideas.map((idea) => (
              <li key={idea.name} data-kept={!!idea.kept} data-chosen={!!idea.chosen}><strong>{idea.name}</strong><span className="meta">{idea.note}</span></li>
            ))}
          </ul>
          <p className="roll-funnel-copy">ROLL won because the interaction <em>is</em> the form. A roller explains itself the moment you touch it, it carries the texture rule better than anything else on the list, and it answers a real annoyance. Every small change at a desk now goes through glass: unlock, find the app, drag, lose the thought.</p>
          <dl className="roll-gestures">
            {gestures.map(([gesture, action]) => <div key={gesture}><dt className="meta meta-upper">{gesture}</dt><dd>{action}</dd></div>)}
          </dl>
        </div>
      </Chapter>

      <Chapter no="02" label="Sketches" title="On paper, the roller went through the desk." id="roll-sketch">
        <div className="grid-12 roll-sketch">
          <ol className="roll-sheets">
            {sheets.map(([no, name, settled]) => <li key={no}><span className="meta">Sheet {no}</span><strong>{name}</strong><span>{settled}</span></li>)}
          </ol>
          <figure className="roll-fig roll-lesson">
            <svg viewBox="0 0 520 300" aria-labelledby="roll-lesson-title">
              <title id="roll-lesson-title">End view. Sketch: a 20 mm-radius roller in an 18 mm base reaches below the desk. Build 01: a 16 mm roller on an axis 21 mm up in a 22 mm base clears it.</title>
              <g className="ls-desk"><line x1="10" y1="250" x2="510" y2="250" /></g>
              <g transform="translate(130 0)">
                <rect x="-64" y="214" width="128" height="36" rx="14" className="ls-base" />
                <circle cx="0" cy="214" r="40" className="ls-roller ls-bad" />
                <line x1="-44" y1="254" x2="44" y2="254" className="ls-clash" />
                <text x="0" y="285" className="ls-t">Sketch: r 20 in an 18 mm base</text>
                <text x="0" y="150" className="ls-t ls-red">Through the desk</text>
              </g>
              <g transform="translate(390 0)">
                <rect x="-64" y="206" width="128" height="44" rx="14" className="ls-base" />
                <circle cx="0" cy="208" r="32" className="ls-roller" />
                <line x1="84" y1="208" x2="84" y2="250" className="ls-dim" />
                <text x="92" y="233" className="ls-t ls-l">21</text>
                <text x="0" y="285" className="ls-t">Build 01: r 16, axis 21 up, 22 mm base</text>
              </g>
            </svg>
            <figcaption className="meta"><span>Fig. 02</span><span>End view, redrawn from the numbers at 2 px to 1 mm</span></figcaption>
          </figure>
          <p className="roll-sketch-copy">The thinking lives in a five-sheet paper sketchbook. The sketches drew a 20 mm-radius roller in an 18 mm base, which looked right on paper but would have pushed the roller through the desk. The fix came in build 01: a 22 mm base and a 16 mm-radius roller on an axis 21 mm up. That set every proportion that followed.</p>
        </div>
      </Chapter>

      <Chapter no="03" label="Details and product design" title="Read by a finger or by light, never by a screen." id="roll-product">
        <div className="roll-object">
          <div className="roll-object-hero"><Pic name="cut-hero" width={2000} height={1032} alt="ROLL in three-quarter view: a ribbed aluminium roller in a pale stadium-shaped base with an orange glow line." /></div>
          <figure className="roll-ortho">
            <div className="roll-ortho-frame">
              <span className="roll-dim roll-dim-x meta" aria-hidden="true"><i>160</i></span>
              <Pic name="cut-front" width={1600} height={425} alt="ROLL from the front, drawn to scale: 160 mm long and 37 mm high." />
              <span className="roll-dim roll-dim-y meta" aria-hidden="true"><i>37</i></span>
            </div>
            <figcaption className="meta"><span>Fig. 03 · Front elevation, dimensions in mm</span><span>160 × 64 × 37 mm, about the size of a glasses case and heavy enough to stay where you put it</span></figcaption>
          </figure>
        </div>
        <RollParts parts={parts} />
        <div className="grid-12 roll-evolve">
          <p className="roll-evolve-copy">The detail kept evolving after the model was “done”. Build 02 made the ribs shallower and the glow line wider, because the first renders read as grooved plastic rather than machined metal. The first motion pass added an orange index dot to each roller end face, because a turning roller needs a reference point to show that it turned. Three colourways followed.</p>
          <RollColourways />
        </div>
      </Chapter>

      <Chapter no="04" label="The build" title="A scripted pipeline, not a hand-modelled file." id="roll-build" tone="graphite">
        <div className="grid-12 roll-text">
          <p>Every change to a dimension in the brief rebuilt the whole product, its materials and every shot. Build 04 is 94 objects in five layers: top shell, bottom shell, internals, roller and glow.</p>
        </div>
        <ol className="grid-12 roll-steps">
          <li><Fig caption="Look-dev pass 1"><Pic name="lookdev-01" width={800} height={600} alt="An early look-dev render of ROLL on a pale ground." /></Fig><h3>Blockout</h3><p>1 unit = 1 mm, from the dimensions. Moving parts carry their own axis, so the roller can actually turn.</p></li>
          <li><Fig caption="Look-dev pass 3"><Pic name="lookdev-03" width={800} height={600} alt="A later look-dev render with refined materials." /></Fig><h3>Look-dev</h3><p>Bead-blast as fine noise in the roughness, turned rings on the end faces, the opal guide, soft-touch plastic, gold contacts.</p></li>
          <li><Fig caption="Build 03 studio hero"><Pic name="build03-hero" width={1600} height={1200} alt="The build 03 studio hero render of ROLL." sizes="(max-width: 900px) 100vw, 33vw" /></Fig><h3>Shots</h3><p>A studio hero and four macros, then six 1:1 detail crops. One command builds and renders any set of shots.</p></li>
        </ol>
        <div className="grid-12 roll-xv">
          <ExplodedView caption="Build 04 · 94 objects" layers={[
            { label: 'Closed', sentence: 'One calm volume. The roller is the only part you touch.', media: { src: `${base}explode-closed.webp`, width: 1080, height: 1080, alt: 'ROLL closed.' } },
            { label: 'Layers apart', sentence: 'Top shell, bottom shell, internals, roller and glow, each its own layer in the build.', media: { src: `${base}explode-open.webp`, width: 1080, height: 1080, alt: 'ROLL with its layers pulled apart vertically.' } },
            { label: 'See-through', sentence: 'The same model drives cutouts, scenes, x-ray views, packaging art and motion frames, so the brand never drifts from the product.', media: { src: `${base}cut-clear.webp`, width: 1600, height: 825, alt: 'ROLL with a clear shell showing the board and light strip.' } },
          ]} />
        </div>
        <Fig no="04" caption="Skeleton drawing traced from the model: visible lines strong, hidden lines faint" className="grid-12 roll-skeleton">
          <img src={`${base}skel-exploded.svg`} alt="An exploded isometric line drawing of ROLL traced from the 3D model." width={1600} height={2000} loading="lazy" decoding="async" />
        </Fig>
      </Chapter>

      <Chapter no="05" label="Expressions" title="Each world taught the brand something." id="roll-expressions">
        <div className="grid-12 roll-text">
          <p>Once the object was right, I put it into different worlds to find out what it is. I reviewed every round as a CGI artist would, asking whether the hero wins on contrast, whether the light has a source, whether anything is grounded and whether the colour is earned, and fixed it in the next round.</p>
        </div>
        <div className="grid-12 roll-compare">
          <Fig caption="Studio · holds up close, but a catalogue, not a brand"><Pic name="build03-hero" width={1600} height={1200} alt="ROLL in the pale studio set." sizes="(max-width: 900px) 100vw, 40vw" /></Fig>
          <span className="roll-arrow" aria-hidden="true"><LinkArrow /></span>
          <Fig caption="Desk · hard light, deep shadow, orange the only colour that survives"><Pic name="scene-morning" width={1080} height={1350} alt="ROLL on a real desk in hard window light through a plant." sizes="(max-width: 900px) 100vw, 30vw" /></Fig>
        </div>
        <div className="grid-12 roll-scenes">
          <p className="meta meta-upper roll-scenes-label">The photographic rule · six desk scenes</p>
          {scenes.map(([name, caption], index) => (
            <Fig key={name} no={`05.${index + 1}`} caption={caption} className="roll-scene" ><Pic name={name} width={1080} height={1350} alt={`ROLL desk scene: ${caption.toLowerCase()}.`} sizes="(max-width: 700px) 50vw, 33vw" /></Fig>
          ))}
        </div>
        <ol className="grid-12 roll-progression">
          <li><Fig caption="Orbit v1"><Pic name="orbit-v1" width={1080} height={1350} alt="ROLL floating among accent spheres." sizes="(max-width: 700px) 100vw, 33vw" /></Fig><p>The spheres read as balloons.</p></li>
          <li><Fig caption="Orbit v2"><Pic name="orbit-v2" width={1080} height={1350} alt="ROLL among twelve materials on crinkled foil." sizes="(max-width: 700px) 100vw, 33vw" /></Fig><p>Too many hero materials competed with the product. A lesson in restraint.</p></li>
          <li><Fig caption="Soft goods"><Pic name="soft-hero" width={1080} height={1350} alt="ROLL with felt, cork and a moulded-pulp tray." sizes="(max-width: 700px) 100vw, 33vw" /></Fig><p>The pulp tray became the packaging idea, and the light design became the campaign look.</p></li>
        </ol>
        <div className="roll-lenses">
          <div className="grid-12">
            <p className="meta meta-upper roll-kicker">Extreme lenses · 10 to 300 mm</p>
            <p className="roll-lenses-copy">Graphic crops for posters, where the roller becomes architecture.</p>
          </div>
          <div className="grid-12 roll-lens-row">
            {[['persp-canyon', 'Canyon · 10 mm'], ['persp-worm', 'Worm’s eye · 10 mm'], ['persp-dive', 'Dive · 14 mm'], ['persp-tumble', 'Tumble · 14 mm']].map(([name, caption]) => (
              <Fig key={name} caption={caption}><Pic name={name} width={1200} height={1200} alt={`ROLL through an extreme lens: ${caption}.`} sizes="(max-width: 700px) 50vw, 25vw" /></Fig>
            ))}
          </div>
        </div>
      </Chapter>

      <Chapter no="06" label="Brand" title="The product’s own rules, said out loud." id="roll-brand" tone="graphite">
        <div className="grid-12 roll-brand-intro">
          <p className="roll-brand-line">Stay in it.</p>
          <p className="roll-brand-copy">The strategy started from one insight: every small change at a desk now goes through glass. The audience is people who build their day at a desk they care about. The idea that answers them is <em>Stay in it</em>, because everything ROLL does protects the moment you’re in.</p>
          <ul className="roll-pillars meta meta-upper">{['One gesture', 'Made to be touched', 'Light, not screens', 'Quietly connected'].map((pillar) => <li key={pillar}>{pillar}</li>)}</ul>
        </div>
        <div className="grid-12 roll-palette">
          <p className="sr-only">The 90/10 palette: Graphite #1C1C1E, Cloud #ECEBE6, Fog #D6D6D3 and Alu #C8CACD, with Signal #FF5A12 reserved for the glow and one action.</p>
          <div className="roll-bar" aria-hidden="true">
            {colours.map((colour) => <span key={colour.name} style={{ '--share': colour.share, background: colour.hex } as CSSProperties} data-name={colour.name}><i className="meta">{colour.name}<br />{colour.hex}</i></span>)}
          </div>
          <img className="roll-wordmark" src={`${base}wordmark-white.svg`} alt="The ROLL wordmark, set vertically." width={46} height={175} />
          <p className="meta roll-palette-note">ROLL set vertically, small and top-left, like a label on equipment. Signal is reserved for the glow and one action.</p>
        </div>
        <div className="grid-12 roll-posts">
          {[['post-1', 'Graphite ground'], ['post-16', 'Burnt-orange ground'], ['post-25', 'The skeleton line'], ['post-27', 'Exploded, on orange'], ['post-37', 'Macro crop'], ['post-39', 'Front view']].map(([name, caption]) => (
            <Fig key={name} caption={caption}><Pic name={name} width={900} height={1125} alt={`ROLL social post: ${caption.toLowerCase()}.`} sizes="(max-width: 700px) 50vw, 33vw" /></Fig>
          ))}
        </div>
        <Fig no="06" caption="Billboard mockup · “Ribs you can feel in the dark.”" className="grid-12 roll-wide"><Pic name="mock-billboard" width={2000} height={1500} alt="ROLL billboard with the line Ribs you can feel in the dark." /></Fig>
        <div className="grid-12 roll-pack">
          <Fig no="07" caption="Sleeve and drawer, 184 × 86 × 54 mm" className="roll-pack-hero"><Pic name="pack-iso-dark" width={1400} height={1750} alt="The ROLL box taken apart: sleeve, drawer, cradle and product, stacked on black." sizes="(max-width: 900px) 100vw, 50vw" /></Fig>
          <div className="roll-pack-side">
            <p>A slim sleeve-and-drawer box where ROLL itself is the only artwork. The skeleton line runs on the long sides, and the top view is blind-debossed 1:1 on the lid. Inside is a flocked cradle cut to ROLL’s outline, an orange lift ribbon, and a thin orange line under the light seam, so the glow stays when ROLL is lifted out.</p>
            <div className="roll-pack-row">
              <Fig caption="Drawer open"><Pic name="pack-drawer" width={1000} height={1250} alt="The drawer pulled out of the sleeve, ROLL inside." sizes="(max-width: 700px) 33vw, 16vw" /></Fig>
              <Fig caption="Flat lay"><Pic name="pack-flatlay" width={1000} height={1250} alt="Sleeve, drawer and lid laid flat from above." sizes="(max-width: 700px) 33vw, 16vw" /></Fig>
              <Fig caption="Reveal"><Pic name="pack-reveal" width={1000} height={1250} alt="ROLL resting on top of its closed box on black." sizes="(max-width: 700px) 33vw, 16vw" /></Fig>
            </div>
          </div>
        </div>
      </Chapter>

      <Chapter no="07" label="Motion" title="Hold, snap, hold." id="roll-motion" tone="graphite">
        <div className="grid-12 roll-beat">
          <p className="roll-beat-copy">The motion system moves the way the roller does. One beat is 12 frames, the rhythm of a detent, and hard cuts land on beats. Each loop is built from curves that start and end at rest, so the loop point never jolts.</p>
          <div className="roll-beat-ruler" aria-hidden="true">
            {Array.from({ length: 36 }, (_, frame) => <span key={frame} data-beat={frame % 12 === 0} />)}
            <i className="roll-beat-dot" />
          </div>
          <p className="meta roll-beat-scale" aria-hidden="true"><span>f 00</span><span>f 12</span><span>f 24</span><span>f 36 · 30 fps</span></p>
        </div>
        <div className="grid-12 roll-loops">
          {loops.map(([name, label, note]) => <RollLoop key={name} name={name} label={label} note={note} />)}
        </div>
        <p className="grid-12 roll-note"><span>Motion also changed the product: the orange index dot exists because the turn loop needed it.</span></p>
      </Chapter>

      <Chapter no="08" label="Website" title="Your scroll is the roll." id="roll-web">
        <div className="grid-12 roll-web">
          <div className="roll-web-copy">
            <p>The landing page behaves like the product, and a line of orange light fills as you go. It has one job: to make a visitor feel ROLL under their hand. I researched how flagship hardware pages work and set the rules before building.</p>
            <ul className="roll-web-rules">
              <li>Scroll scrubs a pre-rendered camera path. No 3D in the browser.</li>
              <li>A drag-to-roll moment steps in 15° detents, 24 to a turn.</li>
              <li>Light and dark themes. Reduced motion becomes still frames, and the drag works with arrow keys.</li>
              <li>The reserve block states price, ship window and refund terms before the button.</li>
            </ul>
            <p className="meta roll-web-build">R1 build · a 63-frame scroll journey, four gesture clips, a colourway switch, desk scenes and setup stills</p>
          </div>
          <div className="roll-web-demo">
            <p className="meta meta-upper roll-kicker">Try the signature moment</p>
            <RollDetent />
          </div>
        </div>
        <div className="grid-12 roll-gesture-clips">
          {[['gesture-roll', 'Roll', 'Volume or brightness'], ['gesture-click', 'Click', 'Pause'], ['gesture-hold', 'Hold', 'Music or light'], ['gesture-flick', 'Flick', 'Skip']].map(([name, label, note]) => <RollLoop key={name} name={name} label={label} note={note} />)}
        </div>
      </Chapter>

      {/* How it ties together. */}
      <section className="roll-matrix roll-graphite" aria-labelledby="roll-matrix-title">
        <div className="grid-12">
          <p className="meta meta-upper roll-kicker">How it ties together</p>
          <h2 id="roll-matrix-title" className="roll-h2 roll-matrix-title">Nothing was invented separately.</h2>
        </div>
        <div className="grid-12">
          <table className="roll-thread-table">
            <caption className="sr-only">Each of the product’s three features, carried through five chapters</caption>
            <thead className="meta meta-upper"><tr><th scope="col">Feature</th>{thread.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>
              {thread.rows.map((row) => (
                <tr key={row.feature}><th scope="row">{row.feature}</th>{row.cells.map((cell, index) => <td key={thread.columns[index]} data-empty={!cell}>{cell || '—'}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="roll-close roll-cloud" aria-label="Credits and status">
        <div className="grid-12">
          <dl className="roll-block meta">
            <div><dt>Credits</dt><dd>{project.credits.join(' · ')}</dd></div>
            <div><dt>Status</dt><dd>{project.projectStatus}</dd></div>
          </dl>
          <a className="text-link roll-talk" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <a className="next-project" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
