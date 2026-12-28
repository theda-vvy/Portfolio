import { ProjectFigure } from '@/components/project-cover';
import { SheetHead } from '@/components/sheet';
import type { ProjectMedia } from '@/lib/portfolio';

export function ProjectGallery({ title, media }: { title: string; media: ProjectMedia[] }) {
  if (!media.length) return null;
  return <section className="dw extended-gallery" aria-label={`More ${title} images`}>
    <SheetHead no="Sheet 05" title="More of the work" note="Campaigns, details and everyday applications" />
    <div className="extended-gallery-grid">{media.map(item => <ProjectFigure key={item.src} media={item} className={item.width > item.height ? 'gallery-landscape' : 'gallery-portrait'} />)}</div>
  </section>;
}
