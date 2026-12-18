/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { umojaSizes } from '@/lib/umoja-sizes';
import { LinkArrow } from '@/components/link-arrow';
import { SchleppPointer as Pointer, SchleppReveal as Reveal } from '@/components/schlepp/schlepp-interactive';
import { UmojaDeck, UmojaDrift, UmojaFloat, UmojaHeroImage, UmojaHeroLockup, UmojaLivingLine, UmojaMarkSteps, UmojaModel, UmojaShapes } from '@/components/umoja/umoja-interactive';
import { umojaSource } from '@/lib/umoja-source';

function Pic({ name, alt, sizes = '100vw', eager }: { name: string; alt: string; sizes?: string; eager?: boolean }) {
  const item = umojaSource(name);
  return <img src={item.src} srcSet={item.srcSet} sizes={item.srcSet ? sizes : undefined} alt={alt} width={item.width} height={item.height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />;
}

function Chapter({ id, title, intro, tone = 'ivory', label, children }: { id: string; title: ReactNode; intro?: ReactNode; tone?: 'ivory' | 'oat' | 'plum' | 'olive'; label?: string; children: ReactNode }) {
  return (
    <section className={`um-chapter um-${tone}`} aria-labelledby={id}>
      <Reveal className="grid-12 um-head">
        {label && <p className="um-label meta">{label}</p>}
        <h2 id={id} className="um-h2">{title}</h2>
        {intro && <p className="um-intro">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}

/** Images in a row share one height; their widths follow their proportions. Each wipes up, then drifts against the pointer. */
function Row({ items, caption }: { items: [string, string][]; caption?: string }) {
  return (
    <Reveal className="um-row-wrap" threshold={0.15}>
      <Pointer className="um-row" style={{ gridTemplateColumns: items.map(([name]) => { const [w, h] = umojaSizes[name] ?? [1, 1]; return `${(w / h).toFixed(3)}fr`; }).join(' ') }}>
        {items.map(([name, alt], index) => (
          <figure key={name} style={{ '--i': index } as CSSProperties}>
            <div className="um-plate"><Pic name={name} alt={alt} sizes={`(max-width: 700px) 100vw, ${Math.round(100 / items.length)}vw`} /></div>
          </figure>
        ))}
      </Pointer>
      {caption && <p className="um-row-caption meta">{caption}</p>}
    </Reveal>
  );
}

const living = [
  { word: 'Still', who: 'The brand' },
  { word: 'Held', who: 'The treatment room' },
  { word: 'Sure', who: 'The boardroom' },
  { word: 'Ready', who: 'The institute' },
  { word: 'Open', who: 'The day a spa opens' },
];

const palette: { name: string; hex: string; family: string; share: number; light?: boolean }[] = [
  { name: 'Warm Ivory', hex: '#F5EDE4', family: 'Surface', share: 22, light: true },
  { name: 'Oat', hex: '#E8DDD1', family: 'Surface', share: 18, light: true },
  { name: 'Dusty Rose', hex: '#C4A5A0', family: 'Accent', share: 7, light: true },
  { name: 'Softened Sage', hex: '#A2B09A', family: 'Accent', share: 7, light: true },
  { name: 'Shared Clay', hex: '#B8866B', family: 'Accent', share: 6 },
  { name: 'Deep Plum', hex: '#3D2B2E', family: 'Anchor', share: 22 },
  { name: 'Deep Olive', hex: '#3B4A2F', family: 'Anchor', share: 18 },
];

const pairs: { word: string; fg: string; bg: string; ratio: string; use: string }[] = [
  { word: 'Be Still.', fg: '#3D2B2E', bg: '#F5EDE4', ratio: '11.4:1', use: 'Plum on Ivory · body' },
  { word: 'Be Held.', fg: '#3B4A2F', bg: '#F5EDE4', ratio: '8.2:1', use: 'Olive on Ivory · body' },
  { word: 'Be Ready.', fg: '#3D2B2E', bg: '#C4A5A0', ratio: '5.9:1', use: 'Plum on Rose · body' },
  { word: 'Be Open.', fg: '#3B4A2F', bg: '#A2B09A', ratio: '4.2:1', use: 'Olive on Sage · headlines only' },
  { word: 'Be Well.', fg: '#F5EDE4', bg: '#3B4A2F', ratio: '8.2:1', use: 'Ivory on Olive · body' },
];

const posts: { name: string; alt: string }[] = [
  { name: 'post-standard-glass', alt: 'Olive poster: Good care is not a luxury. It is a standard, over a glass hook shape.' },
  { name: 'post-hands', alt: 'Photograph of a hand treatment with the Be Still badge.' },
  { name: 'post-delivery-sage', alt: 'Ivory poster: From early development to everyday delivery, with a sage textile shape.' },
  { name: 'post-towels', alt: 'Rolled towels and a candle, with a small Be Still badge.' },
  { name: 'post-standard-ring', alt: 'Plum poster with a speckled ceramic ring holding a dark textile pill.' },
  { name: 'post-programme', alt: 'Plum social post announcing Team leadership in wellness, with a rose glass crescent.' },
  { name: 'post-delivery-oil', alt: 'Plum poster with oil poured into a hand, inside the Gather shape.' },
  { name: 'post-question', alt: 'Rose poster asking What does it mean to prepare a space with care?, above a clay textile shape.' },
  { name: 'post-candle', alt: 'Folded towels and a candle in low light, with the Umoja logo.' },
  { name: 'post-standard-ceramic', alt: 'Ivory social post with a speckled olive Gather shape and a Be Still badge.' },
  { name: 'post-knowledge', alt: 'Ivory poster reading Building knowledge into practice, under a band of the pattern.' },
];

const floaters = [
  { name: '3d/shelter-ceramic', x: 6, y: 8, w: 16, d: 1.2, r: -8 },
  { name: '3d/hold-glass', x: 74, y: 4, w: 19, d: 0.7, r: 10 },
  { name: '3d/gather-textile', x: 82, y: 58, w: 13, d: 1.4, r: 6 },
  { name: '3d/guide-glass', x: 2, y: 60, w: 10, d: 0.9, r: -14 },
  { name: '3d/connect-ceramic', x: 58, y: 74, w: 12, d: 0.5, r: 4 },
];

export function UmojaCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="um">
      <div className="um-progress" aria-hidden="true" />

      <section className="um-hero" aria-labelledby="um-title">
        <div className="grid-12 um-hero-top">
          <p className="meta um-hero-label"><a href="/work" className="um-back"><span aria-hidden="true" className="um-back-arrow"><LinkArrow /></span>All work</a></p>
          <h1 id="um-title" className="um-title"><UmojaHeroLockup /></h1>
          <div className="um-hero-copy">
            <p className="um-deck"><strong>Be Still.</strong> A wellness consultancy and training institute, given one identity built on a single gesture: a hand, held open.</p>
            <dl className="um-block meta">
              <div><dt>Work</dt><dd>Brand identity and guidelines</dd></div>
              <div><dt>Verbal identity</dt><dd>Boxless Studio</dd></div>
              <div><dt>Sector</dt><dd>Wellness consultancy and training</dd></div>
            </dl>
          </div>
        </div>
        <UmojaHeroImage>
          <Pic name="campaign-hands" eager alt="Umoja campaign: an olive panel reading Building knowledge into practice beside a photograph of a therapist's hands at work, joined by the Be Still badge." />
        </UmojaHeroImage>
      </section>

      <section className="um-chapter um-plum um-truth" aria-labelledby="um-truth">
        <div className="grid-12">
          <Reveal className="um-statement-wrap">
            <h2 id="um-truth" className="um-statement"><span>People do not come for a treatment.</span> <span>They come to be held.</span></h2>
          </Reveal>
          <Reveal className="um-truth-copy">
            <p>Umoja designs, builds, staffs, trains and runs spas for hotel groups, developers and resorts. Its institute trains the therapists who work in them. The founders opened a hotel spa themselves before they advised anyone on one.</p>
            <p>Most of the industry treats a spa as construction: stone, tables, candles. Finish the room and the spa is done. Umoja knows the room is the easy part. The hands, the standards and the team are the whole thing. So the brand says one thing: wellness is not installed, it is prepared, as one.</p>
          </Reveal>
        </div>
        <div className="grid-12 um-model-wrap"><UmojaModel /></div>
      </section>

      <Chapter id="um-line" title="An instruction, not a description." intro="To the guest: be still, you are held. To the owner: be still, it is handled. The first word never changes. The second changes with who is listening. Verbal identity by Boxless Studio.">
        <div className="grid-12"><UmojaLivingLine states={living} /></div>
      </Chapter>

      <Chapter id="um-mark" tone="oat" title="One open hand, mirrored." intro="Umoja means unity in Swahili. The symbol starts as one gesture, a hand held open with room inside it, then turns to meet itself.">
        <div className="grid-12">
          <UmojaMarkSteps steps={[
            { title: 'One open hand.', body: 'A single gesture with room inside it. Nothing added yet.' },
            { title: 'Mirrored, it meets itself.', body: 'Skill on one side, support on the other. The relationship is the mark.' },
            { title: 'Held. The heart in the middle.', body: 'Where the hands meet, the space between them becomes a heart.' },
          ]} />
        </div>
        <Reveal as="p" className="grid-12 um-decision"><span>The two hands are drawn slightly unequal on purpose. The guide asks that nobody tidy them into a perfect mirror.</span></Reveal>
      </Chapter>

      <Chapter id="um-colour" title="Warmth and depth, held in balance." intro="Seven colours. Warm surfaces carry most of the page, three soft accents punctuate it, and two deep anchors hold the type. Every text pairing was measured before it was allowed.">
        <Reveal className="grid-12 um-palette-wrap">
          <ul className="um-bar">
            {palette.map((colour, index) => (
              <li key={colour.name} style={{ '--c': colour.hex, '--share': colour.share, '--i': index } as CSSProperties} className={colour.light ? 'is-light' : undefined}>
                <span className="um-bar-name">{colour.name}</span>
                <span className="um-bar-hex meta">{colour.hex} · {colour.family}</span>
              </li>
            ))}
          </ul>
          <p className="um-bar-key meta"><span>40% Surfaces</span><span>20% Accents</span><span>40% Anchors</span></p>
        </Reveal>
        <Reveal className="grid-12 um-pairs">
          {pairs.map((pair, index) => (
            <div key={pair.word} style={{ '--fg': pair.fg, '--bg': pair.bg, '--i': index } as CSSProperties}>
              <p className="um-pair-word">{pair.word}</p>
              <p className="um-pair-meta"><span>{pair.ratio}</span><span>{pair.use}</span></p>
            </div>
          ))}
        </Reveal>
      </Chapter>

      <Chapter id="um-type" tone="oat" title="Character for expression. Clarity for understanding." intro="Faculty Glyphic gives Umoja its voice, in short statements with deliberate line breaks. Manrope carries everything that has to be read and used.">
        <Reveal className="grid-12 um-type">
          <div className="um-type-display">
            <p className="meta">Faculty Glyphic · Display</p>
            <Pointer className="um-type-big"><span>Prepared</span> <span>for better</span> <span>care.</span></Pointer>
            <p className="um-type-glyphs" aria-hidden="true">Aa Bb Gg Jj Qq Rr &amp; 0123456789</p>
          </div>
          <div className="um-type-text">
            <p className="meta">Manrope · Supporting</p>
            <p className="um-type-sub">Preparing teams for confident practice</p>
            <p>Clear preparation helps people understand the standards expected of them. Training should connect knowledge with practical experience, and give teams the confidence to apply both.</p>
            <ul className="meta"><li>Review the treatment sequence.</li><li>Confirm equipment and room readiness.</li><li>Identify where supervised practice is needed.</li></ul>
          </div>
        </Reveal>
      </Chapter>

      <Chapter id="um-shapes" tone="olive" title="Care takes shape." intro="Five open forms for holding, connection, gathering, guidance and shelter. They work as graphics, as image masks and as objects. They are never letters, and never a stand-in for the logo.">
        <div className="grid-12"><UmojaShapes /></div>
        <Reveal as="p" className="grid-12 um-decision"><span>Two principal materials per composition, with a third only where it helps. Every surface has to read as something you could hold.</span></Reveal>
      </Chapter>

      <Chapter id="um-people" title="The shape gives recognition. The photograph gives meaning." intro="The same forms crop the people. A therapist’s face sits inside Gather, never squeezed and never outlined, with one badge to sign it off.">
        <div className="um-plates">
          <Row items={[['id-clay', 'Ivory staff ID for a wellness trainer, her portrait cropped inside the clay Gather shape.'], ['id-lanyard', 'The staff ID in a dark holder on an orange lanyard.'], ['id-sage', 'Sage staff ID with the same portrait cropped inside an olive shape and a Be Still badge.']]} caption="Staff identification" />
        </div>
        <Reveal className="grid-12 um-badges">
          {[['badge-still', 'The Be Still badge: clay, with the words circling the mark.'], ['badge-be-still', 'Be Still set inside a rose badge.'], ['badge-mark', 'The mark on an olive badge inside a sage form.']].map(([name, alt], index) => (
            <figure key={name} style={{ '--i': index } as CSSProperties}><Pic name={name} alt={alt} sizes="(max-width: 700px) 30vw, 14vw" /></figure>
          ))}
          <p className="meta">Three badges, one per composition. A badge signs off a layout. It never replaces the logo.</p>
        </Reveal>
      </Chapter>

      <Chapter id="um-world" tone="oat" title="Prepared for different moments of use." intro="Learning, campaigns and the things people keep. These are design presentations of how the system is meant to be used, not a record of a live rollout.">
        <div className="um-plates">
          <Row items={[['prospectus-sage', 'Ivory programme prospectus: Wellness practice, everything you need to know, with a ceramic ring and a sage pill.'], ['prospectus-clay', 'Clay programme prospectus: Foundations of professional wellness practice, with three stacked material slabs.']]} caption="Institute prospectus" />
        </div>
        <Reveal className="grid-12 um-deck-wrap">
          <div className="um-deck-copy">
            <p className="um-h3">A deck that knows when to be quiet.</p>
            <p className="meta">Title, section, content and data slides. One shape, or none, per slide. Click to deal the next one.</p>
          </div>
          <UmojaDeck slides={[
            { name: 'slide-title', alt: 'Plum title slide reading Be Still, with a clay ceramic crescent.' },
            { name: 'slide-section', alt: 'Clay section divider reading Concept and experience.' },
            { name: 'slide-content', alt: 'Ivory content slide, Building the guest experience, with a sage Gather shape.' },
            { name: 'slide-data', alt: 'Process slide: Discovery, Concept, Planning, Training, Launch.' },
          ]} />
        </Reveal>
        <Reveal className="um-posts">
          <p className="grid-12 um-posts-head"><span className="um-h3">Posters and social.</span><span className="meta">Short lines in Faculty Glyphic, one object or one photograph, and the badge.</span></p>
          <UmojaDrift items={posts} />
        </Reveal>
        <div className="um-plates um-plates-after">
          <Row items={[['billboard-statement', 'Plum billboard against a blue sky: We prepare your spaces, people and operations for opening.']]} caption="Out of home" />
          <Row items={[['billboard-promise', 'Olive rooftop billboard reading Better care, built in, with a ceramic ring and textile pill.'], ['billboard-material', 'Clay street panel reading The future of wellness in Africa, beside a sage textile cylinder.']]} />
          <Row items={[['poster-series', 'Three posters on a ribbed wall: two olive glass-hook posters and an ivory poster with a clay textile shape.']]} caption="Poster series" />
          <Row items={[['tote', 'An ivory tote with the pattern and a sage badge, hung on a wooden chair.'], ['cap', 'Stacked plum caps embroidered with the five shapes.']]} />
          <Row items={[['pin', 'The mark as an ivory enamel pin on a green jacket.'], ['tee', 'A grey tee with a small sage Gather badge on the chest.']]} caption="Things people keep" />
        </div>
      </Chapter>

      <section className="um-chapter um-plum um-close" aria-labelledby="um-close">
        <UmojaFloat items={floaters}>
          <Reveal className="um-head um-close-head">
            <h2 id="um-close" className="um-close-title">Be Still.</h2>
            <p className="um-intro">Only credible because the work was done.</p>
          </Reveal>
        </UmojaFloat>
        <div className="grid-12 um-credit">
          <p className="meta">{project.credits.join(' · ')}</p>
          <p className="meta">Applications are design presentations, not evidence of a live rollout.</p>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </section>
      {next && next.slug !== project.slug && <a className="next-project" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
