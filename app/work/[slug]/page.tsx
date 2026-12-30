import { SheetHead, TitleBlock } from '@/components/sheet';
import { LinkArrow } from '@/components/link-arrow';
import { NextProject } from '@/components/next-project';
/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { notFound, permanentRedirect } from 'next/navigation';
import { projects, nextProject, isProjectReady, findProject, isWebsiteCase, isPreviewBuild } from '@/lib/portfolio';
import { ProjectCover, ProjectFigure } from '@/components/project-cover';
import { ProjectGallery } from '@/components/project-gallery';
import { ProcessPanel } from '@/components/process-panel';
import { pageMetadata, shareImage } from '@/lib/metadata';
import { ExplodedView } from '@/components/exploded-view';
import { RollCase } from '@/components/roll/roll-case';
import { AplombCase } from '@/components/aplomb/aplomb-case';
import { UmojaCase } from '@/components/umoja/umoja-case';
import { SchleppCase } from '@/components/schlepp/schlepp-case';
import { EvoqueCase } from '@/components/evoque/evoque-case';
import { PuddleCase } from '@/components/puddle/puddle-case';
import { RavenCase } from '@/components/raven/raven-case';
import { TivaCase } from '@/components/tiva/tiva-case';
import { VoyyoCase } from '@/components/voyyo/voyyo-case';
import { OseyiCase } from '@/components/oseyi/oseyi-case';
import { AfriforgeCase, GidigrooveCase, NabataCase, PunchinCase, WattflexCase } from '@/components/earlier/cases';

export function generateStaticParams() {
  return projects.flatMap(project => [project.slug, ...project.aliases].map(slug => ({ slug })));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project || !isProjectReady(project)) return { title: 'Case study unavailable', robots: { index: false, follow: false } };
  return pageMetadata(project.title, `/work/${project.slug}`, project.summary, shareImage(project.slug, project.title));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  if (slug !== project.slug) permanentRedirect(`/work/${project.slug}`);
  if (!isProjectReady(project)) notFound();
  const story = project.story;
  const next = nextProject(project);
  if (project.custom === 'roll') return <RollCase project={project} next={next} />;
  if (project.custom === 'aplomb') return <AplombCase project={project} next={next} />;
  if (project.custom === 'umoja') return <UmojaCase project={project} next={next} />;
  if (project.custom === 'evoque') return <EvoqueCase project={project} next={next} />;
  if (project.custom === 'raven') return <RavenCase project={project} next={next} />;
  if (project.custom === 'voyyo') return <VoyyoCase project={project} next={next} />;
  if (project.custom === 'oseyi') return <OseyiCase project={project} next={next} />;
  if (project.custom === 'afriforge') return <AfriforgeCase project={project} next={next} />;
  if (project.custom === 'punchin') return <PunchinCase project={project} next={next} />;
  if (project.custom === 'gidigroove') return <GidigrooveCase project={project} next={next} />;
  if (project.custom === 'wattflex') return <WattflexCase project={project} next={next} />;
  if (project.custom === 'nabata') return <NabataCase project={project} next={next} />;
  if (project.custom === 'tiva') return <TivaCase project={project} next={next} />;
  if (project.custom === 'puddle') return <PuddleCase project={project} next={next} />;
  if (project.custom === 'schlepp') return <SchleppCase project={project} next={next} />;
  const system = isWebsiteCase(project) ? 'The website' : 'The identity';
  return <main id="main" className={`case-page pg ${isWebsiteCase(project) ? 'website-case' : ''}`}>
    <section className="dw cs-open">
      <SheetHead as="p" no="Earlier" title={project.category} note={project.collaboration} link={{ label: 'All work', href: '/work' }} />
      <div className="pg-row">
        <TitleBlock rows={[
          ['Project', project.title],
          ['Role', project.role],
          ['Scope', project.disciplines.join(', ')],
          ...(project.collaboration ? [['With', project.collaboration] as [string, string]] : []),
          ...(project.year ? [['Year', project.year] as [string, string]] : []),
        ]} />
        <div className="pg-main">
          {(project.concept || (isPreviewBuild && project.placeholder)) && <p className="case-tags">{project.concept && <span className="tag">Concept</span>}{isPreviewBuild && project.placeholder && <span className="tag tag-placeholder" title={project.placeholder.note}>Placeholder · {project.placeholder.slot}</span>}</p>}
          <h1 className="cs-title">{project.title}</h1>
          <p className="cs-deck">{project.summary}</p>
        </div>
      </div>
    </section>
    {!project.hideHero && <div className="case-hero"><ProjectCover project={project} large /></div>}
    <section className="dw" aria-labelledby="cs-situation">
      <SheetHead no="Sheet 02" id="cs-situation" title="The situation" />
      <div className="pg-row">
        <h3 className="pg-lead pg-side preserve-lines">{project.situationTitle}</h3>
        <div className="pg-main pg-copy">
          <p>{story.situation}</p>
          <h4>The design challenge</h4>
          <p>{story.problem}</p>
        </div>
      </div>
    </section>
    <section className="dw" aria-labelledby="cs-direction">
      <SheetHead no="Sheet 03" id="cs-direction" title="Finding the direction" />
      <div className="pg-row">
        <h3 className="pg-lead pg-side">{project.decisionTitle}</h3>
        <div className="pg-main pg-copy">
          <p className="cs-question">{story.question}</p>
          <p>{story.decision}</p>
          <ProcessPanel story={story} />
        </div>
      </div>
    </section>
    <section className="dw identity-section" aria-labelledby="cs-system">
      <SheetHead no="Sheet 04" id="cs-system" title={system} />
      <div className="pg-row">
        <h3 className="pg-lead pg-side">{project.identityTitle}</h3>
        <div className="pg-main pg-copy"><p>{story.creativeIdea}</p></div>
      </div>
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
    <section className="dw cs-close" aria-labelledby="cs-outcome">
      <SheetHead no={project.gallery ? 'Sheet 06' : 'Sheet 05'} id="cs-outcome" title="What changed" />
      <div className="pg-row">
        <h3 className="pg-lead pg-side">{project.outcomeTitle ?? project.identityTitle}</h3>
        <div className="pg-main pg-copy">
          <p>{story.outcome}</p>
          {project.testimonial && <figure className="case-testimonial"><blockquote>“{project.testimonial.quote}”</blockquote><figcaption className="meta">{project.testimonial.name} · {project.testimonial.role}</figcaption></figure>}
          <div className="cs-credits meta"><h4>Credits and project status</h4>{project.credits.map(credit => <p key={credit}>{credit}</p>)}<p>{project.projectStatus}</p></div>
          <a className="text-link" href="/contact">Have something similar in mind? Let’s talk <span aria-hidden="true"><LinkArrow /></span></a>
        </div>
      </div>
    </section>
    {next && next.slug !== project.slug && <NextProject next={next} />}
  </main>;
}
