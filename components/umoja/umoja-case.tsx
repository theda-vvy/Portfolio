/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { CSSProperties } from 'react';
import type { Project } from '@/lib/portfolio';
import { umojaSource } from '@/lib/umoja-source';
import { LinkArrow } from '@/components/link-arrow';
import { Loose } from '@/components/loose';
import { NextProject } from '@/components/next-project';
import { Reveal, UmojaClips, UmojaFramed, UmojaLens, UmojaLockup, UmojaMarkFilm, UmojaShapes, UmojaVoice } from '@/components/umoja/umoja-interactive';

function Pic({ name, alt, sizes = '100vw' }: { name: string; alt: string; sizes?: string }) {
  const item = umojaSource(name);
  return <img src={item.src} srcSet={item.srcSet} sizes={item.srcSet ? sizes : undefined} alt={alt} width={item.width} height={item.height} loading="lazy" decoding="async" />;
}

/** A loose spread of pictures. Each one names its place in the grid, and how far it trails the scroll. */
type Piece = { name: string; alt: string; at: string; drift?: number; sway?: number; sizes?: string };
function Spread({ className, items }: { className: string; items: Piece[] }) {
  return (
    <div className={`um-spread ${className}`}>
      {items.map((item) => (
        <figure key={item.name} className={`um-at-${item.at}`} data-drift={item.drift} data-sway={item.sway}>
          <Pic name={item.name} alt={item.alt} sizes={item.sizes ?? '(max-width: 760px) 60vw, 45vw'} />
        </figure>
      ))}
    </div>
  );
}

/** A Be Still sticker, turning slowly over the corner of something else. */
function Sticker({ name, at, turns = false }: { name: string; at: string; turns?: boolean }) {
  return <span className={`um-sticker um-sticker-${at}`} data-turns={turns || undefined} aria-hidden="true"><Pic name={name} alt="" sizes="220px" /></span>;
}

const colours = [
  { name: 'Warm Ivory', hex: '#F5EDE4', share: 22, ink: '#3D2B2E' },
  { name: 'Oat', hex: '#E8DDD1', share: 18, ink: '#3D2B2E' },
  { name: 'Dusty Rose', hex: '#C4A5A0', share: 7, ink: '#3D2B2E' },
  { name: 'Softened Sage', hex: '#A2B09A', share: 7, ink: '#3D2B2E' },
  { name: 'Shared Clay', hex: '#B8866B', share: 6, ink: '#2A1C1F' },
  { name: 'Deep Plum', hex: '#3D2B2E', share: 22, ink: '#F5EDE4' },
  { name: 'Deep Olive', hex: '#3B4A2F', share: 18, ink: '#F5EDE4' },
];

const voices = [
  { word: 'Still', who: 'Everyone', ground: '#3B4A2F', ink: '#F5EDE4', accent: '#A2C98A' },
  { word: 'Held', who: 'The treatment room', ground: '#C4A5A0', ink: '#3D2B2E', accent: '#F9F2EA' },
  { word: 'Sure', who: 'The boardroom', ground: '#3D2B2E', ink: '#F5EDE4', accent: '#E18858' },
  { word: 'Ready', who: 'The institute', ground: '#E18858', ink: '#3D2B2E', accent: '#FBEFE4' },
  { word: 'Open', who: 'The day a spa opens', ground: '#A2B09A', ink: '#2B3622', accent: '#F9F2EA' },
];

const towels = umojaSource('care-towels');

