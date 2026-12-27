/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Drawn SVG groups are each one labelled image. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { Band, Draw, Film, Logo, MotionToggle, Pattern, Vault } from '@/components/tiva/tiva-motion';
import { Cover, Cutout, Field, Poster, Reel, Responses, Terrace, Viewer } from '@/components/tiva/tiva-craft';

/*
 * Laid out like a brand guide: two columns, a short note in the right one, one idea per picture and a lot of white.
 * The order is the argument: the service, who it is for, the idea, the logo, then everything the logo led to.
 */

const APP = '/projects/tiva/app';

function Pic({ name, alt, width = 1920, height = 1080, half, tone, className, col, drop }: { name: string; alt: string; width?: number; height?: number; half?: boolean; tone?: string; className?: string; col?: string; drop?: number }) {
  return <figure className={`tv-pic ${className ?? ''}`} data-tone={tone} style={col ? { '--col': col, '--drop': drop ?? 0 } as CSSProperties : undefined}><img src={`${APP}/${name}.webp`} srcSet={`${APP}/${name}-s.webp 1000w, ${APP}/${name}.webp 1920w, ${APP}/${name}-l.webp 2880w`} sizes={half ? '(max-width: 760px) 100vw, 50vw' : '100vw'} alt={alt} width={width} height={height} loading="lazy" decoding="async" /></figure>;
}

const Photo = ({ name, alt }: { name: string; alt: string }) => <Pic name={name} alt={alt} height={1281} half />;

/** Twelve columns with a lot of them left empty. Each thing says where it sits and how far down it starts. */
const Spread = ({ children }: { children: ReactNode }) => <div className="tv-spread">{children}</div>;
const Say = ({ children }: { children: ReactNode }) => <p className="tv-say">{children}</p>;
/** Three or four posters climbing from left to right, like the symbol. */
const Climb = ({ ids }: { ids: string[] }) => <Spread>{ids.map((id, index) => <Poster key={id} id={id} col={`${index * (ids.length === 4 ? 3 : 4) + (ids.length === 4 ? 1 : 2)}/span 3`} drop={(ids.length - 1 - index) * (ids.length === 4 ? 4.5 : 7)} />)}</Spread>;

