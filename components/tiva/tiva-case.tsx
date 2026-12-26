/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Groups of layers are each one labelled image. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { Draw, Frames, Logo, PatternField, Poster, PosterArt, Rail, Rise, Scene, Settle, Shot, Stairs, Words } from '@/components/tiva/tiva-motion';

/*
 * Tiva is told as a climb: people hear "not yet", the steps are drawn, the steps are built, the steps hold.
 * Every picture comes from the brand application document. The staircase that explains the logo is the one addition.
 */

const APP = '/projects/tiva/app';

/** A cream tab that rises from behind the band and carries one line. */
const Tab = ({ t, children }: { t: string; children: string }) => <p className="tv-tab" data-t={t}><span><Words>{children}</Words></span></p>;

/** Words inside a pinned scene. `t` is when they arrive and, optionally, leave. */
const Say = ({ t, as: Tag = 'p', className = '', children }: { t: string; as?: 'p' | 'h2' | 'h3'; className?: string; children: string }) => <Tag className={`tv-say ${className}`} data-t={t}><Words>{children}</Words></Tag>;

const Photo = ({ name, t, alt, position }: { name: string; t?: string; alt: string; position: string }) => <img className="tv-photo" data-t={t} src={`${APP}/${name}.webp`} srcSet={`${APP}/${name}-s.webp 1100w, ${APP}/${name}.webp 2200w`} sizes="(max-width: 760px) 180vw, 100vw" alt={alt} style={{ objectPosition: position }} decoding="async" fetchPriority={t ? undefined : 'high'} />;

function Intro({ id, title, children, tone = '' }: { id: string; title: string; children: string; tone?: string }) {
  return <section className={`tv-intro ${tone}`} data-rail="b" aria-labelledby={id}><Rise><h2 id={id}><Words>{title}</Words></h2><p>{children}</p></Rise></section>;
}

/** Posters exactly as designed, given room. */
function Row({ ids, label, tone = '', children }: { ids: string[]; label: string; tone?: string; children?: ReactNode }) {
  return <section className={`tv-row ${tone}`} data-rail="off" data-count={ids.length} aria-label={label}>{children}{ids.map((id, index) => <Poster key={id} id={id} delay={(index % 3) * 140} />)}</section>;
}

const voice = [
  { id: '6r', rule: 'Start small.', note: 'Three plain words do more than a promise. The last one takes the colour.' },
  { id: '9l', rule: 'Say who does what.', note: 'The partner’s name goes on the card. Tiva’s work goes underneath it.' },
  { id: '6l', rule: 'Name the real thing.', note: 'If it is a Verve card, it says Verve card.' },
  { id: '10l', rule: 'Then stop talking.', note: 'The same line can come back in another colour and still be enough.' },
];

const reel: { id: string; first: string; second: string; ground: string; ink: string; accent: string; rail: string }[] = [
  { id: '5l', first: 'Launch the programme.', second: 'Leave the lifting.', ground: 'linear-gradient(#FFFDF4,#FFE1B4)', ink: '#1D1C18', accent: '#C26F00', rail: 'o' },
  { id: '14l', first: 'Your product.', second: 'Our machinery.', ground: '#8991F4', ink: '#FFFDF4', accent: '#1D1C18', rail: 'b' },
  { id: '1l', first: 'One source.', second: 'Endless reach.', ground: '#FFA41B', ink: '#FFFDF4', accent: '#724400', rail: 'o' },
  { id: '33r', first: 'For the people who choose', second: 'your business.', ground: '#F6F6F6', ink: '#1D1C18', accent: '#656FF0', rail: 'b' },
  { id: '16r', first: 'What they have,', second: 'where they need it.', ground: '#1D1C18', ink: '#FFFDF4', accent: '#B5BAFF', rail: 'b' },
  { id: '17l', first: 'The oldest record', second: 'there is, onchain.', ground: '#FFA41B', ink: '#FFFDF4', accent: '#FFFDF4', rail: 'o' },
];

const coins: [number, number, number, number][] = [[.6005, .2393, .1676, .2756], [.0644, .2844, .1704, .2652], [.4046, .3474, .1907, .303], [.7644, .4637, .1741, .2356], [.2356, .4778, .1611, .2867]];
const upright: [number, number, number, number][] = [[.5554, .0944, .3267, .5867], [.3217, .1344, .3812, .7194], [.0808, .3411, .3667, .6183]];
const deck = ['4r', '35r', '37l', '38r', '39l'];
const box = ([x, y, width, height]: [number, number, number, number]) => ({ left: `${x * 100}%`, top: `${y * 100}%`, width: `${width * 100}%`, height: `${height * 100}%` });

