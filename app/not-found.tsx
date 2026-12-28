/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
import { MoreRow, PageTitle, SheetHead } from '@/components/sheet';

export const metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main id="main" className="pg">
      <PageTitle title="404"><p>This page isn’t here.</p></PageTitle>
      <section className="dw" aria-labelledby="nf-title">
        <SheetHead no="404" id="nf-title" title="Page not found" />
        <MoreRow label="Try" href="/work">Back to the work</MoreRow>
        <MoreRow label="Or" href="/musings">Read something instead</MoreRow>
      </section>
    </main>
  );
}
