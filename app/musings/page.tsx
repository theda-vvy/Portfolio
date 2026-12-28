/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { MusingFigure } from '@/components/musings/musing-figure';
import { PageTitle, SheetHead, TitleBlock, pad } from '@/components/sheet';
import { musings, readingTime, wordCount } from '@/lib/musings';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  'Musings',
  '/musings',
  'Notes on identity, judgement and the work of making things.',
);

export default function MusingsPage() {
  return (
    <main id="main" className="pg">
      <PageTitle title="Musings"><p>Things I’m thinking about, in and around the work.</p></PageTitle>
      <section className="dw" aria-labelledby="mu-title">
        <SheetHead no="Sheet 02" id="mu-title" title="Notes from the practice" note={`Essays 01–${pad(musings.length)}`} />
        <ol className="dw-sheets">
          {musings.map((post, index) => (
            <li key={post.slug} className="dw-sheet">
              <a href={`/musings/${post.slug}`} className="dw-link">
                <TitleBlock
                  rows={[
                    ['Essay', pad(index + 1)],
                    ['Subject', post.category],
                    ['Length', `${wordCount(post.paragraphs)} words`],
                    ['Time', `${readingTime(post.paragraphs)} min read`],
                  ]}
                  open="Read"
                />
                <div className="dw-body">
                  <h3 className="mu-card-title">{post.title}</h3>
                  <p className="mu-card-excerpt">{post.excerpt}</p>
                  <MusingFigure figure={post.figures[0]} no={pad(index + 1)} />
                </div>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
