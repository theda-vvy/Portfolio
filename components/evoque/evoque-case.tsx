/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { evoqueSource } from '@/lib/evoque-source';
import { evoqueMarks } from '@/lib/evoque-marks';
import { LinkArrow } from '@/components/link-arrow';
import { Arc, ColourPairs, Expressions, HoldScrub, Lockup, MethodRail, PatternField, Tagline, WingStage, Wordmark } from '@/components/evoque/evoque-interactive';

function Pic({ name, alt, sizes = '100vw', caption }: { name: string; alt: string; sizes?: string; caption?: string }) {
  const item = evoqueSource(name);
  const img = <img src={item.src} srcSet={item.srcSet} sizes={item.srcSet ? sizes : undefined} alt={alt} width={item.width} height={item.height} loading="lazy" decoding="async" />;
  if (!caption) return img;
  return <figure>{img}<figcaption className="meta">{caption}</figcaption></figure>;
}

/** A section opens with its number in orange (the only orange on the page), a Marcellus headline and a short intro. */
function Head({ id, num, title, children }: { id: string; num: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Arc as="header" className="grid-12 ev-head">
      <p className="ev-num ev-arc meta">{num}</p>
      <h2 id={id} className="ev-h2 ev-arc">{title}</h2>
      {children && <div className="ev-intro ev-arc">{children}</div>}
    </Arc>
  );
}

/** Each act of the page is named after a step of the agency's method. */
function Act({ id, step, line }: { id: string; step: number; line: string }) {
  const names = ['Evoke', 'Immerse', 'Move'];
  return (
    <Arc as="div" className="grid-12 ev-act" id={`ev-act-${id}`}>
      <p className="ev-act-steps meta ev-arc" aria-hidden="true">{names.map((name, index) => <span key={name} data-on={index === step || undefined}>{name}</span>)}</p>
      <h2 className="ev-act-name ev-arc">{names[step]}.</h2>
      <p className="ev-act-line ev-arc">{line}</p>
    </Arc>
  );
}

const pairs = [
  { name: 'Indigo', deep: '#27215A', light: '#CABEF9', meaning: 'Authority, depth, confidence' },
  { name: 'Magenta', deep: '#830044', light: '#FFB3CA', meaning: 'Warmth, boldness, energy' },
  { name: 'Lime', deep: '#415005', light: '#DBF9AB', meaning: 'Growth, groundedness, nature' },
  { name: 'Rose', deep: '#61001C', light: '#FFC2C6', meaning: 'Heritage, earthiness, warmth' },
];

const lines = [
  { label: 'Give feeling direction', text: <>Give feeling <em style={{ '--em': '#B07CE0' } as CSSProperties}>direction.</em></>, posters: [
    { name: 'poster-direction', alt: 'White poster reading Give feeling direction, over pink overlapping squircle outlines.' },
    { name: 'booklets', alt: 'Two printed booklets titled Give feeling direction, with a dark glass loop on the cover.' },
  ] },
  { label: 'Move people meaningfully', text: <>Move people, <em style={{ '--em': '#E8798C' } as CSSProperties}>meaningfully.</em></>, posters: [
    { name: 'poster-move-black', alt: 'Black poster reading Move people meaningfully, with thin iridescent light trails.' },
    { name: 'poster-move-rose', alt: 'Rose poster reading Move people meaningfully over a faint squircle pattern.' },
  ] },
  { label: 'Create something people can feel', text: <>Create something people <em style={{ '--em': '#8C7CF0' } as CSSProperties}>can feel.</em></>, posters: [
    { name: 'poster-feel-glass', alt: 'Black poster reading Create something people can feel, above a glass form in violet and coral.' },
    { name: 'poster-feel-indigo', alt: 'Indigo poster with fine wave lines and Create something people can feel on a black band.' },
  ] },
  { label: 'Belonging made effective', text: <>Belonging, <em style={{ '--em': '#D98BC0' } as CSSProperties}>made effective.</em></>, posters: [
    { name: 'poster-belonging-3d', alt: 'Lilac poster reading Belonging, made effective, with a soft looping 3D form.' },
    { name: 'poster-belonging-black', alt: 'Black poster reading Belonging, made effective, with pink squircle outlines in the corner.' },
  ] },
  { label: 'Culture made effective', text: <>Culture, <em style={{ '--em': '#E8798C' } as CSSProperties}>made effective.</em></>, posters: [
    { name: 'poster-culture-rose', alt: 'Rose poster reading Culture, made effective, with a large pink wordmark at the foot.' },
    { name: 'poster-magenta', alt: 'Magenta poster with the logo centred over a fine squircle pattern.' },
  ] },
  { label: 'Designed to shape ideas', text: <>Designed to <em style={{ '--em': '#A9B86A' } as CSSProperties}>shape ideas.</em></>, posters: [
    { name: 'poster-shape-ideas', alt: 'Black poster reading Designed to shape ideas, over a dark olive sculptural form.' },
    { name: 'poster-culture-black', alt: 'Black poster reading Culturally relevant experiences designed to move people, with a dark glass form and lime outlines.' },
  ] },
];

