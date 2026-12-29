/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { aplombSizes } from '@/lib/aplomb-sizes';
import { LinkArrow } from '@/components/link-arrow';
import { AplombLogo } from '@/components/logo-motion';
import { Loose } from '@/components/loose';
import { NextProject } from '@/components/next-project';
import { AplombClips, AplombCompare, AplombLoop, AplombPlumb, AplombScrub, AplombSwap, type Still } from '@/components/aplomb/aplomb-interactive';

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

function Section({ title, id, intro, tone = 'shell', at = 'left', children }: { title: string; id: string; at?: 'left' | 'middle' | 'right'; intro?: ReactNode; tone?: 'shell' | 'ink' | 'datum'; children: ReactNode }) {
  return (
    <section className={`ap-chapter ap-${tone}`} aria-labelledby={id}>
      <header className="grid-12 ap-head" data-at={at}>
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

/** The current aircraft, each told the same way: standing, lowering its pod, and one part up close. */
const family = [
  {
    cls: '30', concept: 'Halo. The small one.', size: '3.34 × 3.28 × 0.94 m',
    line: 'Six rotors inside one ring. The pod docks right in the middle, under a frosted canopy.',
    main: ['brand/aplomb30-06-end-on-16mm', 'The 30 in the air, tilted to show the rotors inside its ring.'],
    low: ['current/low30', 'The 30 in the air, lowering its round pod on an orange line.'],
    close: ['current/close30', 'The hub of the 30: a frosted canopy ring with the equipment showing through.'],
  },
  {
    cls: '150', concept: 'Crane. The medium one.', size: '3.54 × 4.80 × 1.6 m',
    line: 'Four guarded rotors around a flat deck. Its legs reach down and take hold of the pod.',
    main: ['brand/aplomb150-06-end-on-16mm', 'The 150 seen head on, its rotors spreading out to both sides.'],
    low: ['current/low150', 'The 150 in the air, lowering its pod on an orange line.'],
    close: ['current/close150', 'The deck of the 150: frosted covers over the frame, either side of the spine.'],
  },
  {
    cls: '400', concept: 'Tandem. The large one.', size: '6.76 × 2.97 × 2.48 m',
    line: 'Two rotor towers on one long body. The pod hangs level between them, on two lines.',
    main: ['brand/aplomb400-05-dutch-18mm', 'The 400 standing on its four legs, one rotor reaching towards the camera.'],
    low: ['current/low400', 'The 400 in the air, lowering its long pod on two lines.'],
    close: ['build/tr4-1-shoulder34', 'The frosted shoulder of the 400, with the frame and equipment showing through.'],
  },
];

const gripFrames = Array.from({ length: 36 }, (_, index) => index);

const worlds: { name: string; render: string; sketch: [string, number, number]; alt: string }[] = [
  { name: 'Threshold', render: 'expressions/aplomb400-real-a-threshold-post', sketch: ['a1-threshold-28mm-hero', 1280, 1664], alt: 'The 400 hovering inside a tall stone arch, two people standing on the wet floor below.' },
  { name: 'Drift', render: 'expressions/aplomb400-real-b-drift-post', sketch: ['b1-drift-45mm-chase', 1280, 1664], alt: 'The 400 low over rippled sand, its hard shadow cast beside it.' },
  { name: 'Fog Shore', render: 'expressions/aplomb400-real-c-fogshore-post', sketch: ['c1-fogshore-85mm-profile', 1600, 1344], alt: 'The 400 in profile, hovering over a grey shoreline in fog.' },
  { name: 'Warehouse', render: 'expressions/aplomb400-real-d-warehouse-post', sketch: ['d1-warehouse-50mm-profile', 1600, 1664], alt: 'The 400 hovering in an empty warehouse over a wet concrete floor.' },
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
      <Loose />
      <div className="ap-progress" aria-hidden="true" />

      <section className="ap-hero" aria-labelledby="ap-title">
        <div className="grid-12 ap-hero-top">
          <p className="meta ap-hero-label"><a href="/work" className="ap-back"><span aria-hidden="true" className="ap-back-arrow"><LinkArrow /></span>All work</a></p>
          <h1 id="ap-title" className="ap-title"><AplombLogo /></h1>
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

      <Section title="Three sizes, one language." id="ap-product" at="right" intro="I modelled all three at full size and gave them the same set of rules.">
        {family.map((craft) => (
          <article key={craft.cls} id={`aplomb-${craft.cls}`} className="grid-12 ap-craft" aria-labelledby={`aplomb-${craft.cls}-name`}>
            <header className="ap-craft-head">
              <h3 id={`aplomb-${craft.cls}-name`} className="ap-craft-name" data-drift="-40">{craft.cls}</h3>
              <div><p>{craft.line}</p><p className="meta">{craft.size} with the pod</p></div>
            </header>
            <figure className="ap-craft-main" data-drift="70" data-sway="1.1"><Pic name={craft.main[0]} alt={craft.main[1]} sizes="(max-width: 900px) 110vw, 100vw" /></figure>
            <figure className="ap-craft-low" data-drift="60"><Pic name={craft.low[0]} alt={craft.low[1]} sizes="(max-width: 900px) 70vw, 40vw" /></figure>
            <figure className="ap-craft-close" data-drift="-35"><Pic name={craft.close[0]} alt={craft.close[1]} sizes="(max-width: 900px) 100vw, 62vw" /></figure>
          </article>
        ))}
        <p className="grid-12 ap-craft-foot meta"><span>Sizes are concept figures.</span></p>
      </Section>

      <Section title="Details you could put a hand on." id="ap-details" tone="ink" intro="I spent the most care on the parts you would open, hold or fix.">
        <AplombScrub
          frames={gripFrames.map((index) => still(`current/grip/grip${String(index).padStart(2, '0')}`, index < 12 ? 'The pod rising on its line between the open legs of the 150.' : 'The legs of the 150 closing around the pod.'))}
          readout={{ from: 12, before: 'Pod coming up', during: 'Grip' }}
        >
          <h3 className="ap-h3">The legs are the gripper.</h3>
          <p>On the 150, the legs do two jobs: they stand it on the ground, and they close around the pod once the line has pulled it up.</p>
        </AplombScrub>
        <div className="grid-12 ap-plates">
          <figure className="ap-plate-tall" data-drift="-30"><Pic name="details/aplomb-04-lifting-connection" alt="The lifting connection: a jacketed line, an orange bend restrictor and a socket on top of the pod." sizes="(max-width: 700px) 100vw, 42vw" /><figcaption className="meta">The lift line, reinforced where it bends</figcaption></figure>
          <figure className="ap-plate-hub" data-drift="60"><Pic name="details/aplomb-03-rotor-detail" alt="A rotor hub in the dark, its carbon blades fading to plain moulded roots." sizes="(max-width: 700px) 100vw, 58vw" /></figure>
          <figure className="ap-plate-svc" data-drift="-45"><Pic name="current/svc30" alt="A hinged lip segment open on the ring of the 30, with battery B1 underneath." sizes="(max-width: 700px) 100vw, 58vw" /><figcaption className="meta">On the 30, I moved the batteries from the hub to the ring, where a hand can reach them</figcaption></figure>
        </div>
        <div className="grid-12 ap-battery">
          <div className="ap-battery-copy">
            <h3 className="ap-h3">Covers that wait for the blades.</h3>
            <p>The battery covers on the 400 open into the path of the rotors, so the blades park out of the way first. Each pack then lifts straight out by its orange handle.</p>
          </div>
          <ol className="ap-battery-steps">
            <li data-drift="-20"><Pic name="details/aplomb400-bc1-3-open34" alt="The battery cover open on the 400, packs B3 and B4 inside." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Open</span></li>
            <li data-drift="20"><Pic name="details/aplomb400-bm1-4-removal" alt="A pack lifted out by its orange handle." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Lift</span></li>
            <li data-drift="60"><Pic name="details/aplomb400-bm1-6b-released" alt="The orange latch released beside the pack." sizes="(max-width: 700px) 100vw, 22vw" /><span className="meta">Release</span></li>
          </ol>
        </div>
        <div className="grid-12 ap-rotor">
          <figure className="ap-rotor-main" data-drift="-30"><Pic name="details/aplomb150-v10-exploded-labelled" alt="The rotor station of the 150 exploded into its parts, each labelled." sizes="(max-width: 700px) 100vw, 58vw" /><figcaption className="meta">The rotor, taken apart</figcaption></figure>
          <div className="ap-rotor-side">
            <figure data-drift="40"><Pic name="details/aplomb150-v10-blade-root" alt="A blade fading into its plain moulded root." sizes="(max-width: 700px) 100vw, 40vw" /></figure>
            <figure data-drift="75"><Pic name="details/aplomb150-v10-material-board" alt="The material board: a row of graphite, grey, white and orange samples." sizes="(max-width: 700px) 100vw, 40vw" /></figure>
          </div>
        </div>
        <Decision>Service panels go where a person can stand. On these aircraft that means the ends, not the sides.</Decision>
      </Section>

      <Section title="How it got here." id="ap-origin" at="middle" intro="It began with a question: what if the cargo was the main character? I drew six answers, and each one holds the load its own way.">
        <ul className="grid-12 ap-concepts">
          {concepts.map(([name, line], index) => (
            <li key={name} data-drift={[-30, 45, 10, 40, -25, 60][index]} data-sway="0.7">
              <AplombSwap a={still(`origin/r1-${name}-hero`, '')} b={still(`origin/r1-${name}-dock`, '')} aLabel={`${name[0].toUpperCase()}${name.slice(1)}, flying`} bLabel="Docked" className="ap-concept" sizes="(max-width: 700px) 100vw, 33vw" />
              <p><strong>{name[0].toUpperCase() + name.slice(1)}.</strong> {line}</p>
            </li>
          ))}
        </ul>
        <div className="grid-12 ap-family">
          <p className="ap-side">Halo, Crane and Tandem stayed, as a small, medium and large family. Then came the parts they share, then the colour and the name. The orange bumpers went later.</p>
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

      <Section title="A skin you can see through." id="ap-build" at="right" intro="Part of the shell is frosted, so you can see the frame and equipment underneath. It took some balancing. Too much frost hid everything, and too little looked like glass.">
        <div className="grid-12 ap-translucent">
          <p className="ap-side">I worked it out on the 400 first, then carried it to the other two.</p>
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
      </Section>

      <Section title="Out of the studio." id="ap-expressions" tone="ink" intro="Same aircraft, very different places.">
        <figure className="ap-bleed"><Pic name="expressions/aplomb400-breakaway-a2-detail-4k" alt="The 400 at dusk over a maritime pod station, lifting its pod clear of the deck." /><figcaption className="grid-12 meta"><span>Breakaway, a pod station at sea</span></figcaption></figure>
        <header className="grid-12 ap-sub">
          <h3 className="ap-h3">Worlds built for it.</h3>
          <p>I built four places for the 400, each from a single material, and sketched every camera position before rendering it.</p>
        </header>
        <div className="grid-12 ap-worlds">
          {worlds.map((world, index) => {
            const [file, width, height] = world.sketch;
            return (
              <figure key={world.name} data-drift={[-30, 60, 25, -40][index]}>
                <AplombSwap className="ap-world" a={still(world.render, world.alt)} b={{ src: `${base}scenes/${file}.svg`, width, height, alt: '' }} aLabel={world.name} bLabel="Camera sketch" sizes="(max-width: 700px) 100vw, 58vw" />
                <figcaption className="sr-only">{world.alt}</figcaption>
              </figure>
            );
          })}
        </div>
      </Section>

      <Section title="Orange means touch here." id="ap-brand" at="middle" intro="The brand follows the product: off-white, graphite, a number, and one orange that only marks what a person touches.">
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
        <figure className="ap-brand-hero" data-drift="80" data-sway="1"><Pic name="brand/aplomb400-04-fisheye-plunge" alt="The 400 cut out on the page, plunging towards the camera through a fisheye lens." /></figure>
        <div className="grid-12 ap-brand-note"><p className="ap-side">For marketing I pushed the angles and cut the aircraft out, so it can sit on any layout.</p></div>
      </Section>

      <Section title="Up, across, gently down." id="ap-motion" intro="I animated the 400 doing its one job, and slowed the rotors so you can see the blades.">
        <div className="grid-12">
          <AplombClips clips={clips.map(([name, title, label]) => ({ src: `${base}motion/aplomb400-${name}.mp4`, poster: `${base}motion/aplomb400-${name}.jpg`, name: title, label }))} />
        </div>
      </Section>

      <section className="ap-chapter ap-shell ap-close" aria-labelledby="ap-close">
        <header className="grid-12 ap-head" data-at="left">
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
