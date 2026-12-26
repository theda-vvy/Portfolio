/* oxlint-disable next/no-img-element -- Pre-sized static assets. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Drawn SVG groups are each one labelled image. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { Band, Draw, Film, Logo, MotionToggle, Pattern, Steps, Vault } from '@/components/tiva/tiva-motion';
import { Field, Opening, Reel, Responses, Underneath, Wall } from '@/components/tiva/tiva-craft';
import { posters } from '@/lib/tiva-posters';

/*
 * Laid out like a brand guide: two columns, a short note in the right one, one idea per picture and a lot of white.
 * The order is the argument: the service, who it is for, the idea, the logo, then everything the logo led to.
 */

const APP = '/projects/tiva/app';

function Pic({ name, alt, width = 1920, height = 1080, small = 900, half, tone, className }: { name: string; alt: string; width?: number; height?: number; small?: number; half?: boolean; tone?: string; className?: string }) {
  return <figure className={`tv-pic ${className ?? ''}`} data-tone={tone}><img src={`${APP}/${name}.webp`} srcSet={`${APP}/${name}-s.webp ${small}w, ${APP}/${name}.webp ${width}w`} sizes={half ? '(max-width: 760px) 100vw, 50vw' : '100vw'} alt={alt} width={width} height={height} loading="lazy" decoding="async" /></figure>;
}

const Photo = ({ name, alt }: { name: string; alt: string }) => <Pic name={name} alt={alt} width={2200} height={1467} small={1100} half />;

