/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { ravenMonogram, ravenWord } from '@/lib/raven-marks';
import { ravenSizes } from '@/lib/raven-sizes';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
import { RollFilm } from '@/components/roll/roll-interactive';
import { Loose } from '@/components/loose';
import { RavenLogo } from '@/components/raven/raven-logo';
import { Posters } from '@/components/raven/raven-posters';
import { Bird, PauseMotion, RecordStack, Shelf, Stir } from '@/components/raven/raven-interactive';

const base = '/projects/raven-house/';
function source(name: string) {
  const [width, height, small] = ravenSizes[name];
  return { src: `${base}${name}.webp`, srcSet: `${base}${name}-s.webp ${small}w, ${width > 1700 ? `${base}${name}-m.webp 1600w, ` : ''}${base}${name}.webp ${width}w`, width, height };
}

function Pic({ name, alt, sizes = '100vw', first = false }: { name: string; alt: string; sizes?: string; first?: boolean }) {
  return <img {...source(name)} sizes={sizes} alt={alt} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : undefined} decoding="async" />;
}

const half = '50vw';
/** Wide pictures that are cropped closer on a phone, so they are drawn wider than the screen there. */
const close = '(max-width: 700px) 150vw, 100vw';

/** One line of thinking, set to the right between the pictures. */
function Say({ children }: { children: ReactNode }) {
  return <div className="grid-12 rv-say"><h2 data-drift="36">{children}</h2></div>;
}

function Monogram({ label }: { label?: string }) {
  return <svg className="rv-monogram" viewBox="112.4 129.5 330 123.6" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}><path d={ravenMonogram.tr} /><path d={ravenMonogram.h} transform="translate(299.06 254.12)" /></svg>;
}
function Word() {
  // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An inline SVG needs role="img" for its label.
  return <svg className="rv-word" viewBox="0 0 409 42" role="img" aria-label="The Raven House">{ravenWord.map((d) => <path key={d.slice(0, 24)} d={d} />)}</svg>;
}

const pairs = [
  { part: 'House', what: 'What everyone sees first: the building, the website and the letters.', ground: '#396DEF', mark: '#0C39AA', ink: '#ffffff', names: 'Cobalt and navy' },
  { part: 'Library', what: 'What can be read: books, talks, reader’s tickets and the reading room.', ground: '#00362C', mark: '#7ABD20', ink: '#ffffff', names: 'Forest and lime' },
  { part: 'Archive', what: 'What must be kept: boxes, folders and the records inside them.', ground: '#73170A', mark: '#E48FD1', ink: '#ffffff', names: 'Oxblood and pink' },
];

const records = [
  { ...source('record-papers'), alt: 'A tied bundle of old newspapers.', sheet: '#7ABD20' },
  { ...source('record-egungun'), alt: 'A masquerade in layered, brightly patterned cloth beneath a carved head.', sheet: '#73170A' },
  { ...source('record-shelves'), alt: 'Rows of bound volumes on metal library shelves.', sheet: '#E48FD1' },
  { ...source('record-building'), alt: 'A low modernist building behind a lawn.', sheet: '#00362C' },
  { ...source('record-man'), alt: 'Black and white portrait of an older man in a striped robe and embroidered cap.', sheet: '#0C39AA' },
];