/** In use, as an editorial spread: each item names its columns, so the page keeps an asymmetric rhythm. */
const uses: { name: string; alt: string; caption: string; cols: string; drop?: boolean }[] = [
  { name: 'cards', alt: 'A stack of magenta business cards with the logo, under a hard shadow.', caption: 'Business cards', cols: '1 / 8' },
  { name: 'cap-line', alt: 'An indigo cap pegged to a line against a blue sky, with the framed symbol in lilac.', caption: 'Cap', cols: '9 / 13', drop: true },
  { name: 'notebooks', alt: 'Two magenta spiral notebooks with a fine squircle pattern.', caption: 'Notebooks', cols: '1 / 7' },
  { name: 'tee-back', alt: 'The back of a white T-shirt carrying a large pink wing.', caption: 'T-shirt', cols: '8 / 12', drop: true },
  { name: 'letterhead', alt: 'An EVOQUE letterhead with the tagline in the corner and pink squircle outlines at the head.', caption: 'Letterhead', cols: '2 / 6' },
  { name: 'envelope', alt: 'A dark DL envelope with the logo and pink squircle outlines.', caption: 'Envelope', cols: '7 / 13', drop: true },
  { name: 'tote', alt: 'A cream tote bag with a small wordmark and a printed line.', caption: 'Tote', cols: '1 / 8' },
  { name: 'pin', alt: 'The wing as a gold pin on a navy lapel.', caption: 'Pin', cols: '9 / 13' },
  { name: 'id-card', alt: 'A staff ID and a burgundy booklet on a slatted bench.', caption: 'Staff ID', cols: '1 / 7', drop: true },
  { name: 'cap-ear', alt: 'A white cap with the wordmark embossed, seen close beside the wearer\u2019s ear.', caption: 'Cap, embossed', cols: '8 / 12' },
  { name: 'print-wordmark', alt: 'A lime and olive print with the wordmark repeated large, on a brown surface.', caption: 'Print', cols: '1 / 6' },
  { name: 'tee-leaves', alt: 'A white T-shirt on leaves with a small lilac wordmark and squircle outlines.', caption: 'T-shirt', cols: '7 / 12', drop: true },
];

const configurations = [
  { name: 'Primary', use: 'Website headers, proposals, signage', kind: 'primary' },
  { name: 'Compact', use: 'Social headers, presentation footers', kind: 'compact' },
  { name: 'Icon', use: 'App icon, avatar, favicon', kind: 'icon' },
  { name: 'Wordmark', use: 'Document footers, email signatures', kind: 'word' },
] as const;

function Configuration({ kind }: { kind: (typeof configurations)[number]['kind'] }) {
  const sq = <path d={evoqueMarks.squircle} />;
  const wing = <><path d={evoqueMarks.wingUpper} /><path d={evoqueMarks.wingBase} /></>;
  if (kind === 'word') return <Wordmark className="ev-config-word" />;
  if (kind === 'icon') return <svg className="ev-config-icon" viewBox="0 0 92.4 92.4" aria-hidden="true">{sq}<g className="ev-knock">{wing}</g></svg>;
  return (
    <span className="ev-config-lockup">
      <svg viewBox={kind === 'compact' ? '22 10 50 72' : '0 0 92.4 92.4'} aria-hidden="true">{kind === 'compact' ? wing : <>{sq}<g className="ev-knock">{wing}</g></>}</svg>
      <Wordmark />
    </span>
  );
}

