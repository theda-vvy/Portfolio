/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { aplombSizes } from '@/lib/aplomb-sizes';
import { LinkArrow } from '@/components/link-arrow';
import { AplombClips, AplombCompare, AplombDrift, AplombLoop, AplombScrub, AplombSketches, AplombSwap, AplombVersions, type Still } from '@/components/aplomb/aplomb-interactive';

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
];

const sizes: [string, string, string][] = [
  ['400', '6.76 m rotor tip to tip × 2.97 m × 2.48 m tall', '2.81 × 0.68 × 0.96 m'],
  ['150', '3.54 m × 4.80 m across the duct guards × about 1.6 m tall', '1.93 × 1.31 × 0.83 m'],
  ['30', '3.34 m × 3.28 m ring × 0.94 m tall', '1.23 × 1.17 × 0.54 m'],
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
  ['The hanging load', 'In the first sketches the pod is the hero. It comes back as the line termination in the product, as Airborne Lift in the photography and as the pod drop in the motion.', 'product_design/aplomb-02-airborne-lift', 'The 150 lowering its pod on the line.'],
  ['One family', 'Round 2 fixed a shared hitch, dock ring and fan module. The build kept three fastener sizes and one mounting base. The brand turned it into a wordmark and a class numeral.', 'origin/r3-aplomb-tandem3-hero', 'The branded Round 3 Tandem with its pod on the line.'],
  ['Orange means touch here', 'Orange marks only what a person touches or must notice, so the brand accent always points at something real.', 'details/aplomb400-bm1-4-removal', 'A battery pack lifted by its orange handle.'],
  ['Show the machine', 'The frosted shell shows the frame and the equipment inside. That honesty became the look of the stills and the assemble loop.', 'details/tr4-2-junction', 'The frame and orange runs seen through the frosted panel.'],
  ['Lights off by default', 'The product reads with every light off. The brand follows: neutral greys, one accent, calm camera geometry.', 'product_design/aplomb400-standard-04-in-transit-dark', 'The 400 in transit, in the dark.'],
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
          <dl className="ap-card">
            <div><dt className="meta">APLOMB 30</dt><dd>Halo. The small one.</dd></div>
            <div><dt className="meta">APLOMB 150</dt><dd>Crane. The medium one.</dd></div>
            <div><dt className="meta">APLOMB 400</dt><dd>Tandem. The large one.</dd></div>
            <div className="ap-card-note"><dt className="sr-only">The numbers</dt><dd className="meta">The number is the payload class in kilograms, as a concept figure.</dd></div>
          </dl>
        </div>
      </section>

      <Section title="Six ways to hold a load." id="ap-origin" intro="The brief started with a question: what if the cargo were the main character? Six drone-and-pod systems, drawn as quick line studies. Hover or tap one to see it docked.">
        <ul className="grid-12 ap-concepts">
          {concepts.map(([name, line]) => (
            <li key={name}>
              <AplombSwap a={still(`origin/r1-${name}-hero`, '')} b={still(`origin/r1-${name}-dock`, '')} aLabel={`${name[0].toUpperCase()}${name.slice(1)}, flying`} bLabel="Docked" className="ap-concept" sizes="(max-width: 700px) 100vw, 33vw" />
              <p><strong>{name[0].toUpperCase() + name.slice(1)}.</strong> {line}</p>
            </li>
          ))}
        </ul>
        <div className="grid-12 ap-family">
          <p className="ap-side">Halo, Crane and Tandem became a size family. Round 2 gave them a shared hitch, dock ring and fan module. Round 3 gave them tone, with light shells, graphite parts and orange bumpers, and the first APLOMB wordmark and class numerals.</p>
          <AplombCompare
            className="ap-family-compare"
            before={still('origin/r2-family-lineup', 'The Round 2 family lineup, all white.')}
            after={still('origin/r3-family-lineup', 'The Round 3 family lineup, with graphite parts, orange bumpers and class numerals.')}
            beforeLabel="Round 2"
            afterLabel="Round 3"
            label="Round 2 against Round 3"
          />
        </div>
        <figure className="ap-wide"><Pic name="origin/r3-aplomb-lineup-with-person" alt="The three branded APLOMB aircraft in a row, small to large, beside a standing person for scale." /></figure>
        <Decision>Pick concepts that differ in how they hold the load. Then unify the family through the interface, the hitch and the eye, not through styling.</Decision>
      </Section>

      <Section title="What survived." id="ap-sketches" intro="Two sets of line drawings from the same six viewpoints: the final concept sketches, and drawings taken straight from the finished 3D models. Drag across to see what changed, view for view.">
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

      <Section title="Details you could put a hand on." id="ap-details" tone="ink" intro="The concepts became believable through the parts an operator would actually touch. Each mechanism was rigged to a single control and checked for interference before it was approved.">
        <div className="grid-12 ap-grip">
          <AplombScrub
            label="Grip on the pod"
            readouts={[0, 25, 50, 75, 100].map((value) => `Grip ${value}%`)}
            frames={[0, 1, 2, 3, 4].map((index) => still(`details/aplomb150-v11-seq${index}-grip${String(index * 25).padStart(3, '0')}`, `A leg of the 150 closing on the pod, ${index * 25}% of the way.`))}
          />
          <div className="ap-grip-copy">
            <h3 className="ap-h3">The legs are the gripper.</h3>
            <p>On the 150 the straddle legs close on the pod. Drag to run the grip from open to locked.</p>
          </div>
        </div>
        <div className="grid-12 ap-plates">
          <figure className="ap-plate-tall"><Pic name="details/aplomb-04-lifting-connection" alt="The lifting connection: a jacketed line, an orange bend restrictor and a socket on top of the pod." sizes="(max-width: 700px) 100vw, 42vw" /><figcaption className="meta">The lift line: jacket, bend restrictor and socket on the pod top</figcaption></figure>
          <figure><Pic name="details/aplomb-03-rotor-detail" alt="A rotor hub in the dark, its carbon blades fading to plain moulded roots." sizes="(max-width: 700px) 100vw, 58vw" /><figcaption className="meta">Carbon blades, weave from colour and sheen only</figcaption></figure>
          <figure><Pic name="details/aplomb-05-service-access" alt="A hinged lip segment open on the ring of the 30, with battery B1 underneath." sizes="(max-width: 700px) 100vw, 58vw" /><figcaption className="meta">The 30’s batteries moved from the hub out to the ring, under hinged lips</figcaption></figure>
        </div>
        <div className="grid-12 ap-battery">
          <div className="ap-battery-copy">
            <h3 className="ap-h3">Covers that wait for the blades.</h3>
            <p>On the 400, packs B1 to B4 sit under moulded covers and lift straight off a blind-mate connector by an orange handle. The covers swing up through the rotor disc, so the blades park first. Indexed, they leave at least 110 mm of clearance around every rotor part.</p>
          </div>
          <ol className="ap-battery-steps">
            <li><Pic name="details/aplomb400-bc1-3-open34" alt="The battery cover open on the 400, packs B3 and B4 inside." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Open</span></li>
            <li><Pic name="details/aplomb400-bm1-4-removal" alt="A pack lifted out by its orange handle." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Lift</span></li>
            <li><Pic name="details/aplomb400-bm1-6b-released" alt="The orange latch released beside the pack." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Release</span></li>
          </ol>
        </div>
        <div className="grid-12 ap-rotor">
          <figure className="ap-rotor-main"><Pic name="details/aplomb150-v10-exploded-labelled" alt="The rotor station of the 150 exploded into its parts, each labelled." sizes="(max-width: 700px) 100vw, 58vw" /><figcaption className="meta">The rotor station, exploded</figcaption></figure>
          <div className="ap-rotor-side">
            <figure><Pic name="details/aplomb150-v10-blade-root" alt="A blade fading into its plain moulded root." sizes="(max-width: 700px) 100vw, 40vw" /><figcaption className="meta">Blade root</figcaption></figure>
            <figure><Pic name="details/aplomb150-v10-material-board" alt="The material board: a row of graphite, grey, white and orange samples." sizes="(max-width: 700px) 100vw, 40vw" /><figcaption className="meta">Material board</figcaption></figure>
          </div>
        </div>
        <div className="grid-12 ap-pair">
          <figure><Pic name="details/tr4-2-junction" alt="The frosted shoulder panel of the 400, with the frame and an orange run behind it." sizes="(max-width: 700px) 100vw, 50vw" /></figure>
          <figure><Pic name="details/tr4-3-connections" alt="Connectors and an orange handle seen through the frosted panel." sizes="(max-width: 700px) 100vw, 50vw" /></figure>
          <p className="ap-pair-note meta">Where the frosted panels meet the structure, the frame, connectors and orange high-voltage runs show through.</p>
        </div>
        <Decision>Service follows access. The body sides are not service surfaces. The panels sit on the end faces, facing the corridors where a person can stand.</Decision>
      </Section>

      <Section title="Three sizes, one language." id="ap-product" intro="Three aircraft at real 1:1 scale, drawn from one set of rules.">
        <div className="grid-12 ap-product">
          <figure className="ap-product-hero"><Pic name="product_design/aplomb-02-airborne-lift" alt="The 150 in the air, lowering its pod on an orange line. The whole idea in one frame." sizes="(max-width: 700px) 100vw, 42vw" /></figure>
          <div className="ap-product-side">
            <Loop name="aplomb150-turntable" label="The 150 turning a full circle." className="ap-turntable" />
            <table className="ap-table">
              <caption className="sr-only">Overall sizes with the pod attached, as concept figures</caption>
              <thead className="meta"><tr><th scope="col">Class</th><th scope="col">Aircraft</th><th scope="col">Pod</th></tr></thead>
              <tbody>{sizes.map(([cls, craft, pod]) => <tr key={cls}><th scope="row">{cls}</th><td>{craft}</td><td>{pod}</td></tr>)}</tbody>
            </table>
            <p className="meta">Overall sizes with the pod attached. Concept figures.</p>
          </div>
        </div>
        <div className="grid-12 ap-pair">
          <figure><Pic name="product_design/aplomb-01-grounded-hero" alt="The 30 on the ground in a soft neutral studio." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">The 30, soft neutral studio</figcaption></figure>
          <figure><Pic name="product_design/aplomb-06-400-editorial" alt="The 400 standing on a cool blue editorial ground." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">The 400, cool editorial</figcaption></figure>
        </div>
        <ol className="grid-12 ap-states">
          {[
            ['01-ready-daylight', 'Ready', 'The 400 standing ready in daylight.'],
            ['02-cargo-system-daylight', 'Cargo system', 'The 400 beside its pod in daylight.'],
            ['03-first-clearance-dark', 'First clearance', 'The 400 just off the ground in the dark.'],
            ['04-in-transit-dark', 'In transit', 'The 400 in flight in the dark.'],
          ].map(([name, label, alt]) => <li key={name}><Pic name={`product_design/aplomb400-standard-${name}`} alt={alt} sizes="(max-width: 700px) 50vw, 25vw" /><span className="meta">{label}</span></li>)}
        </ol>
      </Section>

      <Section title="Measured, not felt." id="ap-build" intro="Each aircraft was built as a 1:1 parametric model in millimetres, version by version: the 150 from v3 to v33, the 30 from v1 to v9c, the 400 from v1 to v10. Every version was judged in neutral grey under the same light and camera, so changes were measured rather than felt.">
        <div className="grid-12">
          <AplombVersions items={progression.map(([label, name]) => ({ label, still: still(name, `The 150 at ${label}, in neutral grey.`) }))} />
        </div>
        <div className="grid-12 ap-pair ap-swaps">
          <figure><AplombSwap a={still('build/insp-a30v1-a30-hero', 'The 30 at v1.')} b={still('build/insp-a30v5-a30-hero', 'The 30 at v5.')} aLabel="The 30 at v1" bLabel="v5" sizes="(max-width: 700px) 100vw, 50vw" /></figure>
          <figure><AplombSwap a={still('build/insp-a400v1-a400-hero', 'The 400 at v1.')} b={still('build/insp-a400v5-a400-hero', 'The 400 at v5.')} aLabel="The 400 at v1" bLabel="v5" sizes="(max-width: 700px) 100vw, 50vw" /></figure>
        </div>
        <div className="grid-12 ap-clay">
          {['150', '30', '400'].map((cls) => <figure key={cls}><AplombSwap a={still(`build/ld-fb-new-hero${cls}-clay`, '')} b={still(`build/ld-fb-new-hero${cls}-mat`, '')} aLabel={`The ${cls} in clay`} bLabel="In material" sizes="(max-width: 700px) 100vw, 33vw" /></figure>)}
        </div>
        <div className="grid-12 ap-rules">
          <h3 className="ap-h3">One machine, one scale.</h3>
          <ul>
            <li>Surface texture readable only at macro distance</li>
            <li>Three fastener sizes: M3, M6, M8</li>
            <li>One mounting-base family</li>
            <li>Thin-wall lens domes</li>
            <li>Lights off by default</li>
          </ul>
        </div>
        <div className="grid-12 ap-translucent">
          <div className="ap-translucent-copy">
            <h3 className="ap-h3">A skin you can see through.</h3>
            <p>Part of the off-white shell became a frosted polymer over a visible graphite frame. The frost was tuned by test: roughness 0.30 hid everything and 0.16 read like glazing. The locked skin uses 0.17. Panels were first blocked out in solid blue. The 400 layout was locked first and carried to the 150 and the 30.</p>
            <p className="meta">Dropped on the way: rail covers on the 150, which the guard rings hid in every view, and bumper ribbons.</p>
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

      <Section title="Same aircraft, other weather." id="ap-expressions" tone="ink" intro="With the product locked, it was pushed into different moods to find the brand’s range, without changing the product itself.">
        <figure className="ap-bleed"><Pic name="expressions/aplomb400-breakaway-a2-detail-4k" alt="The 400 at dusk over a maritime pod station, lifting its pod clear of the deck." /><figcaption className="grid-12 meta"><span>Breakaway. A maritime pod station at dusk</span></figcaption></figure>
        <div className="grid-12 ap-moods">
          <figure><Pic name="expressions/aplomb400-ice1-1-complete" alt="The 400 in a pale, luminous polymer." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">Ice. A pale, luminous polymer</figcaption></figure>
          <figure><Pic name="expressions/aplomb400-dr3-finishing-v2" alt="A close, soft-focus view of the 400’s translucent rotor tower in cool light." sizes="(max-width: 700px) 100vw, 50vw" /><figcaption className="meta">Dream. Soft, shallow focus, cool light</figcaption></figure>
        </div>
        <header className="grid-12 ap-sub">
          <h3 className="ap-h3">Worlds built for it.</h3>
          <p>Four abstract landscapes, each drawn as a camera study before it was rendered. One world made of one material, a person for scale, a visible float gap, one accent and calm camera geometry. Hover or tap to see the sketch.</p>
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
        <Decision>A first set for the 150 was dropped for leaning too closely on its references. Every scene in the final set comes from something the product actually does: its four rings, its downwash, its pod system.</Decision>
      </Section>

      <Section title="Orange means touch here." id="ap-brand" intro="The brand is the product’s own rules made visible: the wordmark set on the body, the class numeral, off-white and graphite, and one signal orange that always marks something a person touches.">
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
        <div className="grid-12 ap-brand-note"><p className="ap-side">The marketing heroes are deliberately extreme, with fisheye, worm’s-eye, dutch and telephoto views. Every aircraft is cut out, so it can sit on any layout.</p></div>
        <AplombDrift>
          {['30', '150', '400'].map((cls) => (
            <ul key={cls} className="ap-drift-col" aria-label={`APLOMB ${cls}`}>
              <li className="meta ap-drift-label" aria-hidden="true">APLOMB {cls}</li>
              {shots.map(([shot, alt]) => <li key={shot}><Pic name={`brand/aplomb${cls}-${shot}`} alt={`The ${cls}, ${alt}.`} sizes="(max-width: 700px) 50vw, 30vw" /></li>)}
            </ul>
          ))}
        </AplombDrift>
      </Section>

      <Section title="The pod system, moving." id="ap-motion" intro="Five clips of the 400, six seconds each at 60 frames a second, each easing out to a hold. Rotor speed was tuned down so the blades read without pulling focus.">
        <div className="grid-12">
          <AplombClips clips={clips.map(([name, title, label]) => ({ src: `${base}motion/aplomb400-${name}.mp4`, poster: `${base}motion/aplomb400-${name}.jpg`, name: title, label }))} />
        </div>
        <div className="ap-loops">
          <figure className="ap-loop-pass"><Loop name="aplomb400-pass" frame="f0091" label="The 400 crossing the frame in flight." /><figcaption className="meta"><span>The loops return exactly to their start. Rotor speeds were set so the blades finish whole turns inside each loop.</span></figcaption></figure>
          <figure className="ap-loop-breathe"><Loop name="aplomb150-breathe" label="The 150 swaying and turning gently as a light sweeps across it." /></figure>
        </div>
      </Section>

      <section className="ap-chapter ap-shell ap-close" aria-labelledby="ap-close">
        <header className="grid-12 ap-head">
          <h2 id="ap-close" className="ap-h2">Everything comes back to the line.</h2>
        </header>
        <ol className="grid-12 ap-threads">
          {threads.map(([title, body, name, alt]) => (
            <li key={title}>
              <Pic name={name} alt={alt} sizes="(max-width: 700px) 30vw, 12vw" />
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
        <div className="grid-12 ap-credit">
          <p className="meta">{project.credits.join(' · ')}</p>
          <p className="meta">Blender (Cycles), Python and After Effects</p>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <a className="next-project" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
