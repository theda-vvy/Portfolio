/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { Close, CoinRow, Drawings, Drift, Film, Logo, Opening, Orbit, Passing, Pattern, Seen, Sketches, Structure, Swing, Tilt, Traveller, Turntable } from '@/components/tiva/tiva-interactive';

const ROOT = '/projects/tiva';

function Poster({ name, alt }: { name: string; alt: string }) {
  return <img className="tv-poster" src={`${ROOT}/posters/${name}.webp`} srcSet={`${ROOT}/posters/${name}-s.webp 450w, ${ROOT}/posters/${name}.webp 900w`} sizes="(max-width: 760px) 46vw, 22vw" alt={alt} width={900} height={1125} loading="lazy" decoding="async" />;
}
function Scene({ name, alt, width, height }: { name: string; alt: string; width: number; height: number }) {
  return <img src={`${ROOT}/scenes/${name}.webp`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
}
function Head({ id, title, children, className = '' }: { id: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return <header className={`tv-head ${className}`} data-motion="rise"><h2 id={id}>{title}</h2>{children}</header>;
}

/* The lead line says what Tiva does. The second line is the wink, for anyone who looks twice. */
const drawings = [
  { name: 'Tally', line: 'Every move, counted.', wink: 'Five marks. Zero surprises.' },
  { name: 'Abacus', line: 'Know what it can unlock.', wink: 'This is what a portfolio looks like up close.' },
  { name: 'Cowrie', line: 'Value has always changed form.', wink: 'No app. Worked for centuries.' },
  { name: 'Coin stack', line: 'One source. Endless reach.', wink: 'From down here, one stack looks like a skyline.' },
  { name: 'Bridge', line: 'From holding to spending.', wink: 'You’re standing on the integration.' },
  { name: 'Crane', line: 'We lift. You launch.', wink: 'Nice view of your launch from here.' },
  { name: 'Vault', line: 'Secure enough to forget about.', wink: 'Auditors love this angle.' },
  { name: 'Padlock', line: 'Locked in. Still working.', wink: 'It’s watching the market. And you, a little.' },
];

const coins = [
  { key: 'naira', name: 'Naira' }, { key: 'usdc', name: 'USDC' }, { key: 'dollar', name: 'Dollar' }, { key: 'ethereum', name: 'Ethereum' }, { key: 'applepay', name: 'Apple Pay' },
  { key: 'bitcoin', name: 'Bitcoin' }, { key: 'usdt', name: 'USDT' }, { key: 'googlepay', name: 'Google Pay' }, { key: 'solana', name: 'Solana' }, { key: 'ripple', name: 'Ripple' },
];

const wall: { name: string; alt: string }[][] = [
  [
    { name: 'arch', alt: 'Orange poster with the steel arch and coin: Infrastructure that helps you offer more to your customers.' },
    { name: 'five', alt: 'Five dark cards in a row: Issue Verve, Visa and Mastercard cards under your brand.' },
    { name: 'tally19', alt: 'White poster with the tally drawing in periwinkle: Built for how money moves here.' },
    { name: 'copper', alt: 'A large copper Tiva coin over silver and navy coins.' },
    { name: 'vault', alt: 'Near-black poster with the vault drawing: What they have, where they need it.' },
    { name: 'phone', alt: 'A titanium card on black: More useful. More meaningful. More possible.' },
  ],
  [
    { name: 'silver', alt: 'A periwinkle Tiva coin among silver coins: Built for how money moves here.' },
    { name: 'machinery', alt: 'Periwinkle poster with the crane drawing: Your product. Our machinery.' },
    { name: 'fan', alt: 'Three cards fanned on black: Issue Verve, Visa and Mastercard cards under your brand.' },
    { name: 'white', alt: 'Three steel frames filling with gel under an orange band.' },
    { name: 'stack', alt: 'Orange poster with the fish-eye coin stack: One source. Endless reach.' },
    { name: 'layers', alt: 'Two patterned metal cards: Cards with your name. Infrastructure with ours.' },
  ],
  [
    { name: 'peritall', alt: 'Steel, gel and coins on periwinkle: Infrastructure that helps you offer more to your customers.' },
    { name: 'abacus17', alt: 'Cream poster with the fish-eye abacus in orange: Built for how money moves here.' },
    { name: 'rails', alt: 'Silver coins on black: Your crypto assets, on rails built here.' },
    { name: 'notyet', alt: 'Three upright cards: You know what they need. Stop saying not yet.' },
    { name: 'access', alt: 'The Tiva coin pressed into gel: Real access needs real infrastructure.' },
    { name: 'macro', alt: 'Close view of three cards on black: What they have, where they need it.' },
  ],
  [
    { name: 'paperfan', alt: 'A fan of cards from pink to black: For the people who choose your business.' },
    { name: 'tally', alt: 'Orange poster with the tally drawing: The oldest record there is, onchain.' },
    { name: 'rise', alt: 'Steel frames and tossed coins: Built for how money moves here.' },
    { name: 'bend', alt: 'A bending silver card on black: Issue Visa and Mastercard cards under your brand.' },
    { name: 'five2', alt: 'Five silver coins on white: More useful. More meaningful. More possible.' },
  ],
  [
    { name: 'blue', alt: 'Blue cards over the rebar drawing: Infrastructure that helps you offer more to your customers.' },
    { name: 'abacus', alt: 'White poster with the fish-eye abacus: For the people who choose your business.' },
    { name: 'trio', alt: 'Periwinkle, copper and silver coins: For the people who choose your business.' },
    { name: 'crane18', alt: 'Near-black poster with the crane drawing: Issue Verve, Visa and Mastercard cards under your brand.' },
    { name: 'periwinkle', alt: 'Steel, gel and coins on periwinkle: Real access needs real infrastructure.' },
    { name: 'single', alt: 'One tilted black card over the pattern: Cards with your name. Infrastructure with ours.' },
  ],
];

const finishes = [
  { film: 'titanium', name: 'Titanium', width: 960, height: 1152, alt: 'Brushed titanium cards turning under a moving light.' },
  { film: 'porcelain', name: 'Porcelain', width: 960, height: 1066, alt: 'Matte porcelain cards turning under a moving light.' },
  { film: 'frost', name: 'Frost', width: 1200, height: 824, alt: 'Frosted translucent cards turning under a moving light.' },
  { film: 'oxide', name: 'Oxide', width: 1200, height: 750, alt: 'Deep blue oxide cards turning under a moving light.' },
];

export function TivaCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="tv">
      <Opening label="The Tiva coin balanced on an arch of steel bars cast in clear resin.">
        <div className="tv-open-copy">
          <a href="/work" className="tv-back"><span aria-hidden="true"><LinkArrow /></span>All work</a>
          <div className="tv-open-words">
            <div className="tv-open-first">
              <Logo className="tv-open-logo" />
              <h1 id="tv-title"><span className="sr-only">Tiva: </span>You weren’t supposed to see this.</h1>
              <p>Tiva is the infrastructure behind other companies’ cards, credit and digital assets. When it works, nobody notices it. The identity shows what is holding everything up.</p>
            </div>
            <p className="tv-open-second">Their app.<br />Our structure.</p>
          </div>
        </div>
      </Opening>

      <section className="tv-turnpoint" aria-labelledby="tv-turn">
        <div className="grid-12 tv-turnpoint-top">
          <Head id="tv-turn" title="I drew what holds a building up."><p>Bars, ties, beams and mats. The steel that disappears inside the concrete, and does all the work.</p></Head>
          <div className="tv-mark" aria-hidden="true">
            <svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="70" pathLength={1} /><path d="M58 10v280M242 10v280M10 58h280M10 242h280" pathLength={1} /></svg>
            <span className="tv-leg tv-leg-mark" data-leg="1-to" data-keep="" />
          </div>
        </div>
        <Sketches label="Twelve pencil drawings of reinforcement: bars, column, beam, mat, grid, vault, starter bars, through bars, blocks, held block, growth and node." />
      </section>

      <Structure label="Steel bars lower onto three plinths, ties lock around them, clear gel rises inside, and the Tiva coin lands on the tallest block." lines={['Structure first.', 'Then it fills.', 'Then it holds.']} />

      <section className="tv-materials" aria-labelledby="tv-materials">
        <Head id="tv-materials" title="Then I tested what it could hold."><p>Felt, gel and coins, all under the same pressure. Drag one to turn it.</p></Head>
        <div className="tv-materials-row">
          <Turntable name="cushion" count={60} width={640} height={800} label="An orange felt cushion squeezed inside a red steel cage, with a coin turning above it." />
          <Film name="growth-orange" width={900} height={900} label="Steel frames filled with orange gel while coins are tossed between them." />
          <Turntable name="cage" count={60} width={720} height={720} seconds={7} label="The cushion and cage seen from below through a fish-eye lens, coins turning above." />
        </div>
      </section>

      <section className="tv-objects" aria-labelledby="tv-objects">
        <Head id="tv-objects" title="Eight things that hold value."><p>One line weight for all of them. Each says something plain about Tiva, then bends when you look closer.</p></Head>
        <Drawings items={drawings} label="Line drawings of a tally, an abacus, a cowrie, a coin stack, a bridge, a crane, a vault and a padlock, bending under a fish-eye lens." />
        <span className="tv-leg tv-leg-objects" data-leg="2-from" data-wait="" aria-hidden="true" />
      </section>

      <Pattern title={<h2 id="tv-pattern">The mark leans over and becomes the pattern.</h2>}>
        {[wall[2][0], wall[4][1], wall[0][1], wall[3][1]].map((item, index) => <div key={item.name} style={{ '--i': index } as CSSProperties}><Poster name={item.name} alt={item.alt} /></div>)}
      </Pattern>

      <section className="tv-cards" aria-labelledby="tv-cards">
        <div className="tv-cards-top">
          <Head id="tv-cards" title="A card has very little room to tell a story."><p>So the finish does the talking. The pattern sits inside the surface and only shows when light crosses it.</p></Head>
          <Passing name="porcelain" count={60} width={1000} height={1110} from={.1} to={.55} still={1} tilt label="Three Tiva cards, one blue and two porcelain, turning and fanning open." />
        </div>
        <ul className="tv-finishes">
          {finishes.map(item => <li key={item.film} data-finish={item.film}><Tilt strength={5}><Film name={item.film} width={item.width} height={item.height} label={item.alt} /></Tilt><p>{item.name}</p></li>)}
        </ul>
        <div className="tv-details">
          <Film name="titanium-detail" width={1200} height={800} label="Close view of light crossing brushed titanium." />
          <Film name="porcelain-detail" width={1200} height={800} label="Close view of light crossing blue porcelain." />
          <Film name="oxide-detail" width={1200} height={800} label="Close view of light crossing blue oxide." />
        </div>
        <div className="tv-fabric">
          <Film name="pleat" className="tv-fabric-lead" width={900} height={900} label="Folded amber paper opening and closing around a dark Tiva card." />
          <Film name="spring" width={900} height={900} label="A frosted card resting on a blue coiled spring that stretches and settles." />
          <Film name="ripple" width={900} height={900} label="A green card with rings of liquid rippling out behind it." />
          <p>Then every card got something to push against.</p>
          <Film name="selvedge" width={900} height={900} label="A deep red ribbon looping around a pale card." />
        </div>
      </section>

      <section className="tv-coins" aria-labelledby="tv-coins">
        <div className="tv-ledge">
          <Passing name="transfer" count={60} width={1200} height={900} from={.12} to={.58} still={.35} label="Bitcoin, Tiva and naira coins rolling along a steel ledge and off the end." />
          <span className="tv-leg tv-leg-ledge" data-leg="3-from" data-wait="" data-after="" aria-hidden="true" />
        </div>
        <Head id="tv-coins" title="Every currency. One centre." />
        <Orbit coins={coins} label="The Tiva coin in the middle, with naira, dollar, Bitcoin, Ethereum, USDC, USDT, Solana, Ripple, Apple Pay and Google Pay coins circling it, each turning on its own axis." />
        <div className="tv-coinfilms">
          <Film name="helix" className="tv-cf-helix" width={1136} height={1280} label="Coins climbing in a spiral around the Tiva coin." />
          <Film name="momentum" className="tv-cf-momentum" width={1280} height={800} label="A line of coins passing momentum from one to the next." />
          <Film name="exchange" className="tv-cf-exchange" width={1280} height={800} label="Coins changing places around the Tiva coin." />
          <Film name="spectrum" className="tv-cf-spectrum" width={1280} height={720} label="A row of translucent coins turning through the colour range." />
          <Film name="weave" className="tv-cf-weave" width={960} height={960} label="Rows of coins turning in a weave." />
          <Film name="silver" className="tv-cf-silver" width={1120} height={840} label="Silver coins turning together." />
          <Film name="occultation" className="tv-cf-occultation" width={1120} height={840} label="One coin passing in front of another." />
        </div>
      </section>

      <section className="tv-use" aria-labelledby="tv-use">
        <Head id="tv-use" title="Then it goes outside." />
        <div className="tv-wear">
          <Swing className="tv-wear-hood" weight={1.5}><Tilt><Scene name="hood" alt="White hoodie with lilac sleeves and the Tiva pattern in the pocket." width={1100} height={1333} /></Tilt></Swing>
          <Swing className="tv-wear-jersey"><Tilt><Scene name="jersey" alt="Lilac jersey with the rebar drawing and pattern sleeves." width={1100} height={1002} /></Tilt></Swing>
          <Swing className="tv-wear-tee" weight={.8}><Tilt><Scene name="teeback" alt="White T-shirt printed We lift. You launch." width={800} height={931} /></Tilt></Swing>
          <Swing className="tv-wear-tee2" weight={.8}><Tilt><Scene name="tee" alt="White T-shirt with a small Tiva logo." width={800} height={911} /></Tilt></Swing>
          <Drift className="tv-wear-books" by={120}><Tilt strength={14}><Scene name="books" alt="Two spiral notebooks covered in the rebar drawing." width={1300} height={975} /></Tilt></Drift>
        </div>

        <div className="tv-street">
          <Seen as="figure" className="tv-lit tv-full"><Scene name="shelter" alt="A bus shelter at night with a lit poster: One pool. Every card." width={1920} height={1080} /></Seen>
          <Seen as="figure" className="tv-lit tv-board"><Tilt strength={6}><Scene name="board" alt="A lit billboard with metal coins: Built for how money moves here." width={1500} height={1168} /></Tilt></Seen>
          <figure className="tv-coinboard"><p>Issue Verve, Visa<br />and Mastercard cards<br /><em>under your brand.</em></p><CoinRow /><div><Logo /><span>tivafinance.com</span></div></figure>
          <Seen as="figure" className="tv-full tv-pan"><Scene name="metro" alt="A wide coin poster above an escalator: Built for how money moves here." width={1920} height={1080} /></Seen>
          <Seen as="figure" className="tv-half tv-pan"><Scene name="park" alt="Three framed posters in a park, showing the drawings on white, black and cream." width={1920} height={1280} /></Seen>
          <Seen as="figure" className="tv-half tv-pan"><Scene name="street" alt="Two pavement signs in evening light, one with the crane and one with a customer." width={1920} height={1080} /></Seen>
          <Seen as="figure" className="tv-half tv-pan tv-tote"><Scene name="tote" alt="A person carrying a patterned Tiva tote bag." width={1920} height={1080} /></Seen>
          <Seen as="figure" className="tv-half tv-pan tv-man"><Scene name="man" alt="Poster of a smiling man holding a card: Become more to the people you serve." width={1000} height={1639} /></Seen>
        </div>

        <div className="tv-wall">
          {wall.map((column, index) => <Drift key={column[0].name} by={[60, -110, 90, -60, 130][index]}>{column.map(item => <Tilt key={item.name} strength={6}><Poster {...item} /></Tilt>)}{column.length < 6 && <span className="tv-wall-coin" data-leg="4-from" data-wait="" aria-hidden="true" />}</Drift>)}
        </div>
      </section>

      <Close label="The structure under the coin comes apart until only the coin is left.">
        <div className="tv-close-words"><h2 id="tv-close">Designed to disappear.</h2><p>When the structure does its job, the coin is all anyone sees.</p></div>
      </Close>

      <section className="tv-end" aria-label="Credits">
        <dl>
          <div><dt>Field</dt><dd>{project.category}</dd></div>
          <div><dt>Work</dt><dd>{project.disciplines.join(', ')}</dd></div>
          <div><dt>Credit</dt><dd>{project.credits.join(' ')}</dd></div>
          <div><dt>Notes</dt><dd>{project.projectStatus}</dd></div>
        </dl>
        <a href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} className="tv-next" />}
      <Traveller />
    </main>
  );
}
