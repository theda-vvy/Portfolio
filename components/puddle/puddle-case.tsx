/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { pcWordmark } from '@/lib/puddle-vectors';
import { LinkArrow } from '@/components/link-arrow';
import { BakeShapes, ClipDefs, FinishReader, ForecastBoard, Grounds, Land, Loop, MaskWindow, OpenSign, PatternBoard, Pic, Rounds, Wordmark } from '@/components/puddle/puddle-interactive';

/** A section opens on a cobalt rule: its number and name on the left, the statement in Colus, then a short intro. */
function Head({ id, num, name, title, children }: { id: string; num: string; name: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Land as="header" className="grid-12 pc-head">
      <p className="pc-label meta pc-in"><span>{num}</span>{name}</p>
      <h2 id={id} className="pc-h2 pc-in">{title}</h2>
      {children && <div className="pc-intro pc-in">{children}</div>}
    </Land>
  );
}

const il = (group: string, name: string) => `il/${group}/${name}`;
const blue = (group: string, name: string) => `il-blue/${group}/${name}`;

const forecasts = [
  { weather: 'Drizzle', line: 'Rain again? Brilliant.', art: blue('01-everyday', '03-brolly-weather'), alt: 'Puddle under a big orange brolly in the rain.' },
  { weather: 'Downpour', line: 'Waiting in the rain? We’d have brought biscuits.', art: blue('01-everyday', '04-puddle-in-a-puddle'), alt: 'Puddle sitting happily in a puddle.' },
  { weather: 'Sea fret', line: 'Kettle’s on. Come in.', art: blue('01-everyday', '01-brew-break'), alt: 'Puddle sitting down with a hot drink.' },
  { weather: 'Washout', line: 'Picnic cancelled? More for the sofa.', art: blue('01-everyday', '06-zen'), alt: 'Puddle sitting cross-legged, eyes closed, with a croissant on her head.' },
  { weather: 'Grey all day', line: 'Proper butter. Slow bakes.', art: blue('01-everyday', '08-by-the-oven'), alt: 'Puddle dozing beside a warm oven.' },
];

const rounds = [
  { label: 'Round 1', title: 'Three silhouettes', note: 'I started with solid shapes. If she reads as a duck in flat cobalt, she will read anywhere. A was a rubber duck, B a mallard, C a taller bird with a long neck.', images: [
    { name: 'process/redraw-0', alt: 'Silhouette A: big round head, short neck.', caption: 'A · Duckling' },
    { name: 'process/redraw-1', alt: 'Silhouette B: slimmer head on a real neck, fuller chest.', caption: 'B · Mallard' },
    { name: 'process/redraw-2', alt: 'Silhouette C: small head, long upright neck.', caption: 'C · Tall', dropped: true },
  ] },
  { label: 'Round 2', title: 'Pick the Mallard', note: 'The Duckling was friendly but generic. The tall option was elegant, but it kept reading as a goose, so I dropped it. The Mallard had the right attitude: balanced, a little more grown-up, still soft.', images: [
    { name: 'process/redraw-3', alt: 'Option A, the Duckling, drawn in line.', caption: 'A · Too generic', dropped: true },
    { name: 'process/redraw-8', alt: 'Option B, the Mallard, drawn in line.', caption: 'B · Chosen' },
    { name: 'process/redraw-13', alt: 'Option C, the tall duck, drawn in line.', caption: 'C · Read as a goose', dropped: true },
  ] },
  { label: 'Round 3', title: 'Tighten the line', note: 'The neck became one smooth S-curve. The beak tucked behind the head line so it grows out of her face, and her weight moved lower into the chest.', images: [
    { name: 'process/mallard-0', alt: 'The Mallard before refinement.', caption: 'Before' },
    { name: 'process/mallard-1', alt: 'The Mallard after refinement, with a smoother neck and tucked beak.', caption: 'After' },
  ] },
  { label: 'Round 4', title: 'Legs or no legs', note: 'Floating wellies were closer to the first sketch, but action poses were hard to read. Stick legs let her stomp, kick and splash, and every welly joke got better.', images: [
    { name: 'process/mallard-3', alt: 'Puddle with detached, floating wellies.', caption: 'Floating wellies', dropped: true },
    { name: 'process/mallard-2', alt: 'Puddle with little stick legs into her wellies.', caption: 'Stick legs · Chosen' },
  ] },
  { label: 'Round 5', title: 'Lock the details', note: 'The final rules: one continuous outline, a scooped “quacky” beak, T-capped stick legs and notched wellies. Simple enough for an icon, expressive enough for a full scene.', images: [
    { name: 'process/nearly-locked-3', alt: 'Close-up of the scooped beak.', caption: 'Quacky beak' },
    { name: 'process/nearly-locked-4', alt: 'Close-up of the T-capped legs and notched wellies.', caption: 'T-caps and notched wellies' },
    { name: 'process/nearly-locked-5', alt: 'Close-up of a kick, with drips off the toe.', caption: 'The kick' },
  ] },
  { label: 'Round 6', title: 'Test her small', note: 'At icon size the crayon drops away and the line thickens. She still reads as Puddle.', images: [
    { name: 'process/nearly-locked-20', alt: 'Puddle drawn small with a heavy line.', caption: 'Small size' },
    { name: 'process/nearly-locked-21', alt: 'Puddle’s head in a Welly Yellow circle, as an app icon.', caption: 'Icon' },
  ] },
];

