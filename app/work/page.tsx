import { publishedProjects, displayCategory, isPreviewBuild } from '@/lib/portfolio';
import { WorkCollection } from '@/components/work-collection';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata(
  'All work',
  '/work',
  'Brand strategy, identities and the worlds they live in. A collection of work by Oluwaseyi David.',
);
export default function WorkPage() {
  return (
    <main id="main" className="collection-page">
      <header className="collection-intro">
        <p className="meta meta-upper">
          {publishedProjects.length} published projects
        </p>
        <h1>Work</h1>
      </header>
      <WorkCollection
        projects={publishedProjects.map((project) => ({
          ...project,
          displayCategory: displayCategory(project),
          showPlaceholder: isPreviewBuild && !!project.placeholder,
        }))}
      />
    </main>
  );
}
