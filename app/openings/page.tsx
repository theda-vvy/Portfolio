import { notFound } from 'next/navigation';
import { isPreviewBuild } from '@/lib/portfolio';
import { HomeOpening, openings, type OpeningVariant } from '@/components/home/home-opening';

// Preview-only: the three openings stacked, each with the same lead project, for a five-second test.
export const metadata = { title: 'Opening test', robots: { index: false, follow: false } };

export default function OpeningsPage() {
  if (!isPreviewBuild) notFound();
  return (
    <main id="main" className="home openings-test">
      <h1 className="sr-only">Opening variants</h1>
      {(Object.keys(openings) as OpeningVariant[]).map((variant) => (
        <div key={variant} className="openings-variant">
          <p className="meta meta-upper openings-label">Variant {variant.toUpperCase()}</p>
          <HomeOpening variant={variant} headingLevel={2} />
        </div>
      ))}
    </main>
  );
}
