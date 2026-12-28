/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { aplombSizes } from '@/lib/aplomb-sizes';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { AplombClips, AplombCompare, AplombDrift, AplombLoop, AplombPlumb, AplombScrub, AplombSketches, AplombSwap, AplombVersions, type Still } from '@/components/aplomb/aplomb-interactive';

const base = '/projects/aplomb/';

/** A still by its folder and name, with its small variant when there is one. */
function still(name: string, alt: string): Still {
  const [width, height, small] = aplombSizes[name] ?? [1600, 1000, 0];
  const src = `${base}${name}.webp`;
  return small ? { src, srcSet: `${base}${name}-s.webp ${small}w, ${src} ${width}w`, width, height, alt } : { src, width, height, alt };
}

function Pic({ name, alt, sizes = '100vw', className, eager = false }: { name: string; alt: string; sizes?: string; className?: string; eager?: boolean }) {
  const item = still(name, alt);
  return <img className={className} src={item.src} srcSet={item.srcSet} sizes={item.srcSet ? sizes : undefined} alt={alt} width={item.width} height={item.height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

function Loop({ name, label, className, eager, frame = 'f0001' }: { name: string; label: string; className?: string; eager?: boolean; frame?: string }) {
  return <AplombLoop src={`${base}motion/${name}.mp4`} poster={`${base}motion/${name}-${frame}-shell.jpg`} label={label} className={className} eager={eager} />;
}

function Section({ title, id, intro, tone = 'shell', children }: { title: string; id: string; intro?: ReactNode; tone?: 'shell' | 'ink' | 'datum'; children: ReactNode }) {
  return (
    <section className={`ap-chapter ap-${tone}`} aria-labelledby={id}>
      <header className="grid-12 ap-head">
        <h2 id={id} className="ap-h2">{title}</h2>
        {intro && <p className="ap-intro">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

function Decision({ children }: { children: ReactNode }) {
  return <p className="grid-12 ap-decision"><span>{children}</span></p>;
}

const concepts: [string, string][] = [
  ['crane', 'A flying keel on straddle legs. The cargo cassette clips flat into its belly.'],
  ['halo', 'Six rotors inside one ring. The pod is the ring’s pupil: it docks to close the eye, then drops away.'],
  ['manta', 'One lifting body with four ducts. A teardrop pod tucks into a groove underneath.'],
  ['tandem', 'Two big rotor heads on one beam. A rescue capsule hangs level between them.'],
  ['tripod', 'Three arms, three legs, three fans. A seed-shaped pod held by three claws.'],
  ['totem', 'Everything on one axis: a coaxial column for narrow streets.'],
];

const views = ['¾ front high', 'Side', 'Front', 'Plan', 'Worm’s-eye', '¾ rear low'];
const viewFiles = ['01-34-front-high', '02-side-elevation', '03-front-elevation', '04-plan-top', '05-worms-eye-wide', '06-rear34-low'];

/** The current aircraft, each told the same way: standing, lowering its pod, and one part up close. */
const family = [
  {
    cls: '30', concept: 'Halo. The small one.', size: '3.34 × 3.28 × 0.94 m',
    line: 'Six rotors inside one ring. The pod docks in the middle of it, under a frosted canopy.',
    main: ['current/h30', 'The 30 standing on its pod in a pale studio.'],
    low: ['current/low30', 'The 30 in the air, lowering its round pod on an orange line.'],
    close: ['current/close30', 'The hub of the 30: a frosted canopy ring with the equipment showing through.'],
    note: 'One frosted canopy around the hub',
  },
  {
    cls: '150', concept: 'Crane. The medium one.', size: '3.54 × 4.80 × 1.6 m',
    line: 'Four guarded rotors around a flat deck. Its legs reach down and take hold of the pod.',
    main: ['current/h150', 'The 150 standing in a pale studio, its legs closed around the pod.'],
    low: ['current/low150', 'The 150 in the air, lowering its pod on an orange line.'],
    close: ['current/close150', 'The deck of the 150: frosted covers over the frame, either side of the spine.'],
    note: 'Four frosted covers along the deck',
  },
  {
    cls: '400', concept: 'Tandem. The large one.', size: '6.76 × 2.97 × 2.48 m',
    line: 'Two rotor towers on one long body. The pod hangs level between them on two lines.',
    main: ['current/h400', 'The 400 standing in a pale studio with its pod carried underneath.'],
    low: ['current/low400', 'The 400 in the air, lowering its long pod on two lines.'],
    close: ['build/tr4-1-shoulder34', 'The frosted shoulder of the 400, with the frame and equipment showing through.'],
    note: 'Two broad frosted shoulders',
  },
];

const gripFrames = Array.from({ length: 36 }, (_, index) => index);

const progression: [string, string][] = [
  ['v3', 'build/aplomb150-hero'],
  ['v4.1', 'build/aplomb150-v4-1-hero'],
  ['v6.1', 'build/aplomb150-v6-1-hero'],
  ['v12', 'build/aplomb150-v12-hero'],
  ['v16', 'build/aplomb150-v16-hero'],
  ['v21', 'build/insp-v21-hero-final'],
  ['v26', 'build/insp-v26-hero-final'],
  ['v30', 'build/insp-v30-hero-final'],
  ['v31', 'build/insp-hero31-hero31'],
  ['Now', 'current/v150'],
];

const worlds: { name: string; render: string; sketch: [string, number, number]; alt: string }[] = [
  { name: 'Threshold', render: 'expressions/aplomb400-real-a-threshold-post', sketch: ['a1-threshold-28mm-hero', 1280, 1664], alt: 'The 400 hovering inside a tall stone arch, two people standing on the wet floor below.' },
  { name: 'Drift', render: 'expressions/aplomb400-real-b-drift-post', sketch: ['b1-drift-45mm-chase', 1280, 1664], alt: 'The 400 low over rippled sand, its hard shadow cast beside it.' },
  { name: 'Fog Shore', render: 'expressions/aplomb400-real-c-fogshore-post', sketch: ['c1-fogshore-85mm-profile', 1600, 1344], alt: 'The 400 in profile, hovering over a grey shoreline in fog.' },
  { name: 'Warehouse', render: 'expressions/aplomb400-real-d-warehouse-post', sketch: ['d1-warehouse-50mm-profile', 1600, 1664], alt: 'The 400 hovering in an empty warehouse over a wet concrete floor.' },
];

const shots: [string, string][] = [
  ['01-fisheye-belly', 'fisheye, from under the belly'],
  ['02-fisheye-close34', 'fisheye, close three-quarter'],
  ['03-wormseye-14mm', 'worm’s-eye, 14 mm'],
  ['04-fisheye-plunge', 'fisheye, plunging'],
  ['05-dutch-18mm', 'dutch angle, 18 mm'],
  ['06-end-on-16mm', 'end on, 16 mm'],
  ['07-fisheye-pod-drop', 'fisheye, dropping the pod'],
  ['08-tele-up-135mm', 'telephoto, looking up, 135 mm'],
];

const palette = [
  { name: 'Signal', hex: '#F44611', role: 'What a person touches: latches, pulls, handles, the lift line, HV runs', share: 10 },
  { name: 'Lead', hex: '#383E42', role: 'Graphite structure, text on light', share: 24 },
  { name: 'Datum', hex: '#CBD0CC', role: 'Neutral field, secondary surfaces', share: 20 },
  { name: 'Shell', hex: '#F4F3EF', role: 'The body', share: 32 },
  { name: 'Ink', hex: '#16181A', role: 'Line drawings', share: 14 },
];

const clips = [
  ['liftoff2', 'Liftoff', 'Takes off with the pod'],
  ['orbit', 'Orbit', 'The camera circles the hovering aircraft'],
  ['arrive', 'Arrive', 'Flies in and settles'],
  ['poddrop', 'Pod drop', 'Lowers the pod on its line'],
  ['pullback', 'Pullback', 'The camera pulls back to show its scale'],
];

const threads: [string, string, string, string][] = [
  ['The hanging load', 'The pod is the hero, from the first sketch to the last film.', 'current/low150', 'The 150 lowering its pod on the line.'],
  ['One family', 'Three different aircraft, one shared way of holding the load.', 'current/low30', 'The 30 lowering its pod on the line.'],
  ['Orange means touch here', 'Orange only marks what a person touches, so the accent always means something.', 'details/aplomb400-bm1-4-removal', 'A battery pack lifted by its orange handle.'],
  ['Show the machine', 'The frosted shell shows the machine instead of hiding it.', 'details/tr4-2-junction', 'The frame and orange runs seen through the frosted panel.'],
  ['Lights off by default', 'It reads with every light off, and the brand stays just as quiet.', 'product_design/aplomb400-standard-04-in-transit-dark', 'The 400 in transit, in the dark.'],
];

export function AplombCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="ap">
      <div className="ap-progress" aria-hidden="true" />

      <section className="ap-hero" aria-labelledby="ap-title">
        <div className="grid-12 ap-hero-top">
          <p className="meta ap-hero-label"><a href="/work" className="ap-back"><span aria-hidden="true" className="ap-back-arrow"><LinkArrow /></span>All work</a></p>
          <h1 id="ap-title" className="ap-title">APLOMB</h1>
          <div className="ap-hero-copy">
            <p className="ap-deck"><strong>Designed around the load.</strong> A family of three lifting drones, each built around a cargo pod that hangs on a line beneath it.</p>
            <dl className="ap-block meta">
              <div><dt>Work</dt><dd>Industrial design, CG build, brand, motion</dd></div>
              <div><dt>Year</dt><dd>2026</dd></div>
              <div><dt>Status</dt><dd>Self-initiated concept</dd></div>
            </dl>
          </div>
        </div>
        <div className="ap-hero-film"><Loop name="aplomb400-podcycle" label="The APLOMB 400 lowering its pod on the line and taking it back, on a loop." eager /></div>
      </section>

      <section className="ap-chapter ap-shell ap-story" aria-labelledby="ap-story">
        <div className="grid-12">
          <h2 id="ap-story" className="ap-statement">Start with the load, not the aircraft.</h2>
          <div className="ap-story-copy">
            <p>Every APLOMB carries a pod that hangs plumb beneath it on a line. The name comes from the French <em>à plomb</em>, “by the plumb line”: the word for perfectly vertical before it came to mean composure.</p>
            <p className="ap-honest meta">A design concept. Payloads, sizes and battery figures are design intent, not engineered or certified.</p>
          </div>
        </div>
        <figure className="ap-lineup">
          <Pic name="current/family" alt="The three APLOMB aircraft side by side in the studio, each holding its pod: the 30, the 150 and the 400." />
          <figcaption className="ap-lineup-names">
            {family.map((craft) => <a key={craft.cls} href={`#aplomb-${craft.cls}`}><span className="meta">APLOMB {craft.cls}</span><strong>{craft.concept}</strong></a>)}
          </figcaption>
        </figure>
      </section>

      <Section title="Three sizes, one language." id="ap-product" intro="Three aircraft at real 1:1 scale, drawn from one set of rules. Each is shown the same way: standing, lowering its pod, and one part up close.">
        {family.map((craft) => (
          <article key={craft.cls} id={`aplomb-${craft.cls}`} className="grid-12 ap-craft" aria-labelledby={`aplomb-${craft.cls}-name`}>
            <header className="ap-craft-head">
              <h3 id={`aplomb-${craft.cls}-name`} className="ap-craft-name">{craft.cls}</h3>
              <p>{craft.line}</p>
              <p className="meta">{craft.size} with the pod</p>
            </header>
            <figure className="ap-craft-main"><Pic name={craft.main[0]} alt={craft.main[1]} sizes="(max-width: 900px) 100vw, 66vw" /></figure>
            <figure className="ap-craft-low"><Pic name={craft.low[0]} alt={craft.low[1]} sizes="(max-width: 900px) 100vw, 42vw" /></figure>
            <figure className="ap-craft-close"><Pic name={craft.close[0]} alt={craft.close[1]} sizes="(max-width: 900px) 100vw, 58vw" /><figcaption className="meta">{craft.note}</figcaption></figure>
          </article>
        ))}
        <p className="grid-12 ap-craft-foot meta"><span>Sizes are concept figures.</span></p>
        <ol className="grid-12 ap-states">
          {[
            ['02-cargo-system-daylight', 'Cargo system', 'The 400 beside its pod in daylight.'],
            ['03-first-clearance-dark', 'First clearance', 'The 400 just off the ground in the dark.'],
            ['04-in-transit-dark', 'In transit', 'The 400 in flight in the dark.'],
          ].map(([name, label, alt]) => <li key={name}><Pic name={`product_design/aplomb400-standard-${name}`} alt={alt} sizes="(max-width: 700px) 100vw, 33vw" /><span className="meta">{label}</span></li>)}
        </ol>
      </Section>

      <Section title="Details you could put a hand on." id="ap-details" tone="ink" intro="The idea became believable in the parts a person would actually touch.">
        <AplombScrub
          frames={gripFrames.map((index) => still(`current/grip/grip${String(index).padStart(2, '0')}`, index < 12 ? 'The pod rising on its line between the open legs of the 150.' : 'The legs of the 150 closing around the pod.'))}
          readout={{ from: 12, before: 'Pod coming up', during: 'Grip' }}
        >
          <h3 className="ap-h3">The legs are the gripper.</h3>
          <p>On the 150, the legs do two jobs: they stand it on the ground, and they close around the pod once the line has pulled it up.</p>
        </AplombScrub>
        <div className="grid-12 ap-plates">
          <figure className="ap-plate-tall"><Pic name="details/aplomb-04-lifting-connection" alt="The lifting connection: a jacketed line, an orange bend restrictor and a socket on top of the pod." sizes="(max-width: 700px) 100vw, 42vw" /><figcaption className="meta">The lift line, reinforced where it bends</figcaption></figure>
          <figure><Pic name="details/aplomb-03-rotor-detail" alt="A rotor hub in the dark, its carbon blades fading to plain moulded roots." sizes="(max-width: 700px) 100vw, 58vw" /></figure>
          <figure><Pic name="current/svc30" alt="A hinged lip segment open on the ring of the 30, with battery B1 underneath." sizes="(max-width: 700px) 100vw, 58vw" /><figcaption className="meta">On the 30, the batteries moved from the hub to the ring, where a hand can reach them</figcaption></figure>
        </div>
        <div className="grid-12 ap-battery">
          <div className="ap-battery-copy">
            <h3 className="ap-h3">Covers that wait for the blades.</h3>
            <p>The battery covers on the 400 open into the path of the rotors, so the blades park out of the way first. Each pack then lifts straight out by its orange handle.</p>
          </div>
          <ol className="ap-battery-steps">
            <li><Pic name="details/aplomb400-bc1-3-open34" alt="The battery cover open on the 400, packs B3 and B4 inside." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Open</span></li>
            <li><Pic name="details/aplomb400-bm1-4-removal" alt="A pack lifted out by its orange handle." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Lift</span></li>
            <li><Pic name="details/aplomb400-bm1-6b-released" alt="The orange latch released beside the pack." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Release</span></li>
          </ol>
        </div>
        <div className="grid-12 ap-rotor">
          <figure className="ap-rotor-main"><Pic name="details/aplomb150-v10-exploded-labelled" alt="The rotor station of the 150 exploded into its parts, each labelled." sizes="(max-width: 700px) 100vw, 58vw" /><figcaption className="meta">The rotor, taken apart</figcaption></figure>
          <div className="ap-rotor-side">
            <figure><Pic name="details/aplomb150-v10-blade-root" alt="A blade fading into its plain moulded root." sizes="(max-width: 700px) 100vw, 40vw" /></figure>
            <figure><Pic name="details/aplomb150-v10-material-board" alt="The material board: a row of graphite, grey, white and orange samples." sizes="(max-width: 700px) 100vw, 40vw" /></figure>
          </div>
        </div>
        <div className="grid-12 ap-pair">
          <figure><Pic name="details/tr4-2-junction" alt="The frosted shoulder panel of the 400, with the frame and an orange run behind it." sizes="(max-width: 700px) 100vw, 50vw" /></figure>
          <figure><Pic name="details/tr4-3-connections" alt="Connectors and an orange handle seen through the frosted panel." sizes="(max-width: 700px) 100vw, 50vw" /></figure>
          <p className="ap-pair-note meta">The frosted panels let the frame and the orange power runs show through.</p>
        </div>
        <Decision>Service panels go where a person can stand. On these aircraft that means the ends, not the sides.</Decision>
      </Section>

      <Section title="How it got here." id="ap-origin" intro="It started with one question: what if the cargo were the main character? Six ideas, each holding the load a different way. Hover or tap one to see it docked.">
        <ul className="grid-12 ap-concepts">
          {concepts.map(([name, line]) => (
            <li key={name}>
              <AplombSwap a={still(`origin/r1-${name}-hero`, '')} b={still(`origin/r1-${name}-dock`, '')} aLabel={`${name[0].toUpperCase()}${name.slice(1)}, flying`} bLabel="Docked" className="ap-concept" sizes="(max-width: 700px) 100vw, 33vw" />
              <p><strong>{name[0].toUpperCase() + name.slice(1)}.</strong> {line}</p>
            </li>
          ))}
        </ul>
        <div className="grid-12 ap-family">
          <p className="ap-side">Halo, Crane and Tandem went forward as a small, medium and large family. Next they got the parts they share: a hitch, a dock ring and a fan. Last came the colour and the name. These are early drawings: the orange bumpers on Round 3 are gone from the finished aircraft.</p>
          <AplombCompare
            className="ap-family-compare"
            before={still('origin/r2-family-lineup', 'The Round 2 family lineup, all white.')}
            after={still('origin/r3-family-lineup', 'The Round 3 family lineup, with graphite parts, orange bumpers and class numerals.')}
            beforeLabel="Round 2"
            afterLabel="Round 3"
            label="Round 2 against Round 3"
          />
        </div>
        <Decision>Each one holds the load differently. All of them connect to it the same way. The family comes from that shared connection, not from styling.</Decision>
      </Section>

      <Section title="What survived." id="ap-sketches" intro="The last concept sketches against drawings of the finished models, from the same six views. Drag across to see what held and what changed.">
        <div className="grid-12">
          <AplombSketches
            aircraft={['30', '150', '400']}
            views={views}
            sets={Object.fromEntries(['30', '150', '400'].map((craft) => [craft, {
              concept: viewFiles.map((file, view) => still(`sketches/aplomb${craft}-${file}`, `APLOMB ${craft}, ${views[view].toLowerCase()} view, as a concept sketch.`)),
              current: viewFiles.map((file, view) => still(`sketches/aplomb${craft}-tr4-${file}`, `APLOMB ${craft}, ${views[view].toLowerCase()} view, drawn from the finished model.`)),
            }]))}
          />
        </div>
      </Section>

      <Section title="Measured, not felt." id="ap-build" intro="Each aircraft was built to scale and changed one version at a time, always under the same light and camera. That way every change could be judged side by side, not from memory. The versions with an orange band are earlier ones; the last is the aircraft as it is now.">
        <div className="grid-12">
          <AplombVersions items={progression.map(([label, name]) => ({ label, still: still(name, label === 'Now' ? 'The 150 as it is now, without the bands.' : `The 150 at ${label}, an earlier version.`) }))} />
        </div>
        <div className="grid-12 ap-pair ap-swaps">
          <figure><AplombSwap a={still('current/v30', 'The 30 as it is now.')} b={still('build/insp-a30v1-a30-hero', 'The 30 at v1.')} aLabel="The 30 now" bLabel="v1" sizes="(max-width: 700px) 100vw, 50vw" /></figure>
          <figure><AplombSwap a={still('current/v400', 'The 400 as it is now.')} b={still('build/insp-a400v1-a400-hero', 'The 400 at v1.')} aLabel="The 400 now" bLabel="v1" sizes="(max-width: 700px) 100vw, 50vw" /></figure>
        </div>
        <div className="grid-12 ap-clay">
          {['30', '150', '400'].map((cls) => <figure key={cls}><AplombSwap a={still(`current/h${cls}clay`, '')} b={still(`current/h${cls}`, '')} aLabel={`The ${cls} in clay`} bLabel="In material" sizes="(max-width: 700px) 100vw, 33vw" /></figure>)}
        </div>
        <div className="grid-12 ap-rules">
          <h3 className="ap-h3">One machine, one scale.</h3>
          <ul>
            <li>Three fastener sizes across all three aircraft</li>
            <li>One shape for every mounting base</li>
            <li>Texture you only see up close</li>
            <li>Lights off by default</li>
          </ul>
        </div>
        <div className="grid-12 ap-translucent">
          <div className="ap-translucent-copy">
            <h3 className="ap-h3">A skin you can see through.</h3>
            <p>Part of the shell became frosted, so the frame and equipment inside show through. The frost had to be just enough: too much hid everything, too little read as glass. The layout was settled on the 400 first, then carried to the other two.</p>
          </div>
          <AplombCompare
            className="ap-translucent-compare"
            before={still('build/f150-block-elevated', 'The 150 from above with its panels blocked out in solid blue.')}
            after={still('build/f150-frost-elevated', 'The 150 from above with frosted panels over the frame.')}
            beforeLabel="Blocked out"
            afterLabel="Frost"
            label="Panels blocked out in blue against the frosted skin"
            sizes="(max-width: 700px) 100vw, 58vw"
          />
        </div>
        <div className="ap-assemble">
          <Loop name="aplomb400-assemble" label="The 400’s shoulder panels, battery hatches, packs and cargo doors flying apart and settling back." />
        </div>
        <div className="grid-12 ap-pair">
          <figure><Pic name="build/tr400-0-before-opaque" alt="The 400 with its opaque shell, before the translucent pass." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">Before: opaque</figcaption></figure>
          <figure><Pic name="build/tr4-1-shoulder34" alt="The frosted shoulder of the 400, with the frame and equipment showing through." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">After: frosted shoulder</figcaption></figure>
        </div>
      </Section>

      <Section title="Same aircraft, other weather." id="ap-expressions" tone="ink" intro="With the product settled, I tested how far its look could stretch without changing the product.">
        <figure className="ap-bleed"><Pic name="expressions/aplomb400-breakaway-a2-detail-4k" alt="The 400 at dusk over a maritime pod station, lifting its pod clear of the deck." /><figcaption className="grid-12 meta"><span>Breakaway, a pod station at sea</span></figcaption></figure>
        <div className="grid-12 ap-moods">
          <figure><Pic name="expressions/aplomb400-ice1-1-complete" alt="The 400 in a pale, luminous polymer." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">Ice</figcaption></figure>
          <figure><Pic name="expressions/aplomb400-dr3-finishing-v2" alt="A close, soft-focus view of the 400’s translucent rotor tower in cool light." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">Dream, the 400</figcaption></figure>
          <figure><Pic name="current/dream150" alt="The 150 in a see-through, ice-blue skin." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">Dream, the 150</figcaption></figure>
          <figure><Pic name="current/dream30" alt="The 30 in a see-through, ice-blue skin, from just above the ring." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">Dream, the 30</figcaption></figure>
        </div>
        <header className="grid-12 ap-sub">
          <h3 className="ap-h3">Worlds built for it.</h3>
          <p>Four places built for the 400, each sketched before it was rendered. Each is made of one material, with a person for scale. Hover or tap to see the sketch.</p>
        </header>
        <div className="ap-worlds">
          {[worlds.slice(0, 2), worlds.slice(2)].map((row, index) => (
            <div key={index} className="ap-worlds-row" style={{ gridTemplateColumns: row.map((world) => `${(aplombSizes[world.render][0] / aplombSizes[world.render][1]).toFixed(3)}fr`).join(' ') }}>
              {row.map((world) => {
                const [file, width, height] = world.sketch;
                return (
                  <figure key={world.name}>
                    <AplombSwap className="ap-world" a={still(world.render, world.alt)} b={{ src: `${base}scenes/${file}.svg`, width, height, alt: '' }} aLabel={world.name} bLabel="Camera sketch" sizes="(max-width: 700px) 100vw, 50vw" />
                    <figcaption className="sr-only">{world.alt}</figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
        <div className="grid-12 ap-shoot">
          {[
            ['four-rings', 'Four Rings', 'The 150’s four guard rings casting their shadow on sand.'],
            ['downwash', 'Downwash', 'The 150 over dark water, its downwash rippling the surface.'],
            ['the-stack', 'The Stack', 'The 150 above a field of pods.'],
          ].map(([name, label, alt]) => <figure key={name}><Pic name={`expressions/aplomb150-${name}-45`} alt={alt} sizes="(max-width: 700px) 100vw, 33vw" /><figcaption className="meta">{label}</figcaption></figure>)}
        </div>
        <Decision>Every scene for the 150 comes from something it does: its four rings, its downwash, its pods.</Decision>
      </Section>

      <Section title="Orange means touch here." id="ap-brand" intro="The brand uses the product’s own rules: off-white and graphite, a class number, and one orange that only ever marks something a person touches.">
        <div className="grid-12 ap-palette">
          <ul className="ap-bar">
            {palette.map((colour) => (
              <li key={colour.name} style={{ '--share': colour.share, '--c': colour.hex } as CSSProperties} data-name={colour.name}>
                <span className="ap-swatch" aria-hidden="true" />
                <span className="meta"><strong>{colour.name}</strong> {colour.hex}</span>
                <span className="ap-role">{colour.role}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="ap-brand-hero"><Pic name="brand/aplomb400-04-fisheye-plunge" alt="The 400 cut out on the page, plunging towards the camera through a fisheye lens." /></figure>
        <div className="grid-12 ap-brand-note"><p className="ap-side">The marketing shots push the angles. Each aircraft is cut out, so it can sit on any layout.</p></div>
        <AplombDrift>
          {['30', '150', '400'].map((cls) => (
            <ul key={cls} className="ap-drift-col" aria-label={`APLOMB ${cls}`}>
              <li className="meta ap-drift-label" aria-hidden="true">APLOMB {cls}</li>
              {shots.map(([shot, alt]) => <li key={shot}><Pic name={`brand/aplomb${cls}-${shot}`} alt={`The ${cls}, ${alt}.`} sizes="(max-width: 700px) 50vw, 30vw" /></li>)}
            </ul>
          ))}
        </AplombDrift>
      </Section>

      <Section title="The pod system, moving." id="ap-motion" intro="Five short films of the 400 doing its one job: lifting, carrying and lowering a pod. The rotors were slowed so the blades read as blades, not a blur.">
        <div className="grid-12">
          <AplombClips clips={clips.map(([name, title, label]) => ({ src: `${base}motion/aplomb400-${name}.mp4`, poster: `${base}motion/aplomb400-${name}.jpg`, name: title, label }))} />
        </div>
        <div className="ap-loops">
          <figure className="ap-loop-pass"><Loop name="aplomb400-pass" frame="f0091" label="The 400 crossing the frame in flight." /></figure>
          <figure className="ap-loop-breathe"><Loop name="aplomb150-turntable" label="The 150 turning a full circle." /></figure>
        </div>
      </Section>

      <section className="ap-chapter ap-shell ap-close" aria-labelledby="ap-close">
        <header className="grid-12 ap-head">
          <h2 id="ap-close" className="ap-h2">Everything comes back to the line.</h2>
        </header>
        <AplombPlumb><ol className="grid-12 ap-threads">
          {threads.map(([title, body, name, alt]) => (
            <li key={title}>
              <Pic name={name} alt={alt} sizes="(max-width: 700px) 30vw, 12vw" />
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol></AplombPlumb>
        <div className="grid-12 ap-credit">
          <p className="meta">{project.credits.join(' · ')}</p>
          <p className="meta">Blender (Cycles), Python and After Effects</p>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} />}
    </main>
  );
}
