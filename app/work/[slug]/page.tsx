import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { notFound, permanentRedirect } from 'next/navigation';
import { projects, publishedProjects, isProjectReady, findProject, isWebsiteCase, isPreviewBuild } from '@/lib/portfolio';
import { ProjectCover, ProjectFigure } from '@/components/project-cover';
import { ProjectGallery } from '@/components/project-gallery';
import { ProcessPanel } from '@/components/process-panel';
import { pageMetadata } from '@/lib/metadata';
import { ExplodedView } from '@/components/exploded-view';
import { RollCase } from '@/components/roll/roll-case';
import { AplombCase } from '@/components/aplomb/aplomb-case';
import { UmojaCase } from '@/components/umoja/umoja-case';
import { SchleppCase } from '@/components/schlepp/schlepp-case';
import { EvoqueCase } from '@/components/evoque/evoque-case';
import { PuddleCase } from '@/components/puddle/puddle-case';
import { TivaCase } from '@/components/tiva/tiva-case';

export function generateStaticParams() {
  return projects.flatMap(project => [project.slug, ...project.aliases].map(slug => ({ slug })));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project || !isProjectReady(project)) return { title: 'Case study unavailable', robots: { index: false, follow: false } };
  return pageMetadata(project.title, `/work/${project.slug}`, project.summary);
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  if (slug !== project.slug) permanentRedirect(`/work/${project.slug}`);
  if (!isProjectReady(project)) notFound();
  const story = project.story;
  const next = publishedProjects[(publishedProjects.findIndex(item => item.slug === project.slug) + 1) % publishedProjects.length];
  if (project.custom === 'roll') return <RollCase project={project} next={next} />;
  if (project.custom === 'aplomb') return <AplombCase project={project} next={next} />;
  if (project.custom === 'umoja') return <UmojaCase project={project} next={next} />;
  if (project.custom === 'evoque') return <EvoqueCase project={project} next={next} />;
  if (project.custom === 'tiva') return <TivaCase project={project} next={next} />;
  if (project.custom === 'puddle') return <PuddleCase project={project} next={next} />;
  if (project.custom === 'schlepp') return <SchleppCase project={project} next={next} />;
  return <main id="main" className={`case-page ${isWebsiteCase(project) ? 'website-case' : ''}`}>
    <section className="case-intro">
      <div className="case-label"><a href="/work" className="text-link">← All work</a><span className="eyebrow">Case study / {project.number}</span></div>
      <div><p className="eyebrow">{project.category}</p>{(project.concept || (isPreviewBuild && project.placeholder)) && <p className="case-tags">{project.concept && <span className="tag">Concept</span>}{isPreviewBuild && project.placeholder && <span className="tag tag-placeholder" title={project.placeholder.note}>Placeholder · {project.placeholder.slot}</span>}</p>}<h1>{project.title}</h1><p className="case-deck">{project.summary}</p></div>
    </section>
    {!project.hideHero && <div className="case-hero"><ProjectCover project={project} large /></div>}
    <section className="case-overview">
      <dl className="project-details">
        <div><dt>Project</dt><dd>{project.title}</dd></div>
        <div><dt>My role</dt><dd>{project.role}</dd></div>
        <div><dt>Scope</dt><dd>{project.disciplines.join(' · ')}</dd></div>
        {project.collaboration && <div><dt>Collaboration</dt><dd>{project.collaboration}</dd></div>}
        {project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}
      </dl>
      <div>
        <p className="eyebrow">01 / The situation</p><h2 className="preserve-lines">{project.situationTitle}</h2>
        <p className="case-copy">{story.situation}</p>
        <h3 className="story-subheading">The design challenge</h3><p className="case-copy">{story.problem}</p>
        <p className="eyebrow section-label">02 / Finding the direction</p><h2>{project.decisionTitle}</h2>
        <p className="case-question">{story.question}</p><p className="case-copy">{story.decision}</p>
        <ProcessPanel story={story} />
      </div>
    </section>
    <section className="identity-section">
      <div className="case-chapter-heading"><p className="eyebrow">{isWebsiteCase(project) ? '03 / The website' : '03 / The identity'}</p><div><h2>{project.identityTitle}</h2><p className="creative-idea">{story.creativeIdea}</p></div></div>
      {project.comparison ? (
        <section className="case-comparison" aria-labelledby="comparison-title">
          <div className="case-chapter-heading"><p className="eyebrow">Evidence</p><div><h3 id="comparison-title">{project.comparison.title}</h3><p className="case-copy">{project.comparison.intro}</p></div></div>
          <ol className="comparison-steps">
            {project.comparison.steps.map((step, index) => (
              <li key={step.label}>
                <ProjectFigure media={step.media} className="comparison-figure" />
                <p className="meta meta-upper comparison-label">0{index + 1} · {step.label}</p>
                <p className="comparison-note">{step.note}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : <ProjectFigure media={project.identity} className="identity-figure" />}
      {project.breakdown && (
        <section className="case-breakdown" aria-labelledby="breakdown-title">
          <div className="case-chapter-heading"><p className="eyebrow">The system, taken apart</p><div><h3 id="breakdown-title">What each part does.</h3></div></div>
          <ExplodedView layers={project.breakdown} />
        </section>
      )}
      {project.chapters.filter(chapter => !(project.comparison && chapter.label === 'The exploration')).map(chapter => <section className={`case-chapter ${chapter.presentation ? `chapter-${chapter.presentation}` : ''}`} key={chapter.label}>
        <div className="case-chapter-heading"><p className="eyebrow">{chapter.label}</p><div><h3>{chapter.title}</h3><p className="case-copy">{chapter.body}</p></div></div>
        <div className={chapter.layout === 'pair' ? 'media-pair' : 'media-stack'}>{chapter.media.map(media => <ProjectFigure key={media.src} media={media} className={chapter.layout === 'pair' ? 'paired-figure' : ''} />)}</div>
      </section>)}
    </section>
    {project.gallery && <ProjectGallery title={project.title} media={project.gallery} />}
    <section className="case-outcome"><p className="eyebrow">04 / What changed</p><div><h2>{project.outcomeTitle ?? <>A system to<br /><em>carry forward.</em></>}</h2><p className="case-copy">{story.outcome}</p>{project.testimonial && <figure className="case-testimonial"><blockquote>“{project.testimonial.quote}”</blockquote><figcaption className="meta">{project.testimonial.name} · {project.testimonial.role}</figcaption></figure>}<div className="credits"><h3 className="eyebrow">Credits & project status</h3>{project.credits.map(credit => <p key={credit}>{credit}</p>)}<p>{project.projectStatus}</p></div><a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a></div></section>
    {next && next.slug !== project.slug && <NextProject next={next} />}
  </main>;
}