export function UmojaCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="um">
      <Loose />
      <UmojaClips />

      <section className="um-hero" aria-labelledby="um-title">
        <div className="grid-12 um-hero-grid">
          <p className="meta um-hero-back"><a href="/work" className="um-back"><span aria-hidden="true" className="um-back-arrow"><LinkArrow /></span>All work</a></p>
          <h1 id="um-title" className="um-title"><UmojaLockup /></h1>
          <p className="um-lede">Identity for a wellness consultancy and training institute that designs, staffs and runs spas. I built it on a single gesture and the idea that good care is prepared, not installed.</p>
          <figure className="um-hero-picture"><img src={towels.src} srcSet={towels.srcSet} width={towels.width} height={towels.height} sizes="100vw" alt="Rolled towels, a lit candle and a speckled clay bottle." fetchPriority="high" decoding="async" /></figure>
        </div>
      </section>

      <section className="um-held" aria-labelledby="um-idea">
        <Reveal className="grid-12 um-held-copy">
          <h2 id="um-idea" className="um-h2">People do not come for a treatment. They come to be held.</h2>
          <div>
            <p>Umoja designs, builds, staffs, trains and runs spas for hotel groups, developers and resorts, and its institute trains the therapists who work in them.</p>
            <p>Most of the industry treats a spa as construction: finish the room and the spa is done. Umoja knows the room is the easy part. The hands, the standards and the team are the whole thing, so I built the brand around one line: wellness isn’t installed, it’s prepared.</p>
          </div>
        </Reveal>
      </section>

      <section className="um-mark" aria-labelledby="um-mark">
        <UmojaMarkFilm />
        <Reveal className="grid-12 um-mark-copy">
          <h2 id="um-mark" className="um-h2">One open hand, mirrored.</h2>
          <p>Umoja means unity in Swahili. I started with one gesture, a hand held open with room inside it, and turned it to meet itself. The two hands are deliberately unequal, because a perfect mirror looked mechanical. Where they meet, the space becomes a heart.</p>
        </Reveal>
        <Spread className="um-worn" items={[
          { name: 'pin', alt: 'The mark as an ivory enamel pin on a green jacket.', at: 'a', drift: -30 },
          { name: 'cap', alt: 'Stacked plum caps embroidered with the shapes and the mark.', at: 'b', drift: 30 },
        ]} />
      </section>

      <section className="um-care" aria-labelledby="um-shapes">
        <Reveal className="grid-12 um-care-head">
          <h2 id="um-shapes" className="um-h2">Care takes shape.</h2>
          <p>I drew five open forms, for holding, connection, gathering, guidance and shelter. They can be ceramic, textile or glass, and each one can frame a photograph.</p>
        </Reveal>
        <UmojaShapes />
        <div className="um-frames">
          <div className="um-frames-gather" data-drift="30"><UmojaFramed shape="gather" name="care-hands" alt="A therapist's hands resting on a guest's back." sizes="(max-width: 900px) 80vw, 34vw" /></div>
          <div className="um-frames-shelter" data-drift="-20"><UmojaFramed shape="shelter" name="care-candle" alt="Folded towels and a lit candle in a dark room." sizes="(max-width: 900px) 50vw, 24vw" /></div>
          <div className="um-frames-connect" data-drift="30"><UmojaFramed shape="connect" name="care-foot" alt="Hands working oil into a guest's foot." sizes="(max-width: 900px) 70vw, 34vw" /></div>
        </div>
      </section>

      <UmojaVoice states={voices}>
        <div className="grid-12 um-voice-head">
          <h2 id="um-voice" className="um-h2">An instruction, not a description.</h2>
          <p>“Be” never changes. The second word depends on who is listening. Boxless Studio wrote the verbal identity, and I set it in Faculty Glyphic, with Manrope for reading.</p>
        </div>
      </UmojaVoice>

      <section className="um-posters" aria-labelledby="um-posters">
        <Reveal className="grid-12 um-posters-head"><h2 id="um-posters" className="um-h2">Good care is not a luxury. It is a standard.</h2></Reveal>
        <div className="um-posters-wall">
          <div data-drift="90">
            <Pic name="post-standard-glass" alt="Olive poster: Good care is not a luxury. It is a standard, over a glass hook shape." sizes="(max-width: 760px) 46vw, 30vw" />
            <Pic name="post-knowledge" alt="Ivory poster: Building knowledge into practice, under a band of pattern." sizes="(max-width: 760px) 46vw, 30vw" />
            <Pic name="post-programme" alt="Plum poster for a team leadership programme, with a clay glass crescent." sizes="(max-width: 760px) 46vw, 30vw" />
          </div>
          <div data-drift="-70">
            <Pic name="post-question" alt="Rose poster asking What does it mean to prepare a space with care?, above a clay textile shape." sizes="(max-width: 760px) 46vw, 30vw" />
            <Pic name="post-delivery-oil" alt="Plum poster: From early development to everyday delivery, with oil poured into a hand inside the Gather shape." sizes="(max-width: 760px) 46vw, 30vw" />
            <Pic name="post-standard-ceramic" alt="Ivory poster: Good care is not a luxury. It is a standard, over an olive ceramic shape." sizes="(max-width: 760px) 46vw, 30vw" />
          </div>
          <div data-drift="120">
            <Pic name="post-delivery-sage" alt="Ivory poster: From early development to everyday delivery, with two sage textile hooks." sizes="(max-width: 760px) 46vw, 30vw" />
            <Pic name="post-candle" alt="Folded towels and a candle in low light, with the Umoja logo." sizes="(max-width: 760px) 46vw, 30vw" />
            <Pic name="post-standard-ring" alt="Plum poster: Good care is not a luxury. It is a standard, with a ceramic ring." sizes="(max-width: 760px) 46vw, 30vw" />
          </div>
          <Sticker name="badge-still" at="wall" turns />
        </div>
      </section>
      <div className="um-street"><Pic name="billboard-material" alt="Orange street display: The future of wellness in Africa, with a sage textile stool." /></div>

      <section className="um-people" aria-labelledby="um-people">
        <div className="um-people-pattern" aria-hidden="true" />
        <div className="um-people-badge"><span data-sway="0.05"><Pic name="id-lanyard" alt="A staff ID for a wellness trainer hanging from an orange strap." sizes="(max-width: 900px) 100vw, 60vw" /></span></div>
        <Reveal className="grid-12 um-people-copy">
          <h2 id="um-people" className="um-h2">Everyone wears a shape.</h2>
          <p>Trainers and therapists are the first thing a guest meets, so I put their portraits inside the shapes. Two people can wear different ones and still look like one team.</p>
        </Reveal>
      </section>

      <section className="um-institute" aria-label="Institute and presentations">
        <Spread className="um-books" items={[
          { name: 'id-clay', alt: 'Ivory staff ID for a wellness trainer, her portrait cropped inside the clay Gather shape.', at: 'a', drift: 70 },
          { name: 'id-sage', alt: 'Green staff ID with the same portrait inside an olive shape and a Be Still badge.', at: 'b', drift: -50 },
          { name: 'prospectus-clay', alt: 'Clay prospectus: Foundations of professional wellness practice, with stacked material slabs.', at: 'c', drift: 90 },
          { name: 'prospectus-sage', alt: 'Ivory prospectus: Wellness practice, everything you need to know, with a ceramic ring and a sage pill.', at: 'd', drift: -30 },
        ]} />
        <Spread className="um-slides" items={[
          { name: 'slide-title', alt: 'Plum title slide reading Be Still, with a clay ceramic crescent.', at: 'a', drift: 40, sizes: '(max-width: 760px) 100vw, 66vw' },
          { name: 'slide-section', alt: 'Orange section slide reading Concept and experience.', at: 'b', drift: -60 },
          { name: 'slide-content', alt: 'Ivory content slide, Building the guest experience, with a sage Gather shape.', at: 'c', drift: 60 },
        ]} />
      </section>

      <section className="um-colour" aria-labelledby="um-colour">
        <Reveal className="grid-12 um-colour-head">
          <h2 id="um-colour" className="um-h2">Warmth and depth, held in balance.</h2>
          <p>Most of the brand is warm ivory and oat. Three soft colours are used as accents, and two dark ones are for text. I checked that every text and background pair is easy to read.</p>
        </Reveal>
        <Reveal className="um-bands">
          {colours.map((item, index) => (
            <div key={item.name} style={{ '--c': item.hex, '--on': item.ink, '--share': item.share, '--i': index } as CSSProperties}><span>{item.name}</span><span className="meta">{item.hex}</span></div>
          ))}
        </Reveal>
      </section>

      <section className="um-out" aria-label="Out in the world">
        <Spread className="um-carried" items={[
          { name: 'tote', alt: 'An ivory tote reading Better care, built in, hung on a wooden chair.', at: 'a', drift: 40, sizes: '(max-width: 760px) 100vw, 60vw' },
          { name: 'tee', alt: 'A white T-shirt with a small green Be Still badge, worn by someone holding a skateboard.', at: 'b', drift: -60 },
          { name: 'poster-wall', alt: 'A framed poster on a dark shopfront, with a massage photographed inside the Gather shape.', at: 'c', drift: 70 },
          { name: 'billboard-statement', alt: 'Plum billboard against a blue sky: We prepare your spaces, people and operations for opening.', at: 'd', drift: -30, sizes: '(max-width: 760px) 100vw, 60vw' },
        ]} />
      </section>
      <div className="um-street"><Pic name="billboard-promise" alt="Olive rooftop billboard reading Better care, built in, with a ceramic ring and textile pill." /></div>

      <section className="um-close" aria-label="Credits">
        <div className="grid-12 um-close-grid">
          <div className="um-close-ring"><UmojaLens base={{ name: 'ring-sage', alt: 'A speckled ceramic ring holding a sage textile pill, beside a small brass disc.' }} alt={{ name: 'ring-plum' }} /></div>
          <p className="um-close-title">Be Still.</p>
          <div className="um-credit">
            <dl className="um-facts meta">
              <div><dt>Work</dt><dd>Brand identity and guidelines</dd></div>
              <div><dt>Scope</dt><dd>Mark, colour, type, shapes, 3D, applications</dd></div>
              <div><dt>Verbal identity</dt><dd>Boxless Studio</dd></div>
            </dl>
            <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
        </div>
      </section>
      {next && next.slug !== project.slug && <NextProject next={next} />}
    </main>
  );
}