/** One of the three flat cards that open into colour. */
function ColourCard({ tone, amount, visa }: { tone: 'orange' | 'night' | 'peri'; amount: string; visa?: boolean }) {
  return <div className="tv-cc-face" data-tone={tone}><svg viewBox="0 0 725 445" aria-hidden="true" preserveAspectRatio="xMidYMid slice">{tone !== 'orange' && [[-251, 115], [194, 145], [639, 178], [194, 554], [-251, 524]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}l445 239v206l-445 -239z`} />)}</svg><span>{amount}</span><span>5584 ***********</span>{visa && <b>VISA</b>}</div>;
}

export function TivaCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="tv">

      {/* 1. Nobody notices */}
      <Scene length={5.4} rail="b" className="tv-open" label="Tiva">
        <Photo name="photo10" alt="A smiling shopkeeper takes a card payment." position="58% 30%" />
        <Photo name="photo17" t=".26 .36" alt="A shopkeeper in an apron takes a card from a customer." position="46% 30%" />
        <Photo name="photo1" t=".46 .56" alt="A customer taps a card on a reader held by a shopkeeper." position="72% 40%" />
        <div className="tv-clear" data-t=".68 .78"><Logo /></div>
        <div className="tv-sheet" data-t="-1 0 .06 .18">
          <a href="/work" className="tv-back"><span aria-hidden="true"><LinkArrow /></span>All work</a>
          <div>
            <h1><span className="sr-only">Tiva: </span>A brand for something nobody sees.</h1>
            <p>Tiva is the layer behind other companies’ cards, credit and digital assets. It works best when nobody thinks about it. I gave it an identity people could see, hold and remember.</p>
          </div>
        </div>
        <Tab t=".17 .22 .27 .31">A sale goes through.</Tab>
        <Tab t=".37 .42 .47 .51">Then the next one.</Tab>
        <Tab t=".57 .62 .67 .71">A tap, and on with the day.</Tab>
        <Tab t=".88 .94">Nobody thought about what was underneath. *That is the job.*</Tab>
      </Scene>

      {/* 2. Strategy: the bottom step */}
      <Scene length={5.6} rail="b" className="tv-notyet" label="The problem">
        <div className="tv-asks" data-t="-1 0 .5 .58">
          {['A card with our name on it?', 'A line of credit?', 'A new way to invest?'].map((ask, index) => (
            <div key={ask}><Say t={`${.02 + index * .14} ${.08 + index * .14} .5 .56`} as={index ? 'p' : 'h2'}>{ask}</Say><Say t={`${.09 + index * .14} ${.13 + index * .14} .5 .56`} className="tv-no">Not yet.</Say></div>
          ))}
        </div>
        <div className="tv-stop">
          <Say t=".6 .7" as="h3">You know what they need. *Stop saying “not yet.”*</Say>
          <p className="tv-fade" data-t=".84 .92">Businesses here know what their customers are asking for. What was missing was something solid to stand on. Tiva is the bottom step.</p>
        </div>
        <div className="tv-upright" role="img" aria-label="Three upright cards standing on the striped band.">
          {upright.map((place, index) => <span key={index} style={box(place)} data-t={`${.62 + (2 - index) * .05} ${.76 + (2 - index) * .05}`}><img src={`${APP}/cards7-${index}.webp`} alt="" loading="lazy" /></span>)}
        </div>
      </Scene>

      <Scene length={2.6} rail="b" className="tv-become" label="The answer">
        <Photo name="photo4" t="-1 0" alt="A traveller with headphones and a coffee looks along a station platform." position="62% 6%" />
        <Say t=".12 .4" as="h2">Become more to *the people you serve.*</Say>
        <img className="tv-cowrie" data-t=".5 .74" src={`${APP}/st-cowrie.svg`} alt="" />
      </Scene>

      <Scene length={2.8} rail="o" className="tv-man" label="Who does what">
        <img data-t=".02 .34" src={`${APP}/man.webp`} srcSet={`${APP}/man-s.webp 700w, ${APP}/man.webp 1289w`} sizes="(max-width: 760px) 90vw, 46vw" alt="A man in a green T-shirt holds up a card, standing behind the striped band." loading="lazy" />
        <div>
          <Say t=".3 .52" as="h2">Issue Verve, Visa and Mastercard cards *under your brand.*</Say>
          <p className="tv-fade" data-t=".56 .7">A partner puts its own name on the card. Tiva stands underneath and holds it up. That one arrangement shaped everything that follows.</p>
        </div>
      </Scene>

      <Row ids={['10r', '17r', '1r', '7r', '4l', '12r']} label="The strategy in use" />

      {/* 3. Voice */}
      <Scene length={6} rail="o" className="tv-voice" label="The voice">
        {voice.map((item, index) => {
          const from = index * .25; const last = index === voice.length - 1;
          return (
            <div key={item.id} className="tv-voice-step">
              <div>
                <Say t={`${index ? from : -1} ${index ? from + .07 : 0}${last ? '' : ` ${from + .2} ${from + .25}`}`} as="h2">{item.rule}</Say>
                <p className="tv-fade" data-t={`${index ? from + .05 : -1} ${index ? from + .09 : 0}${last ? '' : ` ${from + .2} ${from + .23}`}`}>{item.note}</p>
              </div>
              <div className="tv-voice-poster" data-t={index ? `${from} ${from + .08}` : '-1 0'}><PosterArt id={item.id} sizes="(max-width: 760px) 70vw, 36vw" /></div>
            </div>
          );
        })}
      </Scene>

      {/* 4. The logo */}
      <Scene length={8} rail="b" className="tv-logo" label="How the logo was made">
        <Stairs parts={{ build: [.03, .15], flat: [.27, .37], turn: [.46, .58], lock: [.62, .68], name: [.78, .88] }} />
        <div className="tv-logo-words">
          <Say t=".02 .08 .2 .25" as="h2">Someone has to build the steps.</Say>
          <Say t=".27 .33 .4 .45">Take away the depth and stairs are only lines.</Say>
          <Say t=".47 .53 .59 .63">Turn half of them over, so they climb from both sides.</Say>
          <Say t=".65 .7 .75 .79">Push them together until nothing moves.</Say>
        </div>
        <p className="tv-fade tv-logo-last" data-t=".9 .96">Access is a climb, and Tiva builds the steps. The symbol is that idea with everything else removed.</p>
      </Scene>

      <Scene length={4.4} rail="b" className="tv-towers" label="The steps, built">
        <div data-t=".02 .9" className="tv-towers-art" role="img" aria-label="Three steel frames of rising height fill with clear gel, and the Tiva coin lands on the tallest."><Frames name="growth" count={150} width={1200} height={900} /></div>
        <Say t="-1 0 .28 .35" as="h2">Three steps again.</Say>
        <Say t=".38 .46 .66 .72" as="h2">This time they carry weight.</Say>
        <Say t=".76 .86" as="h2">Real access needs *real infrastructure.*</Say>
      </Scene>

      <Row ids={['7l', '16l', '27l', '11l', '39r', '27r']} label="The logo and the steps in use" />

      {/* 5. Colour */}
      <Scene length={7.2} rail="off" className="tv-colour" label="Colour">
        <Say t=".02 .07 .11 .15" as="h2">Colour tells you which side of the counter you are on.</Say>
        <div className="tv-cc" data-t=".1 .2">
          <div className="tv-cc-card" style={{ '--k': 0 } as CSSProperties} data-t=".2 .32 .36 .42"><ColourCard tone="orange" amount="$1,500" /></div>
          <div className="tv-cc-card" style={{ '--k': 1 } as CSSProperties} data-t=".42 .54 .58 .64"><ColourCard tone="night" amount="$2,500" /></div>
          <div className="tv-cc-card" style={{ '--k': 2 } as CSSProperties} data-t=".64 .76 2 3"><ColourCard tone="peri" amount="$250" visa /></div>
        </div>
        {[
          { tone: 'orange', at: .24, out: .4, title: 'Orange and yellow are the people.', note: 'The shop, the street, the moment someone gets what they came for.', ids: ['12l', '9r'] },
          { tone: 'night', at: .46, out: .62, title: 'Near-black is for concentration.', note: 'When a card or a structure needs all the attention, the room goes quiet.', ids: ['8l'] },
          { tone: 'peri', at: .68, out: 2, title: 'Periwinkle and sky are the system.', note: 'Cool, steady and always underneath. Cream and white give both pairs room.', ids: ['40l'] },
        ].map(item => (
          <div key={item.tone} className="tv-flood" data-tone={item.tone} data-t={`${item.at} ${item.at + .08} ${item.out} ${item.out + .06}`}>
            <div><Say t={`${item.at + .05} ${item.at + .11} ${item.out} ${item.out + .04}`} as="h3">{item.title}</Say><p className="tv-fade" data-t={`${item.at + .08} ${item.at + .12} ${item.out} ${item.out + .03}`}>{item.note}</p></div>
            <div className="tv-flood-posters">{item.ids.map((id, index) => <div key={id} data-t={`${item.at + .04 + index * .02} ${item.at + .12 + index * .02}`}><PosterArt id={id} sizes="(max-width: 760px) 44vw, 24vw" /></div>)}</div>
          </div>
        ))}
      </Scene>

      {/* 6. Pattern */}
      <Scene length={6} rail="off" className="tv-pattern" label="Pattern">
        <div className="tv-pattern-field" data-t=".04 .22"><PatternField /></div>
        <div className="tv-pattern-rail" aria-hidden="true"><Logo /><span>tivafinance.com</span></div>
        <Say t=".02 .1 .2 .25" as="h2">One step, leaning forward, repeated.</Say>
        <Say t=".47 .53 .6 .65" as="h2">Small, it carries the name.</Say>
        <Say t=".8 .88" as="h2">Large, it takes the whole wall.</Say>
      </Scene>

      <Scene length={3} rail="off" className="tv-fan" label="Pattern on a card">
        <Logo />
        <img data-t=".0 .55" src={`${APP}/s13-o.webp`} srcSet={`${APP}/s13-o-s.webp 900w, ${APP}/s13-o.webp 1920w`} sizes="100vw" alt="A dark Tiva card in front of a folded paper fan, the pattern catching the light." loading="lazy" />
        <Say t=".3 .55" as="h2">Cards with your name. Infrastructure with ours.</Say>
        <p className="tv-fade" data-t=".62 .76">On a card the pattern hides in the finish. It only shows when light crosses it.</p>
      </Scene>

      <section className="tv-shots" data-rail="off" aria-label="Pattern in use">
        <Shot name="s19" alt="A person carries a Tiva tote bag with the pattern in soft yellow and two stickers." className="tv-tote" position="var(--at, 74%) 50%" />
        <div className="tv-tent"><Settle><img src={`${APP}/s21-o.webp`} srcSet={`${APP}/s21-o-s.webp 900w, ${APP}/s21-o.webp 1920w`} sizes="(max-width: 760px) 180vw, 100vw" alt="An orange card folded like a tent, with the yellow pattern along the top." width={1920} height={1080} loading="lazy" /></Settle><Rise><p className="tv-big"><Words>Issue Verve, Visa and Mastercard cards *under your brand.*</Words></p></Rise></div>
        <Shot name="s30" alt="A white hoodie with lilac sleeves, stickers on the chest and the pattern on the pocket." position="50% 40%" />
      </section>

      {/* 7. Easter eggs */}
      <Intro id="tv-eggs" title="The steps needed tools, so I drew them.">A bridge, a crane, a stack of coins, an abacus. Each one is something people built to hold value or move it. They look like plans, because this is the part most people never see.</Intro>

      <Scene length={8} className="tv-reel" label="The drawings">
        {reel.map((item, index) => {
          const from = index / reel.length; const step = 1 / reel.length;
          const at = (value: number) => (from + value * step).toFixed(4);
          return (
            <div key={item.id} className="tv-reel-panel" data-t={index ? `${at(-.12)} ${at(.1)}` : '-1 0'} style={{ background: item.ground, '--ink': item.ink, '--accent': item.accent } as CSSProperties}>
              {item.id === '17l' && <svg className="tv-reel-pattern" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{[0, 1, 2, 3].flatMap(column => [0, 1].map(row => <path key={`${column}${row}`} d={`M${column * 445 - 60} ${column * 33 + row * 409 + 60}l445 239v206l-445 -239z`} />))}</svg>}
              <div data-t={`${at(.02)} ${at(.62)}`} className="tv-reel-art"><Draw id={item.id} /></div>
              <Say t={`${at(.1)} ${at(.42)}`} as="h3">{`${item.first} *${item.second}*`}</Say>
              <div className="tv-reel-foot"><Logo /><span>tivafinance.com</span></div>
            </div>
          );
        })}
      </Scene>

      <Row ids={['5l', '14l', '1l', '33r', '16r', '17l']} label="The drawings as posters" />

      <Scene length={3} rail="off" className="tv-vault" label="Secure enough to forget about">
        <svg className="tv-vault-pattern" data-t=".0 .3" viewBox="0 0 1920 1080" preserveAspectRatio="xMinYMax slice" aria-hidden="true">{[[118, 721], [693, 784], [1266, 827], [1839, 865], [-455, 678]].map(([x, y]) => <path key={x} d={`M${x} ${y}l574 308v266l-574 -308z`} />)}</svg>
        <div className="tv-vault-art" data-t=".05 .6"><Draw id="15" /></div>
        <Say t=".28 .5" as="h2">Secure enough *to forget about.*</Say>
        <Logo />
      </Scene>

      <Scene length={3.6} rail="off" className="tv-zoom" label="A drawing becomes a pattern">
        <div className="tv-zoom-art" data-t="-1 0 .05 .62"><Draw id="14l" /></div>
        <Say t="-1 0 .14 .24" as="h2">Step closer and a drawing turns into a pattern.</Say>
        <img data-t=".5 .84" src={`${APP}/s36-o.webp`} srcSet={`${APP}/s36-o-s.webp 900w, ${APP}/s36-o.webp 1920w`} sizes="100vw" alt="Two spiral notebooks, white and periwinkle, covered in an enlarged drawing." loading="lazy" />
      </Scene>

      <section className="tv-shots" data-rail="off" aria-label="Drawings used as pattern">
        <Shot name="s22" alt="A lilac jersey with an enlarged drawing across the front and patterned sleeves." position="50% 30%" />
      </section>
      <Row ids={['35l', '38l']} label="Drawings used as pattern on posters" />

      <Scene length={3.2} rail="off" className="tv-stickers" label="Stickers">
        <Say t="-1 0 .2 .3" as="h2">Fill one in and it becomes a sticker.</Say>
        {['cowrie', 'padlock', 'coins', 'vault'].map((name, index) => <img key={name} className="tv-sticker" data-name={name} data-t={`${.0 + index * .03} ${.1 + index * .04} .3 .45`} src={`${APP}/st-${name}.svg`} alt="" />)}
        <img className="tv-tees" data-t=".32 .62" src={`${APP}/s20-o.webp`} srcSet={`${APP}/s20-o-s.webp 900w, ${APP}/s20-o.webp 1920w`} sizes="100vw" alt="White T-shirts. The back reads We lift. You launch. over a drawn crane, with two stickers." loading="lazy" />
      </Scene>
      <Row ids={['14r']} label="A sticker on a photograph"><Rise><p className="tv-big"><Words>It can sit on a photograph too, where a drawing would get lost.</Words></p></Rise></Row>

      {/* 8. 3D */}
      <Scene length={4.2} rail="off" className="tv-arch" label="The drawings in three dimensions">
        <div className="tv-arch-back" data-t="-1 0"><Draw id="14l" /></div>
        <div className="tv-arch-art" data-t=".04 .7" role="img" aria-label="Steel bars assemble into an arch and the Tiva coin settles on top."><Frames name="vault" count={60} width={1200} height={1200} /></div>
        <Say t="-1 0 .3 .38" as="h2">Then I built one.</Say>
        <Say t=".62 .8" as="h2">Infrastructure that helps you *offer more to your customers.*</Say>
        <Logo />
      </Scene>

      <Scene length={3.4} rail="off" className="tv-coins" label="Coins">
        <Say t=".3 .5" as="h2">Built for how money *moves here.*</Say>
        <div className="tv-coins-field" role="img" aria-label="Apple Pay, naira, Tiva, dollar and Google Pay coins roll in and settle.">{coins.map((place, index) => <span key={index} style={{ ...box(place), '--k': index } as CSSProperties} data-t={`${.02 + [.12, 0, .08, .16, .04][index]} ${.42 + [.16, 0, .08, .22, .04][index]}`}><img src={`${APP}/coin26-${index}.webp`} alt="" loading="lazy" /></span>)}</div>
        <Logo />
      </Scene>

      <Scene length={2.8} rail="off" className="tv-centre" label="Every currency, one centre">
        <img data-t=".0 .55" src={`${APP}/s28-o.webp`} srcSet={`${APP}/s28-o-s.webp 900w, ${APP}/s28-o.webp 1920w`} sizes="100vw" alt="A periwinkle Tiva coin with silver currency coins leaning against it." loading="lazy" />
        <Say t=".3 .55" as="h2">Every currency. *One centre.*</Say>
        <Logo />
      </Scene>

      <section className="tv-shots" data-rail="off" aria-label="Coins in a row"><Shot className="tv-wide" name="s32" alt="Large silver coins line up on purple: Every currency. One centre." position="30% 50%" /></section>
      <Row ids={['5r', '8r', '37r', '33l', '11r', '40r']} label="Coins and structures as posters" />

      <Scene length={6} rail="off" className="tv-deck" label="Cards">
        <div className="tv-deck-words"><Say t="-1 0" as="h2">Every partner gets a different card.</Say><p>So the set had to stretch. Matte, metal, clear, bent or fanned out, it is still the same card.</p></div>
        <div className="tv-deck-stack">{deck.map((id, index) => <div key={id} style={{ '--k': index, zIndex: deck.length - index } as CSSProperties} data-t={index < deck.length - 1 ? `${.08 + index * .22} ${.22 + index * .22}` : '9 10'}><PosterArt id={id} sizes="(max-width: 760px) 80vw, 40vw" /></div>)}</div>
      </Scene>

      {/* 9. Everything together */}
      <Scene length={4} rail="off" className="tv-street" label="Out on the street">
        <img data-t=".16 .8" src={`${APP}/s23.webp`} srcSet={`${APP}/s23-s.webp 900w, ${APP}/s23.webp 1920w`} sizes="300vw" alt="A bus shelter at night with a lit poster: One pool. Every card." loading="lazy" />
        <Say t=".72 .9" as="h2">All of it, on an ordinary street.</Say>
      </Scene>

      <section className="tv-shots tv-shots-city" data-rail="off" aria-label="On the street">
        <Shot className="tv-wide" name="s24" alt="A lit billboard with silver coins: Built for how money moves here." position="50% 40%" />
        <Shot className="tv-wide" name="s25" alt="A wide poster above an escalator: Built for how money moves here." position="42% 50%" />
        <Shot name="s29" alt="Two pavement signs in evening light, one with the crane drawing and one with a customer." position="46% 60%" />
      </section>

      <Intro id="tv-desk" title="And on a very ordinary Tuesday.">The desk gets the same care as the billboard. The drawing sits so quietly in the paper that you may only find it when you tilt the page.</Intro>

      <section className="tv-desk" data-rail="off" aria-label="Stationery and staff pieces">
        <Settle className="tv-desk-letter"><img src={`${APP}/s2-c.webp`} alt="Letterhead with the orange band across the top and a faint drawing in the paper." width={952} height={1347} loading="lazy" /></Settle>
        <div><Settle><img src={`${APP}/s2-a.webp`} alt="The cream side of a business card, with a faint drawing." width={890} height={512} loading="lazy" /></Settle><Settle><img src={`${APP}/s2-b.webp`} alt="The near-black side of a business card: Enable More." width={890} height={512} loading="lazy" /></Settle></div>
      </section>
      <section className="tv-shots" data-rail="off" aria-label="Business cards"><Shot name="s18" alt="Cream and near-black business cards on a rough piece of timber." position="62% 50%" /></section>
      <Row ids={['3l', '3r']} label="Staff badge" />
      <section className="tv-shots" data-rail="off" aria-label="Books"><Shot name="s34" alt="A stack of partner books on a leather chair, with silver coins across the cover." position="50% 50%" /></section>

      <Scene length={3} rail="b" className="tv-end-scene" label="Enable More">
        <Say t=".04 .3" as="h2">Enable More.</Say>
        <p className="tv-fade" data-t=".4 .55">Nobody has to notice the steps. They only have to get to the top.</p>
      </Scene>

      <section className="tv-credits" data-rail="off" aria-label="Credits">
        <dl>
          <div><dt>Field</dt><dd>{project.category}</dd></div>
          <div><dt>Work</dt><dd>{project.disciplines.join(', ')}</dd></div>
          <div><dt>Credit</dt><dd>{project.credits.join(' ')}</dd></div>
          <div><dt>Notes</dt><dd>{project.projectStatus}</dd></div>
        </dl>
        <a href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} className="tv-next" />}
      <Rail />
    </main>
  );
}
