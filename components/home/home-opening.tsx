/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { ProjectCover } from '@/components/project-cover';
import { findProject, type Project } from '@/lib/portfolio';

// Three openings to test against the same lead project.
// a: clear line + creative director (recommended). b and c: from the external review.
export const openings = {
  a: {
    headline: 'I design brands, products and experiences.',
    context: 'I’m Oluwaseyi David, an independent designer and creative director. When a business changes, I help decide what to keep, what to change and how to carry it through to launch.',
  },
  b: {
    headline: 'I design brand identities, packaging and websites.',
    context: 'When a business changes, I work with the people behind it to decide what to keep, what to change and how to carry that through to launch.',
  },
  c: {
    headline: 'When a business changes, I start with what people still recognise.',
    context: 'I’m Oluwaseyi David, an independent designer and creative director in Lagos. I design identities, packaging and websites.',
  },
} as const;

export type OpeningVariant = keyof typeof openings;

// The opening strip: three flush images, the first starting above the fold.
const stripOrder = ['schlepp', 'evoque', 'punchin'];
export const openingStrip = stripOrder.map((slug) => findProject(slug)).filter((project): project is Project => !!project);

/** Opening: a first-person line upper left, a broad pause, then a narrow row of three flush images. */
export function HomeOpening({ variant, headingLevel = 1 }: { variant: OpeningVariant; headingLevel?: 1 | 2 }) {
  const copy = openings[variant];
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <section className="hm-opening" aria-label="Introduction">
      <div className="grid-12 hm-intro">
        <Heading className="hm-headline">{copy.headline}</Heading>
        <div className="hm-context">
          <p>{copy.context}</p>
          <p className="meta">Based in Lagos, Nigeria</p>
        </div>
      </div>
      <ul className="hm-strip" aria-label="Recent work">
        {openingStrip.map((project) => (
          <li key={project.slug}>
            <a href={`/work/${project.slug}`} className="hm-strip-item" aria-label={`View ${project.title} case study`}>
              <div className="hm-strip-image"><ProjectCover project={project} /></div>
              <div className="hm-strip-credit">
                <span className="hm-strip-title">{project.title}</span>
                <span className="meta">{project.role}</span>
                <span className="meta">{project.collaboration || 'Independent work'}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
