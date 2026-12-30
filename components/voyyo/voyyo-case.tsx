/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Layered drawings and photographs form one labelled picture. */
import type { ComponentProps, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { voyyoFriendly, voyyoSafe, voyyoStar, voyyoThere, voyyoArm, voyyoWord } from '@/lib/voyyo-marks';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { RollFilm } from '@/components/roll/roll-interactive';
import { Loose } from '@/components/loose';
import { PauseMotion, Stir } from '@/components/raven/raven-interactive';
import { Full, half, pictures, Two } from '@/components/show/kit';
import { Highlight, Spinning, Track, Turning, VoyyoLogo, Wheel } from '@/components/voyyo/voyyo-interactive';

const base = '/projects/voyyo/';
const Pic = pictures('voyyo');

function Say({ children }: { children: ReactNode }) {
  return <div className="grid-12 rv-say"><h2 data-drift="36">{children}</h2></div>;
}

function Lockup() {
  return <svg className="vy-lockup" viewBox="-71.2 -71.2 614 142.4" aria-hidden="true">{[0, 90, 180, 270].map((turn) => <path key={turn} d={voyyoArm} transform={`rotate(${turn})`} />)}{voyyoWord.map((d) => <path key={d.slice(0, 30)} d={d} />)}</svg>;
}
function There({ mark }: { mark: string }) {
  return <svg className="vy-there" viewBox="-2 -2 390 208" aria-hidden="true">{voyyoThere.map((word) => <path key={word.box.join()} d={word.d} fill={word.line === 1 ? mark : 'currentColor'} />)}</svg>;
}

/** Someone standing in front of the star from the middle of the wheel. */
function Person({ who, width, height, label, ground, star, mark, ink = '#fff' }: { who: string; width: number; height: number; label: string; ground: string; star: string; mark: string; ink?: string }) {
  return (
    <div className={`vy-person vy-person-${who}`} data-stir="0.35" role="img" aria-label={label} style={{ background: ground, color: ink }}>
      <svg className="vy-star" viewBox="-1.02 -1.02 2.04 2.04" aria-hidden="true" style={{ color: star }}><path d={voyyoStar} /></svg>
      <img src={`${base}${who}.webp`} srcSet={`${base}${who}-s.webp ${width / 2}w, ${base}${who}.webp ${width}w`} sizes="50vw" width={width} height={height} alt="" loading="lazy" decoding="async" />
      <Lockup />
      <There mark={mark} />
    </div>
  );
}

/** The blocks of colour, where the guide puts them: pages 24 and 30. The first is a little uneven, as if by hand. */
const safeBlock: ComponentProps<typeof Highlight>['block'] = { words: [4], x: [-12, 681], top: [198.1, 208.1], bottom: [309.1, 316.6] };
const handBlock: ComponentProps<typeof Highlight>['block'] = { words: [4, 5], x: [40.1, 454.1], top: [75.2, 75.2], bottom: [149.2, 149.2] };

const colours = [
  { name: 'Lilac', hex: '#CCC3F3', mark: '#17191C' },
  { name: 'Lime', hex: '#D3FB00', mark: '#17191C' },
  { name: 'Pink', hex: '#FD9999', mark: '#ffffff' },
  { name: 'Black', hex: '#17191C', mark: '#ffffff' },
  { name: 'Sand', hex: '#E1DAC7', mark: '#17191C' },
  { name: 'Sky blue', hex: '#7CCEDA', mark: '#ffffff' },
];

export function VoyyoCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="rv sh vy">
      <Loose />
      <Stir />
      <Spinning />
      <header className="grid-12 rv-head">
        <p className="meta rv-head-back"><a href="/work" className="rv-back"><span aria-hidden="true"><LinkArrow /></span>All work</a><PauseMotion /></p>
        <h1><VoyyoLogo /></h1>
        <p className="rv-deck">Identity for a transport service that takes people to and from medical appointments.</p>
      </header>

      <div className="rv-blocks">
        <div className="vy-hero">
          <img src={`${base}smile.webp`} srcSet={`${base}smile-s.webp 960w, ${base}smile-m.webp 1600w, ${base}smile.webp 3200w`} sizes="(max-width: 700px) 150vw, 100vw" width={3200} height={1800} fetchPriority="high" decoding="async" alt="An older woman with grey curls and round glasses smiles as someone rests a hand on her shoulder." />
          <Lockup />
          <Highlight words={voyyoSafe} block={safeBlock} label="Safe, comfortable and compassionate transportation" colour="#D3FB00" ink="#17191C" delay={2} />
        </div>
      </div>

      <Say>Voyyo takes people to medical appointments, and makes sure they never travel alone.</Say>
      <div className="rv-blocks rv-two rv-apart">
        <Turning />
        <figure className="rv-square rv-pan" data-stir="0"><img src={`${base}phone.webp`} srcSet={`${base}phone-s.webp 960w, ${base}phone.webp 2000w`} sizes="(max-width: 700px) 100vw, 50vw" width={2000} height={2000} loading="lazy" decoding="async" alt="The white wheel on black as an app icon in the dock of a phone." /></figure>
      </div>

      <Say>The logo starts with the V. Turned four times about its centre, it becomes a wheel.</Say>
      <div className="rv-blocks">
        <Track ground="#17191C" colour="#22272B" lit="#3A4249" span={676} small={338} className="vy-track-wide"><Lockup /></Track>
      </div>

      <Say>The gap in the middle of the wheel is a star, and people stand in front of it.</Say>
      <div className="rv-blocks rv-two rv-apart">
        <Person who="woman" width={1932} height={1916} ground="#CCC3F3" star="#DDD7F7" mark="#17191C" label="Poster: a woman in a pink headwrap and turquoise top laughs in front of a pale star. There with you." />
        <Person who="man" width={2000} height={2315} ground="#7CCEDA" star="#A3E1E9" mark="#17191C" label="Poster: a smiling man in a red T-shirt sits in front of a pale star. There with you." />
      </div>

      <Full><Pic name="outdoor" alt="A large billboard over palm trees: a smiling man with a white beard stands in front of a lilac star. Enhancing independence and well-being on every journey." /></Full>
      <Two>
        <Pic name="badge" sizes={half} className="sh-wide" alt="Two staff badges on a black lanyard. A man in a tan jacket stands in front of a lilac star." />
        <Pic name="sticker" sizes={half} className="sh-wide" alt="A round lilac sticker on a laptop, with There with you written twice around the wheel." />
      </Two>

      <Say>In a sentence, a block of colour goes behind the words that matter most.</Say>
      <div className="rv-blocks">
        <div className="vy-line vy-line-sand"><Highlight words={voyyoFriendly} block={handBlock} label="A friendly face, a helping hand" colour="#FD9999" ink="#17191C" /></div>
      </div>
      <div className="rv-blocks">
        <figure className="rv-pan" data-stir="0"><img src={`${base}books.webp`} srcSet={`${base}books-s.webp 960w, ${base}books.webp 2000w`} sizes="100vw" width={2000} height={1164} loading="lazy" decoding="async" alt="Two dark grey spiral notebooks with elastic bands, printed with the Voyyo pattern." /></figure>
      </div>

      <Full><Pic name="building" alt="A billboard on the side of an office building about medical deliveries, with one word highlighted in lilac." /></Full>
      <Two>
        <Pic name="shirt" sizes={half} className="sh-wide" alt="A pale T-shirt on a washing line: Safe, comfortable transportation." />
        <Pic name="letter" sizes={half} className="sh-wide" alt="Letterhead and two business cards, one dark and one light, on slatted wood." />
      </Two>

      <Say>The logo stays black or white. The colours around it change with the mood.</Say>
      <div className="rv-blocks rv-three vy-colours">
        {colours.map((colour) => (
          <div key={colour.hex} className="vy-colour" data-spin="" style={{ background: colour.hex, color: colour.mark, '--label': colour.hex === '#17191C' ? '#ffffff' : '#17191C' } as React.CSSProperties}>
            <Wheel />
            <p className="meta">{colour.name}<br />{colour.hex}</p>
          </div>
        ))}
      </div>

      <Two>
        <Pic name="tote" sizes={half} className="sh-wide" alt="A sky blue tote bag with the pattern, on a dark sofa." />
        <Pic name="bottles" sizes={half} className="sh-wide" alt="Two black water bottles printed with the pattern in dark grey." />
      </Two>
      <Full><Pic name="street" alt="Three posters in one frame on a brick wall: a laughing woman, the logo on black, and a smiling woman in sunlight." /></Full>
      <Two>
        <Pic name="lanyard" sizes={half} className="sh-wide" alt="White lanyards printed with the logo." />
        <Pic name="brick" sizes={half} className="sh-wide" alt="A framed billboard on a brick wall with a man in a blue cap taking a photograph of himself." />
      </Two>

      <Say>A minute of film shows how the parts move together.</Say>
      <div className="rv-blocks">
        <RollFilm src={`${base}film.mp4`} poster={`${base}film-poster.webp`} width={1920} height={1080} label="A one-minute film without sound: the wheel turns into the logo, then the colours, pattern, posters, badges and signs follow." />
      </div>
      <div className="rv-blocks">
        <Track ground="#CCC3F3" colour="#DDD7F7" lit="#FFFFFF" span={1082} small={676} className="vy-track-wide vy-track-thin" />
      </div>

      <section className="grid-12 rv-about" aria-labelledby="vy-about">
        <h2 id="vy-about">About the project</h2>
        <div className="rv-about-text">
          <p>Voyyo is non-emergency medical transportation. It is for people who can’t easily make their own way to a hospital or clinic, and who may not want to travel alone.</p>
          <p>The brand had to look professional enough to trust with someone’s health and still feel like good company. The guide sums it up in three words: There with you.</p>
          <p>Most of the system comes out of the logo. The V makes the wheel, the gap in the wheel makes the star, and the pattern follows the wheel’s arms. The type is Hellix, and the photographs are of people looking pleased to see you.</p>
          <dl>
            <div><dt>Sector</dt><dd>Healthcare transport</dd></div>
            <div><dt>Work</dt><dd>{project.role}</dd></div>
            <div><dt>Scope</dt><dd>{project.disciplines.join(', ')}</dd></div>
            <div><dt>Status</dt><dd>{project.projectStatus}</dd></div>
          </dl>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} />}
    </main>
  );
}