export function RavenCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="rv">
      <Loose />
      <Stir />
      <header className="grid-12 rv-head">
        <p className="meta rv-head-back"><a href="/work" className="rv-back"><span aria-hidden="true"><LinkArrow /></span>All work</a><PauseMotion /></p>
        <h1><RavenLogo /></h1>
        <p className="rv-deck">Identity for a cultural archive and library that preserves Africa’s written memory.</p>
      </header>

      <div className="rv-blocks">
        <figure className="rv-hero rv-close rv-pan" data-stir="0"><Pic name="banners" sizes={close} first alt="Three tall banners between white columns: Books passed between hands, The Raven House, and We choose to remember slowly and well." /></figure>
      </div>

      <Say>Ravens are known for remembering. An archive has the same job.</Say>
      <div className="rv-blocks">
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Many small drawings form one labelled picture. */}
        <div className="rv-flock" data-watch="" role="img" aria-label="Rows of ravens drawn in fine lime lines on dark green.">{Array.from({ length: 32 }, (_, index) => <Bird key={index} index={index} />)}</div>
      </div>
      <div className="rv-blocks rv-two rv-apart">
        <div className="rv-panel rv-square rv-lockup" data-watch=""><Bird /><Word /></div>
        <RollFilm src={`${base}raven.mp4`} poster={`${base}raven-poster.webp`} width={1200} height={1200} label="A raven in silhouette turns its head, with the logo in white on its chest." className="rv-film" />
      </div>

      <Say>The bird is cut from straight lines, and its longest edges all sit at 45 degrees. It keeps its shape on a card or on a building.</Say>
      <div className="rv-blocks">
        <figure className="rv-pan" data-stir="0"><Pic name="wall" alt="The raven and the name in dark green letters on a pale plaster wall, under the shadow of leaves." /></figure>
        <figure className="rv-close rv-close-outline-egungun"><Pic name="outline-egungun" sizes={close} alt="The raven’s outline, very large, running over a photograph of a masquerade in patterned cloth." /></figure>
      </div>

      <Say>Three pairs of colour, one for each part of the house.</Say>
      <div className="rv-blocks rv-three">
        {pairs.map((pair) => (
          <section key={pair.part} className="rv-pair" data-watch="" style={{ '--ground': pair.ground, '--mark': pair.mark, '--ink': pair.ink } as CSSProperties}>
            <div className="rv-pair-mark"><Bird /></div>
            <h3>{pair.part}</h3>
            <p>{pair.what}</p>
            <p className="meta">{pair.names}<br />{pair.ground} {pair.mark}</p>
          </section>
        ))}
      </div>
      <div className="rv-blocks">
        <figure className="rv-close rv-pan" data-stir="0"><Pic name="boxes" sizes={close} alt="Three archive boxes stacked: cobalt for the house, green for the library and oxblood for the archive, each with a numbered label." /></figure>
      </div>

      <Say>Every record rests on the ones before it, so a picture is always laid on top of something.</Say>
      <div className="rv-blocks">
        <RecordStack records={records} />
      </div>
      <div className="rv-blocks rv-two">
        <figure className="rv-pan rv-reveal" data-reveal="" data-stir="0"><Pic name="poster-dancer" sizes={half} alt="Cobalt poster with a dancer in kente, laid over two blue sheets: Observe, Preserve and Interpret Africa’s recorded history and stories." /></figure>
        <figure className="rv-pan rv-reveal" data-reveal="" data-stir="0"><Pic name="poster-man" sizes={half} alt="White poster with a portrait of an older man laid over blue and grey sheets." /></figure>
      </div>
      <div className="rv-blocks">
        <figure className="rv-close rv-pan" data-stir="0"><Pic name="billboard" sizes={close} alt="A framed billboard on a tiled wall: A cultural archive and library preserving Africa’s written memory." /></figure>
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Three cards form one labelled picture. */}
        <div className="rv-tickets" data-stir="0.7" role="img" aria-label="Three reader’s tickets in cobalt, oxblood and green, sliding over one another on a lime ground.">
          {['co', 'ox', 'fo'].map((name, index) => <img key={name} src={`${base}ticket-${name}.webp`} width={2000} height={1280} alt="" loading="lazy" decoding="async" style={{ '--d': 2 - index } as CSSProperties} />)}
        </div>
      </div>

      <Say>On the shelf, the boxes draw the raven together. Lift one out and you can see that something is missing.</Say>
      <div className="rv-blocks">
        <Shelf />
      </div>
      <div className="rv-blocks rv-two">
        <figure className="rv-square"><Pic name="folder" sizes={half} alt="An oxblood document folder with a small pink raven." /></figure>
        <div className="rv-panel rv-square rv-crop" data-stir="0.8"><Monogram label="The letters TRH joined into one monogram, enlarged and cropped." /></div>
      </div>
      <div className="rv-blocks">
        <figure className="rv-close rv-close-shelf"><Pic name="shelf" sizes={close} alt="A shelf of oxblood archive boxes whose spines form one large pink raven. One box is pulled forward." /></figure>
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Separate pieces form one labelled picture. */}
        <div className="rv-lay rv-lay-print" data-reveal="" data-stir="0" role="img" aria-label="A date slip reading Please bring it back, a lime bookplate with the raven’s outline and a bookmark with the TRH monogram.">
          <img src={`${base}slip.webp`} width={1800} height={3000} alt="" loading="lazy" decoding="async" style={{ left: '4%', top: '7.6%', width: '31.8%', '--turn': '5deg', '--deep': 0.6, '--i': 0 } as CSSProperties} />
          <img src={`${base}plate.webp`} width={2000} height={2600} alt="" loading="lazy" decoding="async" style={{ left: '40.5%', top: '14%', width: '32.9%', '--turn': '-3deg', '--deep': 1.1, '--i': 1 } as CSSProperties} />
          <img src={`${base}mark.webp`} width={840} height={3400} alt="" loading="lazy" decoding="async" style={{ left: '79%', top: '7.4%', width: '13.1%', '--turn': '2deg', '--deep': 1.6, '--i': 2 } as CSSProperties} />
        </div>
      </div>

      <Say>The voice is patient. It speaks to people who came to read.</Say>
      <div className="rv-blocks rv-three rv-hung">
        <Posters />
      </div>
      <div className="rv-blocks">
        <figure className="rv-pan" data-stir="0"><Pic name="bench" alt="A street display beside a photograph of two statesmen in conversation: A library of record and memory." /></figure>
      </div>
      <div className="rv-blocks rv-two">
        <figure className="rv-pan rv-reveal" data-reveal="" data-stir="0"><Pic name="poster-understand" sizes={half} alt="Oxblood poster in pink type: For those who seek to understand." /></figure>
        <figure className="rv-pan rv-reveal" data-reveal="" data-stir="0"><Pic name="poster-readers" sizes={half} alt="Green poster in lime type: For readers, researchers, and the quietly curious." /></figure>
      </div>
      <div className="rv-blocks rv-two">
        <figure className="rv-square rv-pan" data-stir="0"><Pic name="pole" sizes={half} alt="Two street banners on a lamp post: History does not disappear. It waits, beside the TRH monogram as a pattern." /></figure>
        <figure className="rv-square rv-pan" data-stir="0"><Pic name="cup" sizes={half} alt="A paper cup wrapped in the TRH monogram in lime and dark green." /></figure>
      </div>

      <Say>The first thing on the website is what the place is for.</Say>
      <div className="rv-blocks">
        <figure className="rv-close rv-pan" data-stir="0"><Pic name="imac" sizes={close} alt="The Raven House homepage on a desktop screen: A cultural archive and library preserving Africa’s written memory." /></figure>
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Separate pieces form one labelled picture. */}
        <div className="rv-lay rv-lay-desk" data-reveal="" data-stir="0" role="img" aria-label="Letterhead, envelope and cards in cobalt, navy and white.">
          <img src={`${base}letter.webp`} width={2960} height={4200} alt="" loading="lazy" decoding="async" style={{ left: '7.4%', top: '4.4%', width: '38.9%', '--turn': '0deg', '--deep': 0.5, '--i': 0 } as CSSProperties} />
          <img src={`${base}envelope.webp`} width={3000} height={1520} alt="" loading="lazy" decoding="async" style={{ left: '51.7%', top: '10.7%', width: '40.9%', '--turn': '0deg', '--deep': 1, '--i': 1 } as CSSProperties} />
          <img src={`${base}card-b.webp`} width={1800} height={1080} alt="" loading="lazy" decoding="async" style={{ left: '51.7%', top: '74.1%', width: '19.4%', '--turn': '0deg', '--deep': 1.5, '--i': 2 } as CSSProperties} />
          <img src={`${base}card-a.webp`} width={1800} height={1080} alt="" loading="lazy" decoding="async" style={{ left: '73.2%', top: '74.1%', width: '19.4%', '--turn': '0deg', '--deep': 1.9, '--i': 3 } as CSSProperties} />
        </div>
        <figure className="rv-pan" data-stir="0"><Pic name="book" alt="An open book on Fela Kuti beside its green cover, titled Hero or?" /></figure>
      </div>
      <div className="rv-blocks rv-two">
        <figure className="rv-pan rv-reveal" data-reveal="" data-stir="0"><Pic name="shirt" sizes={half} alt="A folded black T-shirt with the circular Raven House seal in green." /></figure>
        <figure className="rv-pan rv-reveal" data-reveal="" data-stir="0"><Pic name="poster-woman" sizes={half} alt="Green poster with a portrait of an elderly woman: Observe, Preserve and Interpret Africa’s recorded history and stories." /></figure>
      </div>

      <section className="grid-12 rv-about" aria-labelledby="rv-about">
        <h2 id="rv-about">About the project</h2>
        <div className="rv-about-text">
          <p>The Raven House is a cultural archive and library. It exists to observe, preserve and interpret Africa’s recorded history and stories.</p>
          <p>An archive can feel closed, with its grey boxes, its rules and a door you are not sure you may open. This one needed to be serious about the records and warm towards the person who came to read them.</p>
          <p>The raven stands beside the name, which is set in a sharp serif. Where there is no room for both, the letters TRH join into a monogram. Enlarged and cropped, the same three letters become a pattern for banners, cups and box lids.</p>
          <p>Colour does the sorting. Each part of the house has a dark colour and one that speaks on top of it, so a reader can tell a library ticket from an archive folder before reading a word.</p>
          <p>Photographs are laid over sheets of flat colour, the way papers build up on a desk. The layers can be seen on posters, on the homepage and in the tickets.</p>
          <dl>
            <div><dt>Sector</dt><dd>Arts and culture</dd></div>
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