const everyday = [
  ['01-brew-break', 'Brew break', 'Puddle sitting with a takeaway cup.'],
  ['02-up-on-the-swing', 'Up on the swing', 'Puddle on a swing, seen from the front.'],
  ['03-brolly-weather', 'Brolly weather', 'Puddle under an orange brolly in the rain.'],
  ['04-puddle-in-a-puddle', 'Puddle in a puddle', 'Puddle sitting in a blue puddle.'],
  ['05-big-hug', 'Big hug', 'Puddle hugging a croissant, with hearts.'],
  ['06-zen', 'Zen', 'Puddle sitting cross-legged with a croissant balanced on her head.'],
  ['07-edies-recipes', 'Edie’s recipes', 'Puddle reading a recipe card.'],
  ['08-by-the-oven', 'By the oven', 'Puddle dozing by a warm oven.'],
  ['09-tee-hee', 'Tee-hee', 'Puddle giggling behind her wing.'],
];
const signature = [
  ['01-squeeze', 'Squeeze', 'Puddle squeezing a croissant under her wing, with a heart.'],
  ['02-spotted', 'Spotted', 'Puddle running towards a croissant on the floor.'],
  ['03-dunk', 'Dunk', 'Puddle dunking a pastry into a cup on a stool.'],
  ['04-stomp', 'Stomp', 'Puddle stomping in the rain with a croissant tucked under her wing.'],
  ['05-outcold', 'Out cold', 'Puddle asleep, her wellies kicked off.'],
  ['06-notsharing', 'Not sharing', 'Puddle walking off with a bag marked Mine.'],
];
const sheet = ['01-standing', '03-front', '04-back', '05-tuck', '06-offer', '07-cradle', '08-expr-hello', '09-expr-quack', '10-expr-delighted', '11-expr-shy', '12-expr-snoozing', '13-expr-unimpressed', '14-expr-curious', '02-puddle-stomp'];
const sheetNames: Record<string, string> = { '01-standing': 'Side', '03-front': 'Front', '04-back': 'Back', '05-tuck': 'Tuck', '06-offer': 'Offer', '07-cradle': 'Cradle', '08-expr-hello': 'Hello', '09-expr-quack': 'Quack', '10-expr-delighted': 'Delighted', '11-expr-shy': 'Shy', '12-expr-snoozing': 'Snoozing', '13-expr-unimpressed': 'Unimpressed', '14-expr-curious': 'Curious', '02-puddle-stomp': 'Stomp' };
const counter = [
  ['harbour-croissant', 'Harbour croissant'], ['cinnamon-knot', 'Cinnamon knot'], ['victoria-sponge', 'Victoria sponge'],
  ['lemon-drizzle-loaf', 'Lemon drizzle loaf'], ['ginger-parkin', 'Ginger parkin'], ['sea-salt-cookie', 'Sea salt cookie'],
  ['builders-flat-white', 'Builder’s flat white'], ['sea-fret-latte', 'Sea fret latte'], ['pot-of-tea-for-one', 'Pot of tea for one'],
];

