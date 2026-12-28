/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { MusingFigure } from '@/components/musings/musing-figure';
import { MoreRow, SheetHead, TitleBlock, pad } from '@/components/sheet';
import { musings, readingTime, wordCount } from '@/lib/musings';
import { founder } from '@/lib/site-content';
import { pageMetadata } from '@/lib/metadata';
export function generateStaticParams() {
  return musings.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = musings.find((item) => item.slug === slug);
  return post
    ? pageMetadata(post.title, `/musings/${slug}`, post.excerpt)
    : { title: 'Article unavailable' };
}
export default async function MusingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = musings.find((item) => item.slug === slug);
  if (!post) notFound();
  const index = musings.indexOf(post);
  const next = musings[(index + 1) % musings.length];
  return (
    <main id="main" className="pg">
      <article className="dw mu">
        <SheetHead as="p" no={`Musing ${pad(index + 1)}`} title={post.category} note={`${readingTime(post.paragraphs)} min read`} link={{ label: 'All musings', href: '/musings' }} />
        <header className="mu-head">
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
        </header>
        <div className="mu-read">
          <TitleBlock rows={[['Words by', founder.name], ['Subject', post.category], ['Length', `${wordCount(post.paragraphs)} words`]]} />
          <div className="mu-text">
            {post.paragraphs.map((paragraph, i) => {
              const at = post.figures.findIndex((figure) => figure.after === i);
              return (
                <Fragment key={i}>
                  {/* A paragraph of a few words is a turn in the argument, so it gets room. */}
                  <p className={paragraph.length < 80 ? 'mu-turn' : undefined}>{paragraph}</p>
                  {at >= 0 && <MusingFigure figure={post.figures[at]} no={pad(at + 1)} />}
                </Fragment>
              );
            })}
          </div>
        </div>
        {next !== post && <MoreRow label="Keep reading" href={`/musings/${next.slug}`}>{next.title}</MoreRow>}
      </article>
    </main>
  );
}
