/* oxlint-disable next/no-img-element -- Pre-sized static assets with hand-written srcset. */
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import type { ReactNode } from 'react';
import type { Project } from '@/lib/portfolio';
import { umojaSource } from '@/lib/umoja-source';
import { LinkArrow } from '@/components/link-arrow';
import { Reveal, UmojaColour, UmojaGallery, UmojaIndex, UmojaLens, UmojaLockup, UmojaMarkParts, UmojaMaterials, UmojaVoice } from '@/components/umoja/umoja-interactive';

function Pic({ name, alt, sizes = '100vw' }: { name: string; alt: string; sizes?: string }) {
  const item = umojaSource(name);
  return <img src={item.src} srcSet={item.srcSet} sizes={item.srcSet ? sizes : undefined} alt={alt} width={item.width} height={item.height} loading="lazy" decoding="async" />;
}

/** Every section opens the same way: its number and name in the margin, the headline and a short intro beside them. */
function Head({ id, num, name, title, children }: { id: string; num: string; name: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Reveal as="header" className="grid-12 um-sh">
      <p className="um-sh-mark meta"><span>{num}</span><span>{name}</span></p>
      <h2 id={id} className="um-h2">{title}</h2>
      {children && <div className="um-sh-intro">{children}</div>}
    </Reveal>
  );
}

const colours = [
  { name: 'Warm Ivory', hex: '#F5EDE4', role: 'Surface', share: 22, ink: '#3D2B2E' },
  { name: 'Oat', hex: '#E8DDD1', role: 'Surface', share: 18, ink: '#3D2B2E' },
  { name: 'Dusty Rose', hex: '#C4A5A0', role: 'Accent', share: 7, ink: '#3D2B2E' },
  { name: 'Softened Sage', hex: '#A2B09A', role: 'Accent', share: 7, ink: '#3B4A2F' },
  { name: 'Shared Clay', hex: '#B8866B', role: 'Accent', share: 6, ink: '#3D2B2E' },
  { name: 'Deep Plum', hex: '#3D2B2E', role: 'Anchor', share: 22, ink: '#F5EDE4' },
  { name: 'Deep Olive', hex: '#3B4A2F', role: 'Anchor', share: 18, ink: '#F5EDE4' },
];

const voices = [
  { word: 'Still', who: 'The brand' },
  { word: 'Held', who: 'The treatment room' },
  { word: 'Sure', who: 'The boardroom' },
  { word: 'Ready', who: 'The institute' },
  { word: 'Open', who: 'The day a spa opens' },
];

const uses = [
  { label: 'Staff identification', note: 'Portraits inside Gather', image: 'id-clay', href: '#um-app-ids' },
  { label: 'Institute prospectus', note: 'Learning materials', image: 'prospectus-sage', href: '#um-app-prospectus' },
  { label: 'Presentations', note: 'One shape or none per slide', image: 'slide-title', href: '#um-app-slides' },
  { label: 'Posters and social', note: 'A line, an object, the badge', image: 'post-standard-glass', href: '#um-app-posters' },
  { label: 'Out of home', note: 'Billboards and street panels', image: 'billboard-statement', href: '#um-app-ooh' },
  { label: 'Things people keep', note: 'Tote, cap, pin', image: 'tote', href: '#um-app-merch' },
];

const gallery = [
  { id: 'um-app-ids', name: 'id-clay', alt: 'Ivory staff ID for a wellness trainer, her portrait cropped inside the clay Gather shape.', caption: 'Staff ID' },
  { name: 'id-sage', alt: 'Sage staff ID with the same portrait inside an olive shape and a Be Still badge.', caption: 'Staff ID, sage' },
  { id: 'um-app-prospectus', name: 'prospectus-sage', alt: 'Ivory prospectus: Wellness practice, everything you need to know, with a ceramic ring and a sage pill.', caption: 'Prospectus' },
  { name: 'prospectus-clay', alt: 'Clay prospectus: Foundations of professional wellness practice, with stacked material slabs.', caption: 'Prospectus, clay' },
  { id: 'um-app-slides', name: 'slide-title', alt: 'Plum title slide reading Be Still, with a clay ceramic crescent.', caption: 'Presentation, title' },
  { name: 'slide-content', alt: 'Ivory content slide, Building the guest experience, with a sage Gather shape.', caption: 'Presentation, content' },
  { id: 'um-app-posters', name: 'post-standard-glass', alt: 'Olive poster: Good care is not a luxury. It is a standard, over a glass hook shape.', caption: 'Poster' },
  { name: 'post-hands', alt: 'Photograph of a hand treatment with the Be Still badge.', caption: 'Social' },
  { name: 'post-question', alt: 'Rose poster asking What does it mean to prepare a space with care?, above a clay textile shape.', caption: 'Poster' },
  { name: 'post-candle', alt: 'Folded towels and a candle in low light, with the Umoja logo.', caption: 'Social' },
  { id: 'um-app-ooh', name: 'billboard-statement', alt: 'Plum billboard against a blue sky: We prepare your spaces, people and operations for opening.', caption: 'Billboard' },
  { name: 'poster-series', alt: 'Three posters on a ribbed wall.', caption: 'Poster series' },
  { id: 'um-app-merch', name: 'tote', alt: 'An ivory tote reading Better care, built in, hung on a wooden chair.', caption: 'Tote' },
  { name: 'cap', alt: 'Stacked plum caps embroidered with the shapes and the mark.', caption: 'Caps' },
  { name: 'pin', alt: 'The mark as an ivory enamel pin on a green jacket.', caption: 'Pin' },
];