/** A small label on the left, the thought on the right. */
function Note({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <header className="tv-note"><p>{label}</p><div><h2 id={id}>{title}</h2>{children}</div></header>;
}

const colours = [
  { name: 'Periwinkle', hex: '#8991F4', ink: 'dark' }, { name: 'Sky', hex: '#73BBFF', ink: 'dark' },
  { name: 'Orange', hex: '#FFA41B', ink: 'dark' }, { name: 'Yellow', hex: '#F7D53C', ink: 'dark' },
  { name: 'Cream', hex: '#FFFDF4', ink: 'dark' }, { name: 'Near-black', hex: '#1D1C18', ink: 'light' },
];

const drawings = [
  { id: '14l', label: 'Line drawing of a crane.' }, { id: '15', label: 'Line drawing of a vault door.' }, { id: '33r', label: 'Line drawing of an abacus.' },
  { id: '5l', label: 'Line drawing of a bridge.' }, { id: '1l', label: 'Line drawing of a stack of coins.' }, { id: '17l', label: 'Line drawing of a ship.' },
];

/** The three flat cards in the brand colours. */
function Cards() {
  return <div className="tv-cards" data-lean="" role="img" aria-label="Three virtual cards in orange, near-black and periwinkle.">{([['orange', '$1,500'], ['night', '$2,500'], ['peri', '$250']] as const).map(([tone, amount]) => (
    <div key={tone} data-tone={tone} aria-hidden="true"><svg viewBox="0 0 725 445">{tone !== 'orange' && [[-251, 115], [194, 145], [639, 178], [194, 554], [-251, 524]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}l445 239v206l-445 -239z`} />)}</svg><span>{amount}</span><span>5584 ***********</span>{tone === 'peri' && <b>VISA</b>}</div>
  ))}</div>;
}

export function TivaCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="tv">
      <header className="tv-top">
        <a href="/work" className="tv-back"><span aria-hidden="true"><LinkArrow /></span>All work</a>
        <h1>Tiva</h1>
        <div><p>Tiva helps crypto apps give their users a payment card. I designed the brand around it.</p><MotionToggle /></div>
      </header>
      <Cover />

      <section className="tv-part" aria-labelledby="tv-service">
        <Note id="tv-service" label="The service" title="Crypto is easy to hold and hard to spend.">
          <p>Most shops do not take it. To buy groceries you have to convert it first, and the rate can change while you wait.</p>
          <p>Tiva gives wallets and exchanges the physical and virtual cards that remove this step. Their users pay by card, straight from the balance they already have.</p>
        </Note>
        <div className="tv-two" data-step=""><Photo name="photo1" alt="A customer holds a card over a reader in a shop." /><Photo name="photo17" alt="A shopkeeper in an apron takes a card from a customer." /></div>
        <p className="tv-caption">In the shop it works like any other card.</p>
        <Pic name="o1" className="tv-after" height={1080} alt="A smiling shopkeeper hands a card reader to a customer." />
      </section>

      <section className="tv-part" aria-labelledby="tv-people">
        <Note id="tv-people" label="Who it is for" title="Tiva has two audiences.">
          <dl>
            <div><dt>The company that offers the card</dt><dd>A wallet or an exchange. It wants a card for its users without having to build the payment system behind it.</dd></div>
            <div><dt>The person who uses it</dt><dd>They already hold crypto. They want to pay for lunch, fuel or a subscription with it.</dd></div>
          </dl>
        </Note>
        <Pic name="o3" height={1080} alt="A traveller with headphones and a phone waits on a station platform." />
        <Cutout name="frost" className="tv-cut-big" width={1762} height={778} alt="Four translucent Tiva cards slide gently over each other." />
      </section>

      <section className="tv-part" aria-labelledby="tv-idea">
        <Note id="tv-idea" label="The idea" title="Tiva works in the background.">
          <p>People will mostly deal with their wallet or exchange. Tiva is what makes the payment go through. The brand had to make that hidden part feel solid and easy to trust.</p>
          <p>I built it on one simple picture: steps. Each step holds up the next one, and together they get you somewhere you could not reach before.</p>
        </Note>
        <Cutout name="titanium" className="tv-cut-solo" width={1312} height={1252} alt="Five dark metal Tiva cards stand in a row while light passes over them." />
      </section>

      <section className="tv-part" aria-labelledby="tv-logo">
        <div className="tv-steps"><Cutout name="logo" width={2} height={1} alt="A staircase builds itself and a coin hops up it. The steps flatten into bars, half of them turn over to make the Tiva symbol, the letters stand up beside it, and the coin lands as the dot on the i." /></div>
        <Note id="tv-logo" label="Logo" title="The logo is a set of steps.">
          <p>Look at a staircase from the front and take away its depth. What is left is three bars. I turned the right half upside down, so the steps now climb from both sides: one side for the company, one for the person with the card.</p>
        </Note>
        <div className="tv-two">
          <div className="tv-panel tv-grid-panel" data-lean=""><svg viewBox="-9 1 80 60" role="img" aria-label="The Tiva symbol with its construction lines.">
            <g>{[9.86, 17.68, 24.03, 31.85, 38.2, 46.02, 52.93].map(y => <path key={y} d={`M-9 ${y}H71`} />)}{[0, 6.75, 16.36, 30.77, 45.17, 54.78, 61.53].map(x => <path key={x} d={`M${x} 1V61`} />)}</g>
            {[[16.36, 9.86, 14.49], [6.75, 24.03, 24.1], [0, 38.2, 30.85], [30.7, 16.77, 30.83], [30.7, 30.94, 24.08], [30.7, 45.11, 14.47]].map(([x, y, w], index) => <rect key={y} style={{ '--k': (index % 3 + 1) * (index < 3 ? 1 : -1) } as CSSProperties} x={x} y={y} width={w} height={7.82} rx={.45} />)}
          </svg></div>
          <div className="tv-panel" data-tone="peri"><Logo /></div>
        </div>
      </section>

      <section className="tv-part" aria-labelledby="tv-colour">
        <Note id="tv-colour" label="Colour" title="Blue for the system, orange for people.">
          <p>Periwinkle and sky stand for the part that runs in the background. Orange and yellow stand for the people using it. Cream and near-black give both of them room.</p>
        </Note>
        <ul className="tv-colours">{colours.map(colour => <li key={colour.hex} data-ink={colour.ink} style={{ background: colour.hex }}><span>{colour.name}</span><span>{colour.hex}</span></li>)}</ul>
        <Cards />
      </section>

      <section className="tv-part" aria-labelledby="tv-pattern">
        <Note id="tv-pattern" label="Pattern" title="One step, repeated.">
          <p>Slant one bar of the logo, repeat it, and you have the pattern. Used small, it is a strip along the bottom of a page. Used large, it covers the whole surface. On a metal card it is part of the finish, so you see it when light crosses the card.</p>
        </Note>
        <div className="tv-two"><Pattern /><div className="tv-panel tv-band-panel"><Band /></div></div>
        <Film name="cards" width={1920} height={1180} alt="Light crosses a set of dark metal cards and brings out the pattern in the finish." />
      </section>

      <section className="tv-part" aria-labelledby="tv-drawn">
        <Note id="tv-drawn" label="Illustration" title="Things people build, and things that keep money.">
          <p>The crane, the bridge and the ship are about building and moving. The vault, the abacus and the cowrie shell are about keeping and counting money. All of them use the same thin line. Shown whole, they are illustrations. Enlarged and cropped, they become a second pattern for posters, notebooks and clothes.</p>
        </Note>
        <div className="tv-drawings">{drawings.map((item, index) => <Draw key={item.id} {...item} delay={index * .45} />)}</div>
        <div className="tv-stickers" data-lean="">{([['cowrie', 'Cowrie shell sticker.'], ['padlock', 'Padlock sticker.'], ['coins', 'Coin stack sticker.'], ['vault', 'Vault sticker.']] as const).map(([name, alt], index) => <img key={name} style={{ '--k': index - 1.5 } as CSSProperties} src={`${APP}/st-${name}.svg`} alt={alt} loading="lazy" />)}</div>
        <Pic name="s36" alt="Two spiral notebooks, white and periwinkle, covered in an enlarged drawing of the crane." />
      </section>

      <section className="tv-part" aria-labelledby="tv-3d">
        <Note id="tv-3d" label="3D" title="The steps, built in 3D.">
          <p>This is one structure at three stages. First there is only a steel frame. Then clear gel starts to fill it. When it is full, a coin sits on top. The steel stands for Tiva: it stays inside and carries the weight.</p>
          <p>The coins all share one shape and one finish, so naira, dollars and bitcoin look like parts of the same set.</p>
        </Note>
        <Terrace />
        <Cutout name="exchange" className="tv-cut-mid" width={3552} height={1536} alt="Apple Pay, naira, Tiva, dollar and Google Pay coins turn slowly in a row." />
      </section>

      <section className="tv-part tv-world" aria-labelledby="tv-world">
        <Note id="tv-world" label="Applications" title="Out in the world."><p>The same few parts, on posters, cards, clothes and stationery.</p></Note>
        <Pic name="m2" className="tv-wide" height={1280} alt="Three Tiva posters on a street kiosk at sunset." />

        <Say>The card comes first, because it is the part people carry.</Say>
        <Spread><Poster id="7r" col="1/span 5" /><Poster id="9l" col="8/span 4" drop={13} /></Spread>
        <Pic name="s13" alt="A dark Tiva card in front of a folded paper fan: Cards with your name. Infrastructure with ours." />
        <Spread><Pic name="trio" className="tv-clear" col="1/span 7" width={1924} height={1558} alt="Three metal cards side by side: dark, sky and white pattern, and dark." /><Poster id="37l" col="9/span 4" drop={16} /></Spread>
        <Climb ids={['6l', '39l', '38l', '6r']} />
        <div className="tv-two" data-step=""><Pic half name="s19" alt="A person carries a Tiva tote bag with the pattern in soft yellow." /><Pic half name="s30" alt="A white hoodie with lilac sleeves and stickers on the chest." /></div>

        <Say>These posters show people at work and in shops. The strip always sits along the bottom.</Say>
        <Spread><Poster id="10r" col="2/span 4" drop={11} /><Poster id="12r" col="8/span 5" /></Spread>
        <Climb ids={['1r', '17r', '4l']} />
        <Pic name="m1" height={1280} alt="Three line-drawing posters on a wall in dappled light: a ship, a crane and an abacus." />

        <Say>Some posters use a single illustration and very few words.</Say>
        <Spread><Poster id="14l" col="1/span 5" /><Poster id="33r" col="8/span 4" drop={13} /></Spread>
        <Vault />
        <Climb ids={['1l', '5l', '17l']} />
        <Spread><Pic half name="s22" col="5/span 8" alt="A lilac jersey with an enlarged drawing across the front." /></Spread>
        <Climb ids={['n17', 'n18', 'n19', '16r']} />
        <Pic name="s20" alt="White T-shirts. The back reads We lift. You launch. over a drawn crane." />
        <Reel />

        <Say>Others use the coins.</Say>
        <Spread><Poster id="8r" col="1/span 4" drop={18} /><Cutout name="helix" width={2928} height={3448} style={{ '--col': '6/span 7' } as CSSProperties} alt="A chain of currency coins turns around a periwinkle Tiva coin." /></Spread>
        <Climb ids={['40r', '11r', '16l']} />
        <Spread><Pic name="s32" col="1/span 10" alt="Large silver coins line up on purple: Every currency. One centre." /></Spread>
        <Spread><Poster id="5r" col="2/span 4" /><Poster id="37r" col="8/span 4" drop={9} /></Spread>
        <Spread><Pic name="bill" col="3/span 10" alt="A roadside billboard with a navy Tiva coin turning in seven positions: Issue Verve, Visa and Mastercard cards under your brand." /></Spread>
        <div className="tv-two" data-step="up"><Pic half className="tv-long" name="s25" alt="A wide poster above an escalator: Built for how money moves here." /><Pic half className="tv-long" name="s24" alt="A lit billboard with silver coins: Built for how money moves here." /></div>
        <div className="tv-behind"><Cutout name="momentum" width={3840} height={2400} alt="A line of silver coins rolls up and out of the page." /><Pic name="m3" className="tv-wide" height={1280} alt="A lit billboard on a dark wall: Built for how money moves here." /></div>

        <Say>The steel and gel structures appear on posters too.</Say>
        <Spread><Poster id="27l" col="1/span 5" /><Poster id="33l" col="8/span 4" drop={13} /></Spread>
        <Climb ids={['7l', '39r', '8l']} />
        <div className="tv-two" data-step=""><Pic half className="tv-long" name="s29" alt="Two pavement signs in evening light, one with the crane drawing and one with a customer." /><Pic half className="tv-long" name="s21" alt="An orange card folded like a tent: Issue Verve, Visa and Mastercard cards under your brand." /></div>
        <Climb ids={['40l', '11l', '27r']} />
        <Spread><Poster id="n1" col="2/span 4" /><Poster id="14r" col="8/span 5" drop={8} /></Spread>
        <Spread><Pic name="s26" col="3/span 10" alt="Five coins in a row, from Apple Pay to Google Pay: Built for how money moves here." /></Spread>
        <Climb ids={['38r', '35l', '10l']} />
        <Spread><Poster id="35r" col="1/span 4" drop={11} /><Poster id="12l" col="7/span 5" /></Spread>

        <Say>And here is the stationery.</Say>
        <div className="tv-two tv-paper"><img src={`${APP}/s2-c.webp`} srcSet={`${APP}/s2-c-s.webp 892w, ${APP}/s2-c.webp 1785w`} sizes="(max-width: 760px) 90vw, 34vw" alt="Letterhead with the orange band across the top and a faint drawing in the paper." width={1785} height={2526} loading="lazy" /><div><img src={`${APP}/s2-a.webp`} srcSet={`${APP}/s2-a-s.webp 756w, ${APP}/s2-a.webp 1513w`} sizes="(max-width: 760px) 90vw, 34vw" alt="The cream side of a business card: Gilchrist Emeremgini, CEO, Co Founder." width={1513} height={878} loading="lazy" /><img src={`${APP}/s2-b.webp`} srcSet={`${APP}/s2-b-s.webp 757w, ${APP}/s2-b.webp 1515w`} sizes="(max-width: 760px) 90vw, 34vw" alt="The near-black side of a business card: Enable More." width={1515} height={876} loading="lazy" /></div></div>
        <Pic name="s18" alt="Cream and near-black business cards on a rough piece of timber." />
        <Spread><Poster id="3l" col="1/span 5" /><Poster id="3r" col="8/span 4" drop={10} /></Spread>
        <div className="tv-two" data-step=""><Pic half className="tv-long" name="s34" alt="A stack of partner books on a leather chair." /><Pic half className="tv-long" name="s28" alt="A periwinkle Tiva coin with silver currency coins around it: Every currency. One centre." /></div>
        <Spread><Poster id="9r" col="2/span 4" drop={9} /><Poster id="4r" col="8/span 4" /></Spread>
        <Pic name="s23" className="tv-wide" alt="A bus shelter at night with a lit poster: One pool. Every card." />
      </section>

      <section className="tv-end" aria-label="Closing">
        <Field />
        <p>When this works, people do not have to think about Tiva. They pay and carry on with their day.</p>
      </section>

      <footer className="tv-foot">
        <p>{project.credits.join(' ')} {project.role}. {project.projectStatus}</p>
        <a href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
      </footer>
      {next && next.slug !== project.slug && <NextProject next={next} className="tv-next" />}
      <Viewer />
      <Responses />
    </main>
  );
}