const Poster = ({ id }: { id: string }) => <img src={`/projects/tiva/posters/${id}.webp`} srcSet={`/projects/tiva/posters/${id}-s.webp 520w, /projects/tiva/posters/${id}.webp 960w`} sizes="(max-width: 760px) 50vw, 32vw" alt={posters[id]} width={960} height={1200} loading="lazy" decoding="async" />;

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
        <div><p>An identity for the company that lets people spend crypto as easily as any other money.</p><MotionToggle /></div>
      </header>
      <Opening alt="A shopkeeper takes a card payment. The picture then changes through the steps of the Tiva symbol, to a set of cards, a traveller and a street kiosk with Tiva posters." />

      <section className="tv-part" aria-labelledby="tv-service">
        <Note id="tv-service" label="The service" title="Crypto is easy to hold and hard to spend.">
          <p>Paying for groceries with it usually means converting it first. You find a buyer, hope they are honest, and watch the rate move while you wait.</p>
          <p>Tiva takes that step away. It gives crypto platforms what they need to offer their users physical and virtual cards. The balance in a wallet can then pay for lunch, fuel or a subscription.</p>
        </Note>
        <div className="tv-two" data-step=""><Photo name="photo1" alt="A customer holds a card over a reader in a shop." /><Photo name="photo17" alt="A shopkeeper in an apron takes a card from a customer." /></div>
        <p className="tv-caption">At the counter it is just a card. Nobody has to explain crypto to anybody.</p>
      </section>

      <section className="tv-part" aria-labelledby="tv-people">
        <Note id="tv-people" label="Who it is for" title="Two people, one card.">
          <dl>
            <div><dt>The platform</dt><dd>Wallets and exchanges whose users keep asking for a card. They want their own name on it, without building everything behind it.</dd></div>
            <div><dt>The person with the wallet</dt><dd>They already have the money. They want to use it on an ordinary day and get on with that day.</dd></div>
          </dl>
        </Note>
        <Film name="frost" width={1920} height={1180} alt="Four translucent cards on pale blue, each with space for a partner’s own logo." />
      </section>

      <section className="tv-part" aria-labelledby="tv-idea">
        <Note id="tv-idea" label="The idea" title="The better Tiva works, the less anyone sees it.">
          <p>The platform’s name goes on the card. Tiva stays underneath and holds it up. So the identity had one job: take something invisible and make it feel solid.</p>
          <p>It came down to one thought. Access is a path, and someone has to build the steps.</p>
        </Note>
        <Underneath />
      </section>

      <section className="tv-part" aria-labelledby="tv-logo">
        <Steps />
        <Note id="tv-logo" label="Logo" title="So the logo is a set of steps.">
          <p>It starts as a staircase, seen from the front. Take away the depth and it becomes three lines. Turn half of them over and they climb from both sides, for the platform and for the person it serves.</p>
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
        <Note id="tv-colour" label="Colour" title="Blue holds it up. Orange is the life on top.">
          <p>Periwinkle and sky belong to the infrastructure. They are cool, steady and always there. Orange and yellow belong to the people using it. Cream and near-black give both of them room.</p>
        </Note>
        <ul className="tv-colours">{colours.map(colour => <li key={colour.hex} data-ink={colour.ink} style={{ background: colour.hex }}><span>{colour.name}</span><span>{colour.hex}</span></li>)}</ul>
        <Cards />
      </section>

      <section className="tv-part" aria-labelledby="tv-pattern">
        <Note id="tv-pattern" label="Pattern" title="One step, repeated.">
          <p>Lean a step forward and repeat it, and it becomes a pattern. Small, it makes a band at the foot of a layout, holding up whatever sits above it. Large, it fills a wall. On a card it only shows when the light moves.</p>
        </Note>
        <div className="tv-two"><Pattern /><div className="tv-panel tv-band-panel"><Band /></div></div>
        <Film name="cards" width={1920} height={1180} alt="Light crosses a set of dark metal cards and brings out the pattern in the finish." />
      </section>

      <section className="tv-part" aria-labelledby="tv-eggs">
        <Note id="tv-eggs" label="Easter eggs" title="Something for people who look closely.">
          <p>A crane, a vault, an abacus, a cowrie shell. People have always made things to build with, or to keep and count what they own. I drew a set of them in one line weight, then hid them around the brand.</p>
        </Note>
        <div className="tv-drawings">{drawings.map((item, index) => <Draw key={item.id} {...item} delay={index * .45} />)}</div>
        <div className="tv-stickers" data-lean="">{([['cowrie', 'Cowrie shell sticker.'], ['padlock', 'Padlock sticker.'], ['coins', 'Coin stack sticker.'], ['vault', 'Vault sticker.']] as const).map(([name, alt], index) => <img key={name} style={{ '--k': index - 1.5 } as CSSProperties} src={`${APP}/st-${name}.svg`} alt={alt} loading="lazy" />)}</div>
        <Pic name="s36-o" tone="lilac" alt="Two spiral notebooks, white and periwinkle, covered in an enlarged drawing of the crane." />
      </section>

      <section className="tv-part" aria-labelledby="tv-3d">
        <Note id="tv-3d" label="3D" title="Then I built the steps.">
          <p>Steel goes up first, the way it does inside a building. Around it, every currency gets the same weight and finish, so naira, dollars and bitcoin look like they belong together.</p>
        </Note>
        <div className="tv-two"><div /><Pic name="towers" width={1200} height={900} half alt="Three steel frames of rising height, two of them filled with clear gel." /></div>
        <Film name="exchange" width={1280} height={760} alt="Apple Pay, naira, Tiva, dollar and Google Pay coins turn slowly in a row." />
      </section>

      <section className="tv-part tv-world" aria-labelledby="tv-world">
        <Note id="tv-world" label="Applications" title="Out in the world."><p>On a street, on a desk, in somebody’s bag.</p></Note>
        <Pic name="m2" className="tv-wide" width={2200} height={1467} alt="Three Tiva posters on a street kiosk at sunset." />
        <Wall />
        <div className="tv-two" data-step=""><Pic half name="s19" alt="A person carries a Tiva tote bag with the pattern in soft yellow." /><Pic half name="s30" alt="A white hoodie with lilac sleeves and stickers on the chest." /></div>
        <Pic name="m1" width={2200} height={1467} alt="Three line-drawing posters on a wall in dappled light: a ship, a crane and an abacus." />
        <Vault />
        <div className="tv-two"><div /><Pic half name="s22" alt="A lilac jersey with an enlarged drawing across the front." /></div>
        <Pic name="s20-o" tone="soft" alt="White T-shirts. The back reads We lift. You launch. over a drawn crane." />
        <Reel />
        <Pic name="s13-o" tone="peri" alt="A dark Tiva card in front of a folded paper fan." />
        <div className="tv-two" data-step="up"><Pic half className="tv-long" name="s25" alt="A wide poster above an escalator: Built for how money moves here." /><Pic half className="tv-long" name="s24" alt="A lit billboard with silver coins: Built for how money moves here." /></div>
        <Pic name="m3" className="tv-wide" width={2200} height={1467} alt="A lit billboard on a dark wall: Built for how money moves here." />
        <div className="tv-two" data-step=""><Pic half name="s29" alt="Two pavement signs in evening light, one with the crane drawing and one with a customer." /><Pic half name="s21-o" tone="soft" alt="An orange card folded like a tent, with the yellow pattern along the top." /></div>
        <Pic name="bill" tone="lilac" alt="A roadside billboard with a navy Tiva coin turning in seven positions: Issue Verve, Visa and Mastercard cards under your brand." />
        <Pic name="s32" alt="Large silver coins line up on purple: Every currency. One centre." />
        <div className="tv-two tv-paper"><img src={`${APP}/s2-c.webp`} alt="Letterhead with the orange band across the top and a faint drawing in the paper." width={952} height={1346} loading="lazy" /><div><img src={`${APP}/s2-a.webp`} alt="The cream side of a business card, with a faint drawing." width={890} height={514} loading="lazy" /><img src={`${APP}/s2-b.webp`} alt="The near-black side of a business card: Enable More." width={890} height={513} loading="lazy" /></div></div>
        <Pic name="s18" alt="Cream and near-black business cards on a rough piece of timber." />
        <div className="tv-two tv-badges"><Poster id="3l" /><Poster id="3r" /></div>
        <div className="tv-two" data-step=""><Pic half name="s34" alt="A stack of partner books on a leather chair." /><Pic half name="s28-o" tone="soft" alt="A periwinkle Tiva coin with silver currency coins leaning against it." /></div>
        <Pic name="s26" alt="Five coins in a row, from Apple Pay to Google Pay: Built for how money moves here." />
        <Pic name="s23" className="tv-wide" alt="A bus shelter at night with a lit poster: One pool. Every card." />
      </section>

      <section className="tv-end" aria-label="Closing">
        <Field />
        <p>If the work is done well, nobody at the counter will ever think about Tiva. They will just be able to pay.</p>
      </section>

      <footer className="tv-foot">
        <p>{project.credits.join(' ')} {project.role}. {project.projectStatus}</p>
        <a href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
      </footer>
      {next && next.slug !== project.slug && <NextProject next={next} className="tv-next" />}
      <Responses />
    </main>
  );
}
