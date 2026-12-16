/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
'use client';
import { LayoutGrid, Shapes, Box, PanelsTopLeft } from 'lucide-react';
import { LinkArrow } from '@/components/link-arrow';


import type { Project, WorkCategory } from '@/lib/portfolio';

type CollectionProject = Project & { displayCategory: WorkCategory; showPlaceholder: boolean };
import { ProjectCover } from '@/components/project-cover';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const categories = [
  { id: 'all', label: 'All', icon: LayoutGrid },
  { id: 'brand', label: 'Brand', icon: Shapes },
  { id: 'object', label: 'Product', icon: Box },
  { id: 'experience', label: 'Experience', icon: PanelsTopLeft },
] as const;

export function WorkCollection({ projects }: { projects: CollectionProject[] }) {
  return <Tabs defaultValue="all" className="work-categories">
    <TabsList aria-label="Work categories" className="work-category-list">
      {categories.map(category => <TabsTrigger key={category.id} value={category.id} className="work-category-tab"><category.icon aria-hidden="true" className="category-icon" /><span>{category.label}</span><span className="category-count" aria-hidden="true">{projects.filter(project => (category.id === 'all' || project.displayCategory === category.id)).length}</span></TabsTrigger>)}
    </TabsList>
    {categories.map(category => {
      const matching = projects.filter(project => (category.id === 'all' || project.displayCategory === category.id));
      return <TabsContent key={category.id} value={category.id}>
        {matching.length ? <section aria-label={`${category.label} projects`} className="archive-grid">
          {matching.map(project => <a className="project-card" key={project.slug} href={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}>
            <div className="archive-image"><ProjectCover project={project} natural /></div>
            <div className="project-caption archive-caption"><div><h2>{project.title}</h2><p className="meta work-credit">{project.role}</p><p className="meta work-credit">{project.collaboration || 'Independent work'}</p><p className="project-summary">{project.question ?? project.summary}</p>{(project.concept || project.showPlaceholder) && <p className="card-tags">{project.concept && <span className="tag">Concept</span>}{project.showPlaceholder && <span className="tag tag-placeholder">Placeholder</span>}</p>}</div><span className="round-arrow" aria-hidden="true"><LinkArrow /></span></div>
          </a>)}
        </section> : <section className="work-category-empty"><h2>{category.label}</h2><p>No projects published here yet.</p></section>}
      </TabsContent>;
    })}
  </Tabs>;
}
