/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { LinkArrow } from '@/components/link-arrow';
import { ProjectCover } from '@/components/project-cover';
import { findProject } from '@/lib/portfolio';

// Three openings to test against the same lead project.
// a: clear line + creative director (recommended). b and c: from the external review.
export const openings = {
  a: {
    headline: 'I design brands, objects and experiences.',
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

/** Opening: who I am, then one substantial project that shows the thinking. */
export function HomeOpening({ variant, headingLevel = 1 }: { variant: OpeningVariant; headingLevel?: 1 | 2 }) {
  const copy = openings[variant];
  const schlepp = findProject('schlepp');
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <section className="hm-opening" aria-label="Introduction">
      <div className="grid-12 hm-intro">
        <Heading className="hm-headline">{copy.headline}</Heading>
        <div className="hm-context">
          <p>{copy.context}</p>
          <p className="meta">Based in Lagos, Nigeria</p>
          <a className="text-link" href="/work">Explore the work <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </div>
      {schlepp && (
        <div className="grid-12 hm-lead">
          <a href="/work/schlepp" className="hm-lead-image span-full" aria-label="View the Schlepp case study">
            <ProjectCover project={schlepp} large />
          </a>
          <div className="hm-lead-caption">
            <p className="hm-lead-title"><span>Schlepp</span> {schlepp.comparison?.title}</p>
            <p className="hm-lead-note">{schlepp.comparison?.intro}</p>
            <p className="meta">Visual identity and guidelines by Oluwaseyi David · Verbal identity by Boxless Studio</p>
            <a className="text-link" href="/work/schlepp">See the Schlepp rebrand <span aria-hidden="true"><LinkArrow /></span></a>
          </div>
        </div>
      )}
    </section>
  );
}
