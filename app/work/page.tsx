import { caseStudies, earlierWork, displayCategory, categoryLabels, type WorkCategory } from '@/lib/portfolio';
import { PartsList } from '@/components/home/parts-list';
import { SheetHead, pad } from '@/components/sheet';
import { WorkBoard, type BoardProject } from '@/components/work/work-board';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  'All work',
  '/work',
  'Brands, products and experiences. A collection of work by Oluwaseyi David.',
);


export default function WorkPage() {
  const projects: BoardProject[] = caseStudies.map((project, index) => ({
    slug: project.slug,
    no: pad(index + 1),
    title: project.title,
    category: displayCategory(project),
    discipline: categoryLabels[displayCategory(project)],
    role: project.role,
    with: project.collaboration || 'Independent',
    year: project.year ?? '',
    cover: project.cover,
  }));
  const categories = Object.keys(categoryLabels) as WorkCategory[];
  const filters = [
    { id: 'all', label: 'All', count: projects.length },
    ...categories.map((id) => ({ id, label: categoryLabels[id], count: projects.filter((project) => project.category === id).length })).filter((item) => item.count > 0),
  ];
  return (
    <main id="main" className="wk">
      <header className="grid-12 wk-hero">
        <h1 className="wk-title">Work</h1>
        <p className="wk-line">Brands, products and experiences, from first question to finished system. Move across the board, or switch to the index.</p>
      </header>
      <WorkBoard projects={projects} filters={filters} />
      <section className="dw wk-earlier" aria-labelledby="wk-earlier">
        <SheetHead no="Also" id="wk-earlier" title="Earlier work" note={`${pad(earlierWork.length)} identities`} />
        <PartsList
          parts={earlierWork.map((project, index) => ({
            no: pad(caseStudies.length + index + 1),
            slug: project.slug,
            title: project.title,
            discipline: categoryLabels[displayCategory(project)],
            role: project.role,
            with: project.collaboration || 'Independent',
            image: { src: project.cover.src, alt: project.cover.alt },
          }))}
        />
      </section>
    </main>
  );
}