const swatches = [
  { name: 'Cobalt', hex: '#031494', role: 'Anchor', ink: '#FFF7E6', blue: true },
  { name: 'Cream', hex: '#FFF7E6', role: 'Support', ink: '#031494' },
  { name: 'Paper', hex: '#FBF0D9', role: 'Support', ink: '#031494' },
  { name: 'Marmalade', hex: '#F26A2E', role: 'Accent · her beak', ink: '#FFF7E6' },
  { name: 'Welly Yellow', hex: '#F5C330', role: 'Accent · her boots', ink: '#031494' },
  { name: 'Mint', hex: '#E6F4D4', role: 'Soft ground', ink: '#031494' },
  { name: 'Pink', hex: '#FDE1DA', role: 'Soft ground', ink: '#031494' },
  { name: 'Sky', hex: '#DCE7FC', role: 'Soft ground', ink: '#031494' },
  { name: 'Night', hex: '#2A3BB0', role: 'Depth', ink: '#FFF7E6', blue: true },
];

const patterns = [
  { key: 'lamination', name: 'Lamination', source: 'The layers of croissant dough' },
  { key: 'crumb-field', name: 'Crumb Field', source: 'The open crumb of a sliced loaf' },
  { key: 'tea-towel', name: 'Tea Towel', source: 'The classic kitchen check' },
  { key: 'plait', name: 'Plait', source: 'Braided dough' },
];
const colourways = [
  { key: 'cobalt-on-cream', name: 'Cobalt on cream' },
  { key: 'cream-on-cobalt', name: 'Cream on cobalt' },
  { key: 'cobalt-on-mint', name: 'Cobalt on mint' },
  { key: 'marmalade-on-pink', name: 'Marmalade on pink' },
];
const roundOne = [
  ['proper-drizzle--cobalt-on-cream', 'Proper Drizzle'], ['puddle-ripple--cobalt-on-cream', 'Puddle Ripple'], ['welly-parade--cobalt-on-cream', 'Welly Parade'],
  ['just-puddle--cobalt-on-cream', 'Just Puddle'], ['crumb-trail--cobalt-on-cream', 'Crumb Trail'],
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
const shapes = [
  { key: 'baguette', name: 'Baguette', mine: true },
  { key: 'bun', name: 'Bun', mine: true },
  { key: 'croissant', name: 'Croissant', mine: false },
  { key: 'cinnamon-swirl', name: 'Cinnamon swirl', mine: false },
  { key: 'sourdough-boule', name: 'Sourdough boule', mine: false },
];

const flow = [
  { name: 'web/d-how', alt: 'Three steps to a warm bag: fill your bag, pick a time, find the wellies, each with a crayon illustration.', caption: 'How it works, in three steps' },
  { name: 'web/d-counter', alt: 'Today’s counter: pastries with photos, prices and filters for pastries, coffee and the morning box.', caption: 'The counter' },
  { name: 'web/d-sheet', alt: 'The bag sheet: three items, a total, a collection time and a name for the bag.', caption: 'Pick a collection time' },
  { name: 'web/d-done', alt: 'The bag-full moment: See you soon, Edie, with the yellow wellies.', caption: 'Bag full' },
];
const phones = [
  { name: 'web/m-hero', alt: 'Mobile hero: Rain again? Brilliant., with Puddle on Welly Yellow.' },
  { name: 'web/m-counter-added', alt: 'Mobile counter with three items in the bag and a checkout bar.' },
  { name: 'web/m-sheet', alt: 'Mobile bag sheet with collection times.' },
  { name: 'web/m-done', alt: 'Mobile confirmation: See you soon, Edie.' },
];

const uses: { name: string; alt: string; caption: string; cols: string; drop?: boolean }[] = [
  { name: 'mock/billboard-mockup-12-final', alt: 'Cobalt billboard on a street wall: Waiting in the rain? We’d have brought biscuits, beside a stack of cookies.', caption: 'Billboard', cols: '1 / 13' },
  { name: 'mock/instagram-post-17', alt: 'Two printed menus, cream and pink, with Puddle by the oven and on her swing, under a plait border.', caption: 'Menus', cols: '1 / 7' },
  { name: 'mock/frame-33', alt: 'A croissant cropped in a pastry mask on cobalt, with a welly sticker and a wave edge.', caption: 'Pastry mask on social', cols: '7 / 13', drop: true },
  { name: 'mock/frame-36', alt: 'Cobalt post with the round Est. 1952 badge and a flat white.', caption: 'Roundel', cols: '2 / 7' },
  { name: 'mock/instagram-post-18', alt: 'Milk poured into coffee with the wordmark and a cream plait border.', caption: 'Plait pattern', cols: '8 / 13' },
  { name: 'mock/frame-39', alt: 'A shop window with the wordmark and a hand holding a cookie behind the glass.', caption: 'Shop window', cols: '1 / 7', drop: true },
  { name: 'mock/frame-44', alt: 'Cobalt post reading Since 1952, with the roundel and a flying welly.', caption: 'Since 1952', cols: '7 / 12' },
  { name: 'mock/03-oversize-t-shirt', alt: 'A cobalt T-shirt printed with the cream baguette Bake Shape.', caption: 'Baguette Bake Shape on a tee', cols: '1 / 8' },
  { name: 'mock/frame-35', alt: 'Sky blue post reading Cookies for bad weather. Since 1952, with a cream and cobalt pastry box.', caption: 'Pastry box', cols: '8 / 13', drop: true },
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
            <p className="pc-lede">A brand identity for a family bakery on the Whitby coast, built around a duck in yellow wellies and one idea: bad weather is the best reason to go to the bakery.</p>
          </div>
          <div className="pc-hero-art">
            <span className="pc-rain" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
            <Pic name={il('04-website', 'hero-stomp')} alt="Puddle stomping through a puddle in her yellow wellies, a croissant tucked under her wing." sizes="(max-width: 700px) 80vw, 40vw" loading="eager" className="pc-hero-duck" />
          </div>
          <dl className="pc-facts">
            <div><dt className="meta">Client</dt><dd>Puddle &amp; Crumb, a bakery and coffee shop in Whitby, est. 1952 (fictional)</dd></div>
            <div><dt className="meta">Type</dt><dd>Self-initiated concept</dd></div>
            <div><dt className="meta">Scope</dt><dd>Strategy, verbal identity, logo, mascot, illustration, patterns, image masks, order-first website</dd></div>
            <div><dt className="meta">Brand idea</dt><dd>Biscuit Weather</dd></div>
          </dl>
        </div>
      </section>

      <section className="pc-section" aria-labelledby="pc-challenge">
        <Head id="pc-challenge" num="01" name="The challenge" title="Every seaside bakery looks the same.">
          <p>Driftwood, bunting, a script logo, sea blue and white. Whitby has a real problem on top of that: it rains a lot, and wet days empty the high street.</p>
          <p>I wanted the weather to become a reason to visit. The identity also had to be warm enough for a family business and organised enough to run a modern order-ahead website.</p>
        </Head>
      </section>

      <section className="pc-section pc-cobalt" aria-labelledby="pc-idea">
        <Head id="pc-idea" num="02" name="The idea" title={<>Biscuit Weather.</>}>
          <p>I turned the weather into the invitation. Biscuit Weather treats a grey, drizzly day as the right moment for a pastry and a hot drink. The tagline says it with a shrug: <em>Rain again? Brilliant.</em></p>
          <p>Everything else follows from that cheerful refusal to be miserable. Pick a forecast to hear how the bakery answers it.</p>
        </Head>
        <Land className="grid-12 pc-body"><div className="pc-wide pc-in"><ForecastBoard items={forecasts} /></div></Land>
      </section>

      <section className="pc-section" aria-labelledby="pc-puddle">
        <Head id="pc-puddle" num="03" name="Puddle" title="A duck who loves the rain.">
          <p>Puddle gives the idea a face and carries the tone. She took three directions and six rounds to get right. I’ve kept the rejected options here, because the editing is the story.</p>
        </Head>
        <Land className="grid-12 pc-body"><div className="pc-wide pc-in"><Rounds rounds={rounds} /></div></Land>

        <Land as="header" className="grid-12 pc-sub">
          <h3 className="pc-h3 pc-in">Then she needed a life.</h3>
          <p className="pc-intro pc-in">From the locked drawing I built a library: 9 everyday scenes, 6 signature poses, a 14-pose character sheet, website spots and 9 counter illustrations. Her wings work like little arms but never grow fingers.</p>
          <div className="pc-loop pc-in"><Loop src="/projects/puddle-and-crumb/video/library-loop.mp4" poster="/projects/puddle-and-crumb/video/library-loop.webp" label="Short loop: the wordmark, then Puddle on her swing, hugging a croissant and reading a recipe." width={720} height={900} /></div>
        </Land>
        <Land as="ul" className="grid-12 pc-everyday">
          {everyday.map(([file, name, alt]) => (
            <li key={file} className="pc-in"><figure><Pic name={il('01-everyday', file)} alt={alt} sizes="(max-width: 700px) 45vw, 28vw" /><figcaption className="meta">{name}</figcaption></figure></li>
          ))}
        </Land>
        <Land className="pc-signature">
          <div className="grid-12">
            <p className="pc-label meta pc-in"><span>6</span>Signature poses</p>
            <ul className="pc-signature-row">
              {signature.map(([file, name, alt]) => (
                <li key={file} className="pc-in"><figure><Pic name={il('02-signature', file)} alt={alt} sizes="(max-width: 700px) 45vw, 16vw" /><figcaption className="meta">{name}</figcaption></figure></li>
              ))}
            </ul>
          </div>
        </Land>
        <Land className="grid-12 pc-sheet">
          <p className="pc-label meta pc-in"><span>14</span>Character sheet</p>
          <ul className="pc-sheet-row pc-in">
            {sheet.map(file => <li key={file}><Pic name={il('03-character', file)} alt={`Puddle, ${sheetNames[file].toLowerCase()}.`} sizes="(max-width: 700px) 30vw, 9vw" /><span className="meta">{sheetNames[file]}</span></li>)}
          </ul>
        </Land>
        <Land className="grid-12 pc-counter">
          <div className="pc-counter-text pc-in">
            <p className="pc-label meta"><span>9</span>The counter</p>
            <p>Each bake on the menu is drawn in Puddle’s line. The first round was flat; the second turned everything to a three-quarter view so the cakes and cups have weight.</p>
            <div className="pc-counter-rounds">
              <figure><Pic name="process/counter-r1" alt="First round of counter illustrations, drawn flat." sizes="(max-width: 700px) 45vw, 14vw" /><figcaption className="meta">First round, flat</figcaption></figure>
              <figure><Pic name="process/counter-r2" alt="Second round of counter illustrations, in three-quarter view." sizes="(max-width: 700px) 45vw, 14vw" /><figcaption className="meta">Second round, three-quarter</figcaption></figure>
            </div>
          </div>
          <ul className="pc-counter-grid pc-in">
            {counter.map(([file, name]) => <li key={file}><Pic name={il('05-pastries-coffee', file)} alt={`${name}, crayon illustration.`} sizes="(max-width: 700px) 30vw, 14vw" /><span className="meta">{name}</span></li>)}
          </ul>
        </Land>
      </section>

      <section className="pc-section pc-paper" aria-labelledby="pc-finish">
        <Head id="pc-finish" num="04" name="Finishes" title="Hand-made, still vector.">
          <p>Clean vectors looked too digital for a 1950s family bakery, so I gave the drawings a printed finish. Crayon adds grain and a slight wobble to every line, with deeper cobalt outlines, and still exports as SVG. Overshoot sets the cream fill slightly off the outline, like a print that hasn’t quite lined up.</p>
          <p>Every finish has a cobalt version. The colours stay the same and the exposed cream is widened, so nothing is recoloured. Move across the drawing to compare.</p>
        </Head>
        <Land className="grid-12 pc-body"><div className="pc-wide pc-in"><FinishReader /></div></Land>
      </section>

      <section className="pc-section" aria-labelledby="pc-colour">
        <Head id="pc-colour" num="05" name="Colour and type" title="Cobalt, cream and a pair of wellies.">
          <p>Cobalt is the anchor, supported by Cream and Paper. Marmalade and Welly Yellow are the accents, taken straight from Puddle’s beak and boots. Mint, Pink and Sky are soft grounds, and Night adds depth. Hover a colour to set the ground.</p>
        </Head>
        <Land className="grid-12 pc-body"><div className="pc-wide pc-in"><Grounds swatches={swatches} art={{ light: il('01-everyday', '05-big-hug'), blue: blue('01-everyday', '05-big-hug'), alt: 'Puddle hugging a croissant.' }} /></div></Land>
        <Land className="grid-12 pc-type">
          <div className="pc-type-display pc-in">
            <p className="pc-label meta"><span>Display</span>Colus</p>
            <p className="pc-type-big" aria-hidden="true">Rain again? Brilliant.</p>
            <p className="pc-type-note">A carved, old-shopfront feel. Used in capitals for headlines and signs.</p>
          </div>
          <div className="pc-type-body pc-in">
            <p className="pc-label meta"><span>Body</span>Figtree</p>
            <p className="pc-type-mid" aria-hidden="true">Warm pastries and proper coffee from the hut on Henrietta Street. Order now, collect it warm by the yellow wellies.</p>
            <p className="pc-type-note">Plain and friendly, so the display face and Puddle can do the talking.</p>
          </div>
        </Land>
      </section>

      <section className="pc-section pc-paper" aria-labelledby="pc-patterns">
        <Head id="pc-patterns" num="06" name="Patterns" title="From the bakehouse, not the sky.">
          <p>My first round used weather motifs: raindrops, ripples, wellies, puddles. They were charming but too literal. You could guess each one from its name.</p>
          <p>The second round took its patterns from the craft of baking, and I cut it down to four. They share one line weight, one wave and one gap, so any two can sit together, and they stay quiet so they never compete with Puddle.</p>
        </Head>
        <Land className="grid-12 pc-round-one">
          <p className="pc-label meta pc-in"><span>Round 1</span>Wet Weather · set aside</p>
          <ul className="pc-round-one-row pc-in">
            {roundOne.map(([file, name]) => <li key={file}><Pic name={`pattern-s1/${file}`} alt={`${name} pattern from the first round.`} sizes="(max-width: 700px) 30vw, 12vw" /><span className="meta">{name}</span></li>)}
          </ul>
        </Land>
        <Land className="grid-12 pc-body">
          <p className="pc-label meta pc-in pc-full"><span>Final</span>The Bakehouse Collection · four patterns, four colourways</p>
          <div className="pc-wide pc-in"><PatternBoard patterns={patterns} colourways={colourways} /></div>
        </Land>
      </section>

      <section className="pc-section" aria-labelledby="pc-shapes">
        <Head id="pc-shapes" num="07" name="Shapes and masks" title="Shapes you can bake into a layout.">
          <p>Eight pastry masks crop photography into a croissant, a cinnamon swirl or a slice of Victoria sponge. Each is modelled from soft pieces pressed together, then traced as one smooth line.</p>
          <p>Alongside them sit five Bake Shapes. The baguette and bun are my own drawings; I added the croissant, cinnamon swirl and sourdough boule to match. They work as masks, stickers, packaging marks or social frames.</p>
        </Head>
        <Land className="grid-12 pc-body"><div className="pc-wide pc-in"><MaskWindow masks={masks} fill="/projects/puddle-and-crumb/web/placeholder-croissant.webp" /></div></Land>
        <Land className="grid-12 pc-body pc-body-tight"><div className="pc-wide pc-in"><BakeShapes shapes={shapes} /></div></Land>
      </section>

      <section className="pc-section pc-paper" aria-labelledby="pc-site">
        <Head id="pc-site" num="08" name="The website" title="Order first, by the yellow wellies.">
          <p>The site puts ordering first: pick your bake, pick a collection time, and find the wellies at the counter. Puddle guides each step. The hut has an open and a closed state, so the page always tells you what you can do right now, and a full bag gets its own small moment.</p>
        </Head>
        <Land className="grid-12 pc-body"><div className="pc-wide pc-in"><OpenSign /></div></Land>
        <Land as="ul" className="grid-12 pc-flow">
          {flow.map((item, index) => (
            <li key={item.name} className="pc-in"><figure><div className="pc-browser"><span className="pc-browser-dots" aria-hidden="true"><i /><i /><i /></span><Pic name={item.name} alt={item.alt} sizes="(max-width: 700px) 92vw, 45vw" /></div><figcaption className="meta"><span>{String(index + 1).padStart(2, '0')}</span>{item.caption}</figcaption></figure></li>
          ))}
        </Land>
        <Land as="ul" className="grid-12 pc-phones">
          {phones.map(item => <li key={item.name} className="pc-in"><div className="pc-phone"><Pic name={item.name} alt={item.alt} sizes="(max-width: 700px) 45vw, 20vw" /></div></li>)}
        </Land>
      </section>

      <section className="pc-section" aria-labelledby="pc-use">
        <Head id="pc-use" num="09" name="In use" title="Out in Whitby.">
          <p>The same system on a billboard, a menu, a shop window and a T-shirt. These are mockups, and the photography in them is placeholder.</p>
        </Head>
        <Land className="grid-12 pc-uses">
          {uses.map(item => (
            <figure key={item.name} className="pc-in" data-drop={item.drop || undefined} style={{ gridColumn: item.cols }}>
              <Pic name={item.name} alt={item.alt} sizes={item.cols === '1 / 13' ? '100vw' : '(max-width: 700px) 92vw, 50vw'} />
              <figcaption className="meta">{item.caption}</figcaption>
            </figure>
          ))}
        </Land>
      </section>

      <section className="pc-section pc-cobalt pc-outcome" aria-labelledby="pc-outcome">
        <Head id="pc-outcome" num="10" name="Outcome" title="One idea, all the way down.">
          <p>A complete, flexible identity: one idea that runs through the tagline, the character, the finishes, the patterns and the product. It stretches from a takeaway cup to a website without losing its warmth.</p>
        </Head>
        <Land className="grid-12 pc-close">
          <div className="pc-close-art pc-in"><Pic name={blue('02-signature', '05-outcold')} alt="Puddle asleep with her wellies kicked off." sizes="(max-width: 700px) 70vw, 30vw" /></div>
          <div className="pc-credits pc-in">
            <h3 className="meta">Credits and project status</h3>
            {project.credits.map(credit => <p key={credit}>{credit}</p>)}
            <p>{project.projectStatus}</p>
            <a className="pc-cta" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
        </Land>
      </section>

      {next && next.slug !== project.slug && <a className="next-project pc-next" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