export function EvoqueCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="ev">
      <MethodRail />
      <section className="ev-hero" aria-labelledby="ev-title">
        <div className="grid-12 ev-hero-grid">
          <p className="meta ev-hero-back"><a href="/work" className="ev-back"><span aria-hidden="true" className="ev-back-arrow"><LinkArrow /></span>All work</a></p>
          <div className="ev-hero-text">
            <h1 id="ev-title" className="ev-title"><Lockup /></h1>
            <p className="ev-hero-line">Emotion, made effective.</p>
            <p className="ev-lede">Identity for an experience agency in Lagos that starts every brief with one question: what should people feel, and what should that feeling achieve? I built the system to give feeling a direction.</p>
          </div>
          <div className="ev-hero-media"><WingStage /></div>
          <dl className="ev-facts meta">
            <div><dt>Work</dt><dd>Verbal and visual identity, guidelines</dd></div>
            <div><dt>Sector</dt><dd>Experience agency, Lagos</dd></div>
            <div><dt>Scope</dt><dd>Mark, colour, type, pattern, applications</dd></div>
            <div><dt>Credit</dt><dd>Independent work</dd></div>
          </dl>
        </div>
      </section>

      <Act id="evoke" step={0} line="Start with the feeling." />

      <section className="ev-section" aria-labelledby="ev-idea">
        <Head id="ev-idea" num="01" title={<>Most agencies compete on spectacle. <span className="ev-soft">EVOQUE competes on response.</span></>}>
          <p>Events in Lagos are loud, busy and often hard to tell apart. People attend, but they are not always moved, and brands cannot always trace what they paid for.</p>
          <p>EVOQUE begins with the feeling and designs what happens after it. I wanted an identity that holds both halves of that: the emotion, and the reason for it.</p>
        </Head>
        <Arc className="grid-12 ev-method">
          {[
            { name: 'Evoke', body: 'Awaken a feeling.' },
            { name: 'Immerse', body: 'Give it a form people can step into.' },
            { name: 'Move', body: 'Turn it into a response.' },
          ].map((step, index) => (
            <div key={step.name} className="ev-method-step ev-arc">
              <p className="meta">{String(index + 1).padStart(2, '0')}</p>
              <p className="ev-method-name">{step.name}</p>
              <p>{step.body}</p>
            </div>
          ))}
        </Arc>
      </section>
      <Arc className="ev-bleed"><Pic name="billboard-alt" alt="Black banner with the logo and the line Culturally relevant experiences designed to shape ideas, beside overlapping lilac squircle outlines." /></Arc>

      <section className="ev-section" aria-labelledby="ev-mark">
        <Head id="ev-mark" num="02" title="A wing, with somewhere to land.">
          <p>Three curved strokes make a wing and, read again, an E. The top stroke leads, the middle opens, the base grounds.</p>
          <p>On its own the wing is only a gesture, so I gave it a squircle to sit in: round enough to feel human, square enough to feel sure. Move across the mark to put it there.</p>
        </Head>
        <div className="grid-12"><HoldScrub /></div>
        <Arc className="grid-12 ev-configs">
          {configurations.map((config) => (
            <figure key={config.name} className="ev-config ev-arc">
              <div className="ev-config-plate"><Configuration kind={config.kind} /></div>
              <figcaption><span className="ev-config-name">{config.name}</span><span className="meta">{config.use}</span></figcaption>
            </figure>
          ))}
        </Arc>
        <p className="grid-12 ev-footnote meta"><span>The wordmark is drawn, not typed. It is always lowercase and always used from the file.</span></p>
      </section>

      <Act id="immerse" step={1} line="Give it a form." />

      <section className="ev-section" aria-labelledby="ev-colour">
        <Head id="ev-colour" num="03" title="Colour comes in pairs.">
          <p>Four deep tones, each with a lighter companion, so the brand can change the mood of a room without changing its name. The page itself stays warm white, and colour comes in when something matters. No layout uses more than three.</p>
        </Head>
        <div className="grid-12"><ColourPairs pairs={pairs} /></div>
        <Arc className="grid-12 ev-spark">
          <span className="ev-spark-chip ev-arc" aria-hidden="true" />
          <p className="ev-arc">Orange, <span className="meta">#EC6E00</span>, is the spark: a label, a call to action, the number that matters. Never more than a tenth of a layout. On this page it marks the section numbers and nothing else.</p>
        </Arc>
      </section>

      <section className="ev-section ev-white" aria-labelledby="ev-type">
        <Head id="ev-type" num="04" title="Marcellus leads. Manrope supports.">
          <p>A classical serif with warmth carries the feeling: the title, the line you remember. A geometric sans does the explaining. One Marcellus moment per section, and never in body copy.</p>
        </Head>
        <Arc className="grid-12 ev-type">
          <div className="ev-type-lead ev-arc"><p className="meta">Marcellus · Display</p><Tagline /></div>
          <div className="ev-type-body ev-arc"><p className="meta">Manrope · Text</p><p className="ev-type-text">We identify the emotion most capable of advancing a strategic objective, give it form, and direct the response.</p></div>
        </Arc>
      </section>

      <section className="ev-section ev-dark" aria-labelledby="ev-pattern">
        <Head id="ev-pattern" num="05" title="Quiet until you look.">
          <p>The squircle leaves the logo and becomes the pattern: overlapping outlines for backgrounds, a frame for portraits, a break between sections. It stays faint so it adds depth without competing with the mark.</p>
        </Head>
        <Arc className="ev-pattern-wrap"><PatternField /></Arc>
        <Arc className="grid-12 ev-pattern-pair">
          <div className="ev-arc"><Pic name="envelope-dark" alt="A dark envelope with the logo and pink squircle outlines running off the edge." sizes="(max-width: 900px) 100vw, 58vw" /></div>
          <div className="ev-arc"><Pic name="billboard" alt="White banner with the logo and Culturally relevant experiences designed to shape ideas, beside lime squircle outlines." sizes="(max-width: 900px) 100vw, 40vw" /></div>
        </Arc>
      </section>

      <Act id="move" step={2} line="Turn it into a response." />

      <section className="ev-section" aria-labelledby="ev-lines">
        <Head id="ev-lines" num="06" title="Lines that move people.">
          <p>I wrote the tagline and the voice along with the visuals. The tagline never changes; around it sit a few campaign lines, each set in two beats: the feeling first, then its direction in a lighter colour from the pair.</p>
        </Head>
        <div className="grid-12"><Expressions lines={lines} /></div>
      </section>

      <section className="ev-section ev-white" aria-labelledby="ev-use">
        <Head id="ev-use" num="07" title="From a business card to a stage.">
          <p>Stationery, clothing, print and social, built from the same few parts. These are design presentations, not a record of a live rollout.</p>
        </Head>
        <div className="grid-12 ev-uses">
          {uses.map((item) => (
            <Arc key={item.name} as="figure" className={`ev-use ${item.drop ? 'ev-use-drop' : ''}`} style={{ '--cols': item.cols } as CSSProperties}>
              <div className="ev-arc"><Pic name={item.name} alt={item.alt} sizes="(max-width: 700px) 100vw, 50vw" /></div>
              <figcaption className="meta ev-arc">{item.caption}</figcaption>
            </Arc>
          ))}
        </div>
      </section>
      <Arc className="ev-bleed"><Pic name="poster-wordmark-lime" alt="Lime poster with the lowercase wordmark repeated large in olive." /></Arc>

      <section className="ev-section ev-close" aria-labelledby="ev-close" id="ev-end">
        <Arc className="grid-12 ev-close-grid">
          <h2 id="ev-close" className="ev-close-title ev-arc">Feeling, with direction.</h2>
          <p className="ev-close-line ev-arc">A system that lets the agency change the mood of a room without losing its name.</p>
          <div className="ev-credit ev-arc">
            <p className="meta">{project.credits.join(' · ')}</p>
            <p className="meta">Applications are design presentations, not evidence of a live rollout.</p>
            <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
        </Arc>
      </section>
      {next && next.slug !== project.slug && <a className="next-project" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