export function UmojaCase({ project, next }: { project: Project; next?: Project }) {
  return (
    <main id="main" className="um">
      <section className="um-hero" aria-labelledby="um-title">
        <div className="grid-12 um-hero-grid">
          <p className="meta um-hero-back"><a href="/work" className="um-back"><span aria-hidden="true" className="um-back-arrow"><LinkArrow /></span>All work</a></p>
          <div className="um-hero-text">
            <h1 id="um-title" className="um-title"><UmojaLockup /></h1>
            <p className="um-hero-line">A hand, held open.</p>
            <p className="um-lede">Identity for a wellness consultancy and training institute that designs, staffs and runs spas. I built it on a single gesture and the idea that good care is prepared, not installed.</p>
          </div>
          <div className="um-hero-media">
            <UmojaLens base={{ name: 'ring-sage', alt: 'A speckled ceramic ring holding a sage textile pill, beside a small brass disc.' }} alt={{ name: 'ring-plum' }} label="Sage / Plum" />
          </div>
          <dl className="um-facts meta">
            <div><dt>Work</dt><dd>Brand identity and guidelines</dd></div>
            <div><dt>Verbal identity</dt><dd>Boxless Studio</dd></div>
            <div><dt>Sector</dt><dd>Wellness consultancy and training</dd></div>
            <div><dt>Scope</dt><dd>Mark, colour, type, shapes, 3D, applications</dd></div>
          </dl>
        </div>
      </section>

      <section className="um-section um-plum" aria-labelledby="um-idea">
        <Head id="um-idea" num="01" name="Idea" title={<>People do not come for a treatment. <em>They come to be held.</em></>}>
          <p>Umoja designs, builds, staffs, trains and runs spas for hotel groups, developers and resorts, and its institute trains the therapists who work in them.</p>
          <p>Most of the industry treats a spa as construction: finish the room and the spa is done. Umoja knows the room is the easy part. The hands, the standards and the team are the whole thing, so I built the brand around one line: wellness isn’t installed, it’s prepared.</p>
        </Head>
      </section>
      <Reveal className="um-bleed"><Pic name="campaign-hands" alt="Umoja campaign: an olive panel reading Building knowledge into practice beside a photograph of a therapist's hands at work." /></Reveal>

      <section className="um-section" aria-labelledby="um-mark">
        <Head id="um-mark" num="02" name="Mark" title="One open hand, mirrored.">
          <p>Umoja means unity in Swahili. I started with one gesture, a hand held open with room inside it, and turned it to meet itself. The two hands are deliberately unequal; a perfect mirror looked mechanical.</p>
        </Head>
        <div className="grid-12">
          <UmojaMarkParts parts={[
            { id: 'left', title: 'One open hand.', body: 'A single gesture with room inside it.' },
            { id: 'right', title: 'Mirrored, it meets itself.', body: 'Skill on one side, support on the other.' },
            { id: 'heart', title: 'The heart between.', body: 'Where the hands meet, the space becomes a heart.' },
          ]} />
        </div>
      </section>

      <UmojaColour colours={colours}>
        <Head id="um-colour" num="03" name="Colour" title="Warmth and depth, held in balance.">
          <p>Warm surfaces carry most of the page, three soft accents punctuate it, and two deep anchors hold the type. I measured every text pairing before allowing it.</p>
        </Head>
      </UmojaColour>

      <section className="um-section um-oat" aria-labelledby="um-voice">
        <Head id="um-voice" num="04" name="Voice and type" title="An instruction, not a description.">
          <p>“Be” never changes; the second word follows whoever is listening. Verbal identity by Boxless Studio.</p>
        </Head>
        <div className="grid-12"><UmojaVoice states={voices} /></div>
        <Reveal className="grid-12 um-type">
          <div className="um-type-face">
            <p className="meta">Faculty Glyphic · Display</p>
            <p className="um-type-big">Prepared for better care.</p>
          </div>
          <div className="um-type-face">
            <p className="meta">Manrope · Text</p>
            <p className="um-type-text">Clear preparation helps people understand the standards expected of them, and gives teams the confidence to apply them.</p>
          </div>
        </Reveal>
      </section>

      <section className="um-section" aria-labelledby="um-shapes">
        <Head id="um-shapes" num="05" name="Shapes" title="Care takes shape.">
          <p>I drew five open forms for holding, connection, gathering, guidance and shelter. They work as graphics, as image masks and as objects in three materials. Move across each one to change it.</p>
        </Head>
        <div className="grid-12"><UmojaMaterials /></div>
      </section>

      <section className="um-section um-oat um-use" aria-labelledby="um-use">
        <Head id="um-use" num="06" name="In use" title="Prepared for different moments of use.">
          <p>Learning, campaigns and the things people keep. These are design presentations, not a record of a live rollout.</p>
        </Head>
        <div className="grid-12"><UmojaIndex items={uses} /></div>
        <UmojaGallery items={gallery} />
      </section>
      <Reveal className="um-bleed"><Pic name="billboard-promise" alt="Olive rooftop billboard reading Better care, built in, with a ceramic ring and textile pill." /></Reveal>

      <section className="um-section um-close" aria-labelledby="um-close">
        <Reveal className="grid-12 um-close-grid">
          <h2 id="um-close" className="um-close-title">Be Still.</h2>
          <p className="um-close-line">Only credible because the work was done.</p>
          <div className="um-credit">
            <p className="meta">{project.credits.join(' · ')}</p>
            <p className="meta">Applications are design presentations, not evidence of a live rollout.</p>
            <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
        </Reveal>
      </section>
      {next && next.slug !== project.slug && <a className="next-project" href={`/work/${next.slug}`}><span className="eyebrow">Next project</span><span className="next-title">{next.title}<span aria-hidden="true"><LinkArrow /></span></span></a>}
    </main>
  );
}
